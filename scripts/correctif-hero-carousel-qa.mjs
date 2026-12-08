// Recette ciblée sur le rendu Chrome réel. L'outil de recette reste hors des dépendances du site.
// Préparer : npm install --prefix .tools/browser-qa --no-save --package-lock=false playwright-core
// Lancer un serveur Next.js, puis : node scripts/correctif-hero-carousel-qa.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const { chromium } = await import(pathToFileURL(path.resolve('.tools/browser-qa/node_modules/playwright-core/index.mjs')));
const output = 'docs/correctif-hero-carrousel-20261208';
const origin = process.env.STUDIO_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 740 } });
const report = { date: new Date().toISOString(), browser: browser.version(), origin, checks: [], sizes: [], trajectories: [], errors: [], recordings: [] };
await fs.mkdir(output, { recursive: true });
page.on('pageerror', error => report.errors.push(String(error)));
async function save() { await fs.writeFile(`${output}/browser-results.json`, JSON.stringify(report, null, 2)); }
async function check(name, pass, details) { report.checks.push({ name, pass: Boolean(pass), ...(details === undefined ? {} : { details }) }); console.log(`${pass ? 'OK' : 'ÉCHEC'} ${name}`); await save(); }
const wait = ms => page.waitForTimeout(ms);
const active = () => page.locator('.service-carousel').getAttribute('data-active');
const idle = async () => { await wait(50); await page.waitForFunction(() => !document.querySelector('.service-carousel').dataset.moving, null, { timeout: 20000 }); };
const id = index => ['site', 'application', 'solutions'][index];
const clickTab = index => page.locator(`#service-tab-${id(index)}`).evaluate(e => e.click());
async function seek(time) {
  await page.evaluate(async time => {
    document.querySelectorAll('video').forEach(v => v.pause());
    const video = document.querySelector('.ds-hero__scene--peintre video');
    if (video.readyState < 2) await new Promise(resolve => video.addEventListener('loadeddata', resolve, { once: true }));
    video.currentTime = time;
    if (video.seeking) await new Promise(resolve => video.addEventListener('seeked', resolve, { once: true }));
  }, time);
  await wait(60);
}
async function heroGeometry() {
  return page.evaluate(() => {
    const box = s => document.querySelector(s).getBoundingClientRect().toJSON();
    const copy = box('.ds-hero__copy'), painter = box('.ds-hero__scene--peintre'), dancer = box('.ds-hero__scene--danseur'), hero = box('.ds-hero');
    const ctas = [...document.querySelectorAll('.ds-hero__cta')].map(e => ({ ...e.getBoundingClientRect().toJSON(), clipped: e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight }));
    const range = document.createRange(); range.selectNodeContents(document.querySelector('h1'));
    const title = range.getBoundingClientRect().toJSON();
    const bands = innerWidth < 900;
    const inside = !bands || copy.top >= painter.top + 11.9 && copy.bottom <= painter.bottom - 11.9 && copy.top >= dancer.bottom;
    const intact = title.left >= copy.left - 1 && title.right <= copy.right + 1 && ctas.every(r => r.height >= 44 && !r.clipped && r.bottom <= copy.bottom + 1);
    return { viewport: [innerWidth, innerHeight], hero, copy, painter, dancer, ctas, inside, intact, overflow: document.documentElement.scrollWidth > innerWidth, screen: hero.height <= innerHeight + 1 };
  });
}
async function scrollServices() {
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; const s = document.querySelector('#studio'); scrollTo(0, s.getBoundingClientRect().top + scrollY); });
  await wait(150);
}
async function record(name, actions) {
  const folder = `.tools/browser-qa/record-${name}-${Date.now()}`;
  await fs.mkdir(folder, { recursive: true });
  const frames = [], writes = [];
  let recording = true;
  // Captures successives horodatées : Page.startScreencast ne livrait qu'une frame
  // avec cette configuration Windows/headless. Aucun changement de temps d'animation ici.
  const capture = (async () => {
    while (recording) {
      const buffer = await page.screenshot({ type:'jpeg', quality:90, animations:'allow' });
      const file = path.resolve(folder, `${String(frames.length).padStart(5,'0')}.jpg`);
      frames.push({ file, time:Date.now()/1000 }); writes.push(fs.writeFile(file,buffer));
      await wait(30);
    }
  })();
  await wait(150);
  await actions();
  await wait(200);
  recording = false; await capture;
  await Promise.all(writes);
  const list = frames.map((frame, i) => `file '${path.basename(frame.file)}'\nduration ${Math.max(.001, (frames[i + 1]?.time ?? frame.time + .1) - frame.time)}`).join('\n');
  await fs.writeFile(`${folder}/frames.txt`, list);
  const ffmpeg = path.resolve('.tools/package/ffmpeg.exe');
  execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-safe', '0', '-f', 'concat', '-i', `${folder}/frames.txt`, '-vf', 'fps=30', '-c:v', 'libx264', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${output}/${name}.mp4`]);
  report.recordings.push({ name, frames: frames.length, duration: frames.at(-1).time - frames[0].time, source: 'Captures Chrome réelles horodatées, animations en lecture normale, vidéo assemblée selon ces horodatages' });
  await check(`Enregistrement réel ${name}`, frames.length > 50 && frames.at(-1).time - frames[0].time > 5);
  await save();
}

try {
  // Ouvrir aussi la vidéo de référence dans le lecteur Chrome, à l'endroit du défaut.
  await page.goto(pathToFileURL(path.resolve('PACK_CORRECTIF_HERO_CARROUSEL_DS/PACK_CORRECTIF_HERO_CARROUSEL_DS/reference/CARROUSEL_PROBLEME_OBSERVE.mp4')).href);
  await page.locator('video').evaluate(async v => { await v.play(); v.currentTime = 3.2; });
  await wait(700);
  await check('Vidéo de référence ouverte et décodée dans Chrome', await page.locator('video').evaluate(v => v.videoWidth === 540 && v.currentTime > 3.2));
  await page.screenshot({ path: '.tools/captures/reference-video-chrome.png' });
  await page.goto(origin);
  await page.locator('.service-carousel[data-enhanced]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await wait(500);
  // Les captures avant proviennent de la recette précédente, sans reconstruction.
  for (const [source, target] of [['mobile-hero.png', 'hero-avant-390.png'], ['mobile-320.png', 'hero-avant-320.png']]) await fs.copyFile(`docs/refonte-20261208/${source}`, `${output}/${target}`);
  const sizes = [[320,568],[360,640],[390,699],[390,701],[390,740],[390,844],[412,915],[768,1024],[844,390],[899,699],[900,701],[1280,800]];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo(0,0)); await wait(120);
    const geometry = await heroGeometry(); report.sizes.push(geometry);
    await check(`Hero ${width} × ${height} : bandes, marges, CTA, écran, débordement`, geometry.inside && geometry.intact && geometry.screen && !geometry.overflow, geometry);
    if ([320,390,768,844,1280].includes(width) && ![699,701].includes(height)) {
      await seek(10);
      await page.screenshot({ path: `${output}/hero-${width}x${height}.png` });
    }
  }
  for (const width of [320,390,768,844]) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : width === 320 ? 568 : width === 768 ? 1024 : 740 });
    await page.evaluate(() => scrollTo(0,0));
    for (const time of [0,5,10,20]) { await seek(time); await page.screenshot({ path: `${output}/peintre-${width}-t${time}.png` }); }
  }
  for (const [width, height] of [[320,568],[844,390]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; scrollTo(0,0); }); await wait(200);
    const geometry = await heroGeometry();
    await check(`Texte à 200% ${width} × ${height} : hauteur de secours, contenu entier`, geometry.inside && geometry.intact && !geometry.overflow && geometry.hero.bottom >= geometry.painter.bottom, geometry);
    await page.screenshot({ path: `${output}/hero-texte200-${width}.png`, fullPage: false });
    await page.evaluate(() => document.documentElement.style.fontSize = '');
  }
  await page.setViewportSize({ width:390, height:740 }); await page.evaluate(() => scrollTo(0,0));
  await page.locator('.ds-hero__scene--peintre video').evaluate(v => v.play());
  const before = await page.locator('.ds-hero__scene--peintre video').evaluate(v => v.currentTime); await wait(500);
  await check('Peintre réellement en mouvement, trois fichiers vidéo d’origine', await page.locator('.ds-hero__scene--peintre video').evaluate((v, before) => v.currentTime > before && !v.paused, before) && await page.locator('.ds-hero video').count() === 3);
  const originalMedia = [];
  for (const scene of ['danseur','peintre','artisan']) {
    const file = `public/studio/video/${scene}.mp4`;
    const hash = data => createHash('sha256').update(data).digest('hex');
    const current = hash(await fs.readFile(file)), original = hash(execFileSync('git',['show',`HEAD:${file}`],{ maxBuffer: 20*1024*1024 }));
    originalMedia.push({ file, sha256: current, unchanged: current === original });
  }
  await check('Trois vidéos identiques octet pour octet au commit initial', originalMedia.every(m => m.unchanged), originalMedia);

  await scrollServices();
  await page.locator('.carousel-pause').click();
  const transitions = [[0,1],[1,2],[2,0],[0,2],[2,1],[1,0]];
  for (const width of [390,1280]) {
    await page.setViewportSize({ width, height: width === 390 ? 740 : 800 }); await scrollServices();
    for (const [from,to] of transitions) {
      await check(`État initial ${width} ${id(from)}`, await active() === id(from));
      await clickTab(to);
      await page.waitForFunction(() => document.querySelector('.service-carousel').dataset.moving);
      await page.evaluate(() => document.querySelectorAll('.ds-service-card').forEach(c => c.getAnimations().forEach(a => a.pause())));
      const trajectory = { width, from:id(from), to:id(to), samples:[] };
      for (let percent = 0; percent <= 100; percent += 5) {
        const sample = await page.evaluate(percent => {
          const cards = [...document.querySelectorAll('.ds-service-card')];
          cards.forEach(c => c.getAnimations().forEach(a => a.currentTime = Math.min(899.99, percent * 9)));
          const states = cards.map(c => { const matrix = new DOMMatrixReadOnly(getComputedStyle(c).transform), r = c.getBoundingClientRect(); return { id:c.id, recycling:c.dataset.recycling === 'true', x:matrix.m41 + c.offsetWidth/2, z:matrix.m43, opacity:Number(getComputedStyle(c).opacity), width:r.width, rect:r.toJSON() }; });
          const rear = cards.find(c => c.dataset.recycling === 'true'), r = rear.getBoundingClientRect();
          const top = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2)?.closest('.ds-service-card')?.id;
          return { percent, cards:states, visibleAtRearCenter:top };
        }, percent);
        trajectory.samples.push(sample);
        if (width === 390 && from === 0 && to === 1 && percent % 25 === 0) await page.screenshot({ path:`${output}/carrousel-phase-${percent}.png` });
      }
      const middle = trajectory.samples[10], rear = middle.cards.find(c=>c.recycling), front = middle.cards.filter(c=>!c.recycling);
      const start = trajectory.samples[0].cards.find(c=>c.recycling), end = trajectory.samples[20].cards.find(c=>c.recycling);
      const rearIsBehind = trajectory.samples.slice(1,-1).every(s => s.cards.find(c=>c.recycling).z < Math.min(...s.cards.filter(c=>!c.recycling).map(c=>c.z)));
      const correct = rear.z <= -459 && front.every(c=>c.z > -41) && Math.abs(rear.x)<1 && Boolean(middle.visibleAtRearCenter) && middle.visibleAtRearCenter !== rear.id && rearIsBehind && start.x * end.x < 0 && trajectory.samples.every(s=>s.cards.every(c=>c.opacity>=.85 && c.width>50));
      report.trajectories.push(trajectory);
      await check(`Trajet réel et occultation ${width} ${id(from)} → ${id(to)}`, correct, { rear:rear.id, depth:rear.z, frontDepths:front.map(c=>c.z), frontmost:middle.visibleAtRearCenter });
      await page.evaluate(() => document.querySelectorAll('.ds-service-card').forEach(c=>c.getAnimations().forEach(a=>a.finish())));
      await idle();
      await check(`Fin correcte ${id(to)} et un seul CTA accessible`, await active() === id(to) && await page.locator('.ds-service-content:not([inert]) .ds-service-cta').count() === 1);
    }
  }
  for (const width of [390,1280]) {
    await page.setViewportSize({ width, height: width === 390 ? 740 : 800 }); await scrollServices();
    await record(`carrousel-reel-${width}`, async () => {
      for (const [,to] of transitions) { await clickTab(to); await idle(); await wait(200); }
    });
  }
  await page.setViewportSize({width:390,height:740}); await scrollServices();
  await page.evaluate(() => {
    window.__carouselHistory = [];
    new MutationObserver(() => window.__carouselHistory.push(document.querySelector('.service-carousel').dataset.active)).observe(document.querySelector('.service-carousel'), { attributes:true, attributeFilter:['data-active'] });
  });
  await page.evaluate(() => [1,2,0,2,1,0].forEach(i => document.querySelectorAll('.service-tabs button')[i].click()));
  await wait(5700); await idle();
  const history = await page.evaluate(()=>window.__carouselHistory);
  await check('Six commandes rapides sérialisées sans saut ni mauvaise destination', await active()==='site' && history.join('|')==='application|solutions|site|solutions|application|site', history);
  async function swipe(direction) {
    const box = await page.locator('.service-scene').boundingBox();
    const start = direction === 1 ? 285 : 105, end = direction === 1 ? 105 : 285, y = box.y + 110;
    await page.mouse.move(start,y); await page.mouse.down(); await page.mouse.move(end,y+3,{steps:10}); await page.mouse.up(); await idle();
  }
  await swipe(1); await check('Balayage réel vers Application', await active()==='application');
  await swipe(-1); await check('Balayage réel inverse vers Site', await active()==='site');
  await wait(500);
  const sidePoint = await page.locator('.ds-service-card[data-position="right"] .service-select').evaluate(e=>{ const r=e.getBoundingClientRect();return {x:Math.min(innerWidth-8,r.right-8),y:r.y+r.height/2}; });
  await page.mouse.click(sidePoint.x,sidePoint.y); await idle();
  await check('Sélection latérale utilise le même trajet', await active()==='application');
  await page.locator('#service-tab-application').focus(); await page.keyboard.press('ArrowLeft'); await idle();
  await page.keyboard.press('ArrowLeft'); await idle();
  await check('Clavier inverse avec raccord Site → Solutions et focus conservé',await active()==='solutions' && await page.locator('#service-tab-solutions').evaluate(e=>e===document.activeElement));
  await clickTab(0); await idle();

  // Trois cycles entiers sans raccourcir le délai de production (6 s de repos + 900 ms).
  await page.locator('.carousel-pause').click(); await page.locator('.carousel-pause').evaluate(e=>e.blur()); await page.mouse.move(1,1);
  await page.waitForFunction(()=>document.querySelector('.service-carousel').dataset.rotating==='true');
  const autoplay = [];
  for (let i=0;i<9;i++) {
    const expected = id((i+1)%3);
    await page.waitForFunction(expected=>document.querySelector('.service-carousel').dataset.active===expected,expected,{timeout:11000});
    await idle(); autoplay.push(await active()); console.log(`Cycle automatique ${i+1}/9 : ${await active()}`);
  }
  await check('Trois cycles automatiques complets, raccord Solutions → Site inclus', autoplay.join('|')==='application|solutions|site|application|solutions|site|application|solutions|site', autoplay);
  await page.locator('#service-tab-site').focus(); await wait(6300);
  await check('Pause au focus, sans déplacement de focus par autoplay',await active()==='site' && await page.locator('#service-tab-site').evaluate(e=>e===document.activeElement) && await page.locator('.service-carousel').getAttribute('data-rotating')==='false');
  await page.locator('#service-tab-site').evaluate(e=>e.blur()); const sceneBox=await page.locator('.service-scene').boundingBox(); await page.mouse.move(195,sceneBox.y+100); await wait(6300);
  await check('Pause au survol',await active()==='site' && await page.locator('.service-carousel').getAttribute('data-rotating')==='false');
  await page.mouse.move(1,1); await page.evaluate(()=>scrollTo(0,0)); await wait(6300);
  await check('Arrêt hors écran',await active()==='site' && await page.locator('.service-carousel').getAttribute('data-rotating')==='false');
  await scrollServices();
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));}); await wait(6300);
  await check('Arrêt en arrière-plan (visibilitychange simulé)',await active()==='site' && await page.locator('.service-carousel').getAttribute('data-rotating')==='false');
  await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
  await page.emulateMedia({reducedMotion:'reduce'}); await wait(100);
  await clickTab(2); await wait(100);
  await check('Mouvement réduit réel : sélection immédiate sans animation',await active()==='solutions' && await page.locator('.service-carousel').getAttribute('data-rotating')==='false' && await page.locator('.ds-service-card').evaluateAll(cards=>cards.every(c=>c.getAnimations().length===0)));
  await page.evaluate(()=>scrollTo(0,0)); await wait(100);
  await check('Mouvement réduit : vidéos arrêtées et contenu accessible',await page.locator('.ds-hero video').evaluateAll(clips=>clips.every(v=>v.paused)) && await page.locator('.ds-hero__copy').evaluate(e=>!e.closest('[aria-hidden="true"]')));
  const reducedGeometry=await heroGeometry(); await check('Hero en mouvement réduit : géométrie conservée',reducedGeometry.inside&&reducedGeometry.intact&&!reducedGeometry.overflow);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.locator('.ds-hero__menu').click(); await check('Menu préservé',await page.locator('dialog').evaluate(e=>e.open)); await page.keyboard.press('Escape');
  await check('Escape et retour du focus au menu',await page.locator('.ds-hero__menu').evaluate(e=>e===document.activeElement));
  await check('Ancres hero et CTA conservées',await page.locator('.ds-hero__cta').evaluateAll(links=>links.map(a=>a.hash).join('|')==='#contact-form|#projets') && await page.locator('.ds-hero__scroll').getAttribute('href')==='#publics');
  await check('Aucune erreur JavaScript',report.errors.length===0,report.errors);
  report.pass=report.checks.every(c=>c.pass); await save();
} catch (error) { report.errors.push(String(error.stack||error)); report.pass=false; await save(); console.error(error); }
finally { await browser.close(); }
console.log(`Résultat : ${report.pass?'VALIDÉ':'ÉCHEC'} — ${report.checks.length} contrôles, ${report.sizes.length} formats, ${report.trajectories.length} trajets`);
if(!report.pass) process.exitCode=1;
