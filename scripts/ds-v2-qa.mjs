// Serveur de développement requis pour les deux variantes : npm run dev -- --hostname localhost --port 3110
import { chromium } from '../.tools/browser-qa/node_modules/playwright-core/index.mjs';
import fs from 'node:fs/promises';
import sharp from 'sharp';
const origin=process.env.STUDIO_URL||'http://localhost:3110', baseline='docs/ds-studio-v2-20261215', out=process.env.STUDIO_QA_DIR||'.tools/studio-qa';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const report={date:new Date().toISOString(),origin,browser:browser.version(),checks:[],hero:[],spacing:[],timings:[],errors:[]};
await fs.mkdir(out,{recursive:true});
const save=()=>fs.writeFile(`${out}/controle.json`,JSON.stringify(report,null,2));
async function check(name,pass,details){report.checks.push({name,pass:!!pass,details});console.log(`${pass?'OK':'ÉCHEC'} ${name}`);await save();}
const page=await browser.newPage();
page.on('pageerror',e=>report.errors.push(String(e)));
page.on('console',e=>{if(e.type()==='error')report.errors.push(e.text());});
async function open(width,height=900,query=''){
 await page.setViewportSize({width,height});await page.goto(origin+'/'+query);
 await page.waitForFunction(()=>document.querySelector('[data-studio]')?.dataset.dsRhythm);
 await page.evaluate(async()=>{await document.fonts.ready;document.documentElement.style.scrollBehavior='auto';});
 await page.addStyleTag({content:'nextjs-portal{display:none!important}'});
}
async function still(time=1){
 await page.evaluate(async time=>{
  await Promise.all([...document.querySelectorAll('.ds-hero img')].map(e=>e.decode()));
  await Promise.all([...document.querySelectorAll('.ds-hero video')].map(async v=>{
   if(v.readyState<2)await new Promise(r=>v.addEventListener('loadeddata',r,{once:true}));
   v.pause();v.currentTime=Math.min(time,v.duration-.05);if(v.seeking)await new Promise(r=>v.addEventListener('seeked',r,{once:true}));
  }));
 },time);
}
async function hero(){return page.evaluate(()=>{
 const rect=s=>document.querySelector(s).getBoundingClientRect().toJSON();
 const center=r=>r.left+r.width/2;
 const brand=rect('.ds-hero__brand'),title=rect('h1'),text=rect('.ds-hero__text > p:not([style])');
 const paragraph=[...document.querySelectorAll('.ds-hero__text > p')].find(e=>getComputedStyle(e).display!=='none').getBoundingClientRect().toJSON();
 const buttons=[...document.querySelectorAll('.ds-hero__cta')].map(e=>({rect:e.getBoundingClientRect().toJSON(),clipped:e.scrollWidth>e.clientWidth+1,href:e.getAttribute('href')}));
 const visible=e=>!!e.getBoundingClientRect().width;
 return{width:innerWidth,height:innerHeight,hero:rect('.ds-hero'),brand,title,text,paragraph,
 centers:[center(brand),center(title),center(paragraph)],buttons,
 logo:rect('.ds-hero__logo'),brandName:rect('.ds-hero__brand-name'),
 colors:[...document.querySelectorAll('h1,h1 span')].map(e=>getComputedStyle(e).color),
 sceneRects:[...document.querySelectorAll('.ds-hero__scene')].map(e=>e.getBoundingClientRect().toJSON()),
 nav:[...document.querySelectorAll('.ds-hero__desktop-nav a,.ds-hero__menu')].filter(visible).length,
 overflow:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll('h1').length};
});}
async function at(selector,position,center=false){
 await page.locator(selector).first().evaluate((e,{position,center})=>{const r=e.getBoundingClientRect();scrollTo({top:scrollY+r.top+(center?r.height/2:0)-position,behavior:'instant'});},{position,center});
 await page.waitForTimeout(60);
}
async function layout(){return page.evaluate(()=>{
 const rect=e=>{const r=e.getBoundingClientRect();return[r.x,r.y+scrollY,r.width,r.height].map(n=>Math.round(n*100)/100);};
 const cards=[...document.querySelectorAll('.project-card')];
 return{width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
 border:document.querySelector('#projets').getBoundingClientRect().left,
 gaps:cards.map(card=>getComputedStyle(card).columnGap),
 separation:cards.slice(1).map((e,i)=>e.getBoundingClientRect().top-cards[i].getBoundingClientRect().bottom),
 projects:cards.map(card=>card.querySelector('h3').textContent.trim()),
 titleMargin:getComputedStyle(document.querySelector('.project-copy > p')).marginTop,
 lineHeight:getComputedStyle(document.querySelector('.project-copy > p')).lineHeight,
 mediaAbove:cards.every(e=>{const f=e.querySelector('figure').getBoundingClientRect(),c=e.querySelector('.project-copy').getBoundingClientRect();return c.top>=f.bottom;}),
 alternating:cards.map(e=>{const f=e.querySelector('figure').getBoundingClientRect(),c=e.querySelector('.project-copy').getBoundingClientRect();return f.left<c.left?'left':'right';}),
 rectangles:[...document.querySelectorAll('#projets,#studio,#stephane,.project-card,.project-copy')].map(rect),
};});}

try{
 const before=JSON.parse(await fs.readFile(`${baseline}/avant.json`,'utf8'));
 for(const {width,height,measurements} of before.sizes.filter(e=>[360,390,768].includes(e.width))){
  await open(width,height);await still();
  const after=await page.evaluate(selectors=>Object.fromEntries(selectors.map(s=>{const e=document.querySelector(s),c=getComputedStyle(e);return[s,{rect:e.getBoundingClientRect().toJSON(),color:c.color,font:c.font,display:c.display,objectPosition:c.objectPosition,background:c.background,transform:c.transform}];})),Object.keys(measurements));
  const differences=[];
  for(const [selector,old] of Object.entries(measurements)){
   const now=after[selector];
   if(JSON.stringify(old)!==JSON.stringify(now))differences.push({selector,before:old,after:now});
  }
  await page.locator('.ds-hero').screenshot({path:`${out}/hero-apres-${width}.png`});
  await check(`Hero ${width}px : mêmes rectangles, police, couleurs, boutons et cadrages`,!differences.length,differences);
  const a=await sharp(`${baseline}/hero-avant-${width}.png`).ensureAlpha().raw().toBuffer(),b=await sharp(`${out}/hero-apres-${width}.png`).ensureAlpha().raw().toBuffer();
  let delta=0;for(let i=0;i<Math.min(a.length,b.length);i++)delta+=Math.abs(a[i]-b[i]);
  await check(`Capture mobile ${width}px : pixels de contrôle`,a.length===b.length&&delta/a.length<1,{meanChannelDifference:delta/a.length});
  await sharp({create:{width:width*2,height:height+36,channels:4,background:'#faf8f6'}}).composite([
   {input:Buffer.from(`<svg width="${width*2}" height="36"><text x="12" y="24" font-size="16">Avant</text><text x="${width+12}" y="24" font-size="16">Après</text></svg>`),top:0,left:0},
   {input:`${baseline}/hero-avant-${width}.png`,top:36,left:0},{input:`${out}/hero-apres-${width}.png`,top:36,left:width},
  ]).png().toFile(`${out}/comparaison-mobile-${width}.png`);
  await page.locator('.ds-hero__menu').focus();await page.keyboard.press('Enter');
  await page.waitForFunction(()=>document.querySelector('dialog').open);
  await page.screenshot({path:`${out}/menu-${width}.png`});await page.keyboard.press('Escape');
  await page.waitForFunction(()=>!document.querySelector('dialog').open);
  await check(`Menu ${width}px conservé et Escape restitue le focus`,await page.locator('.ds-hero__menu').evaluate(e=>e===document.activeElement));
 }
 for(const [width,height] of [[899,800],[900,800],[901,800],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[900,480],[1280,500]]){
  await open(width,height);await still();const m=await hero();report.hero.push(m);
  const desktop=width>=900;
  const pass=m.overflow===0&&m.h1===1&&m.buttons.every(b=>!b.clipped)&&(!desktop||(
   m.centers.every(c=>Math.abs(c-width/2)<1)&&m.colors.every(c=>c==='rgb(255, 255, 255)')&&m.nav===0&&
   Math.abs(m.logo.left-m.sceneRects[1].left)<1&&Math.abs(m.brandName.right-m.sceneRects[1].right)<1&&
   m.brand.bottom<m.title.top&&
   Math.abs(m.buttons[0].rect.top-m.buttons[1].rect.top)<1&&
   m.buttons.every((b,i)=>Math.abs(b.rect.left+b.rect.width/2-(m.sceneRects[2*i].left+m.sceneRects[2*i].width/2))<=2)&&
   m.sceneRects.every(r=>Math.abs(r.top)<1&&Math.abs(r.height-m.hero.height)<1)&&
   m.buttons.every(b=>b.rect.bottom<m.hero.bottom-60)&&m.title.bottom<m.paragraph.top));
  await check(`Hero ${width} × ${height} : largeur de marque, centrage, boutons, blanc et couverture vidéo`,pass,m);
  await page.locator('.ds-hero').screenshot({path:`${out}/hero-${width}x${height}.png`});
 }
 for(const [width,height] of [[900,480],[1280,720],[1440,900]]){
  await open(width,height);await page.evaluate(()=>document.documentElement.style.fontSize='200%');await still();const m=await hero();
  await check(`Hero texte 200 % ${width} × ${height}, sans collision ni découpe`,!m.overflow&&m.buttons.every(b=>!b.clipped&&b.rect.top>m.paragraph.bottom&&b.rect.bottom<m.hero.bottom-50)&&m.brand.bottom<m.title.top,m);
  await page.locator('.ds-hero').screenshot({path:`${out}/hero-200-${width}.png`});
 }
 await open(1440);await page.locator('.ds-hero__brand').focus();await page.keyboard.press('Tab');
 await check('Ordinateur : aucun lien de navigation invisible au clavier',await page.locator('.ds-hero__cta--primary').evaluate(e=>e===document.activeElement));
 await check('Destinations des deux CTA et de la flèche conservées',await page.evaluate(()=>document.querySelector('.ds-hero__cta--primary').hash==='#contact-form'&&document.querySelector('.ds-hero__cta--secondary').hash==='#projets'&&document.querySelector('.ds-hero__scroll').hash==='#publics'));
 await open(899,800);await page.locator('.ds-hero__menu').click();await page.setViewportSize({width:900,height:800});
 await page.waitForFunction(()=>!document.querySelector('dialog').open);
 await check('Passage 899 → 900 ferme le menu et libère le défilement',await page.evaluate(()=>document.documentElement.style.overflow!=='hidden'));
 await page.setViewportSize({width:390,height:844});
 await check('Retour mobile : menu rétabli',await page.locator('.ds-hero__menu').isVisible());
 for(const width of [320,390,768,900,901,1024,1440]){
  const variants=[];
  for(const variant of ['initial','ajuste']){
   await open(width,900,`?rythme=${variant}&repere=conserve`);
   await page.locator('#projets img').evaluateAll(images=>Promise.all(images.map(i=>{i.loading='eager';return i.decode();})));
   await page.waitForSelector('.service-carousel[data-enhanced]');
   const m=await layout();variants.push(m);
   report.spacing.push({variant,...m});
   await check(`Référence ${width}px ${variant}, deux projets et une colonne jusqu’à 900`,m.overflow===0&&m.projects.join('|')==='Portfolio artiste|Application de mise en relation'&&(width<=900?m.mediaAbove:m.alternating.join()==='left,right'));
   if([390,1440].includes(width)){
    await open(width,900,`?rythme=${variant}#projets`);
    await page.locator('#projets img').evaluateAll(async images=>{for(const i of images)i.loading='eager';await Promise.all(images.map(i=>i.decode()));});
    await page.locator('#projets').screenshot({path:`${out}/reference-${variant}-${width}.png`});
   }
  }
  await check(`Initial/Ajusté ${width}px : géométrie identique`,JSON.stringify(variants[0])===JSON.stringify(variants[1]),variants);
 }
 for(const variant of ['initial','ajuste'])for(const width of [390,1440]){
  await open(width,800,`?rythme=${variant}`);
  const ep=800*(variant==='initial'?.90:.82),lp=800*(variant==='initial'?.55:.50);
  await at('#studio [data-ds-entry]',ep+4);await page.waitForTimeout(180);
  await check(`Entrée ${variant} ${width}px : attente avant seuil`,await page.locator('#studio [data-ds-entry]').first().getAttribute('data-ds-entry-state')==='pending');
  await page.evaluate(()=>{
   window.v2Times={};const entry=document.querySelector('#studio [data-ds-entry]'),content=entry.querySelector('[data-ds-entry-content]');
   const observer=new MutationObserver(()=>{if(entry.dataset.dsEntryState!=='running')return;observer.disconnect();
    const a=content.getAnimations()[0];window.v2Times.entry={top:entry.getBoundingClientRect().top,timing:a.effect.getTiming(),keyframes:a.effect.getKeyframes()};
    a.finished.then(()=>{window.v2Times.entry.elapsed=performance.now()-a.startTime-a.effect.getTiming().delay;window.v2Times.entry.done=true;}).catch(()=>{});
   });observer.observe(entry,{attributes:true,attributeFilter:['data-ds-entry-state']});
  });
  await at('#studio [data-ds-entry]',ep-1);await page.waitForFunction(()=>window.v2Times.entry?.done);
  const entry=await page.evaluate(()=>window.v2Times.entry);report.timings.push({variant,width,kind:'entry',...entry});
  await check(`Entrée ${variant} ${width}px : seuil/délai/durée réels`,Math.abs(entry.top-ep)<=2&&entry.timing.delay===(variant==='initial'?0:100)&&entry.timing.duration===(variant==='initial'?600:720)&&Math.abs(entry.elapsed-entry.timing.duration)<80,entry);
  await at('#studio [data-ds-entry]',ep+40);await at('#studio [data-ds-entry]',ep-5);
  await check(`Entrée ${variant} ${width}px : aucun rejeu au retour`,await page.locator('#studio [data-ds-entry]').first().evaluate(e=>e.dataset.dsEntryState==='done'&&e.querySelector('[data-ds-entry-content]').getAnimations().length===0));
  await open(width,800,`?rythme=${variant}`);await at('#projects-title',lp+4,true);
  await check(`Trait ${variant} ${width}px : indépendant, attend le centre`,await page.locator('#projects-title').getAttribute('data-ds-line-state')==='pending');
  await page.evaluate(()=>{
   window.v2Line={};const title=document.querySelector('#projects-title');const observer=new MutationObserver(()=>{if(title.dataset.dsLineState!=='running')return;observer.disconnect();
    const a=title.querySelector('path').getAnimations()[0],r=title.getBoundingClientRect();window.v2Line={center:r.top+r.height/2,timing:a.effect.getTiming()};
    a.finished.then(()=>{window.v2Line.elapsed=performance.now()-a.startTime-a.effect.getTiming().delay;window.v2Line.done=true;}).catch(()=>{});
   });observer.observe(title,{attributes:true,attributeFilter:['data-ds-line-state']});
  });
  await at('#projects-title',lp-1,true);await page.waitForFunction(()=>window.v2Line.done);const line=await page.evaluate(()=>window.v2Line);report.timings.push({variant,width,kind:'line',...line});
  await check(`Trait ${variant} ${width}px : seuil/délai/durée réels`,Math.abs(line.center-lp)<=2&&line.timing.delay===(variant==='initial'?0:100)&&line.timing.duration===(variant==='initial'?780:900)&&Math.abs(line.elapsed-line.timing.duration)<80,line);
 }
 await open(390,844,'?rythme=initial&repere=conserve#projets');
 await check('Ancre directe : traits des projets immédiatement lisibles, paramètres conservés',await page.evaluate(()=>document.querySelector('[data-studio]').dataset.dsRhythm==='initial'&&[...document.querySelectorAll('#projets [data-ds-line]')].every(e=>e.dataset.dsLineState==='done')&&location.search.includes('repere=conserve')));
 await open(390,844);await page.locator('#service-tab-site').focus();
 await check('Focus clavier : entrée des services immédiatement visible',await page.locator('#studio [data-ds-entry]').evaluate(e=>e.dataset.dsEntryState==='done'&&getComputedStyle(e.firstElementChild).opacity==='1'));
 await page.keyboard.press('ArrowRight');await page.waitForTimeout(800);
 await check('Carrousel : clavier et mouvement 675 ms conservés',await page.locator('.service-carousel').getAttribute('data-active')==='application');
 await open(390,844);await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));await page.waitForTimeout(100);
 await check('Saut rapide en fin de page : tout reste lisible',await page.locator('[data-ds-entry],[data-ds-line]').evaluateAll(list=>list.every(e=>e.dataset.dsEntryState==='done'||e.dataset.dsLineState==='done')));
 await page.emulateMedia({reducedMotion:'reduce'});await open(390,844);
 await check('Mouvement réduit : tous les contenus et traits complets',await page.evaluate(()=>[...document.querySelectorAll('[data-ds-entry],[data-ds-line]')].every(e=>e.dataset.dsEntryState==='done'||e.dataset.dsLineState==='done')&&[...document.querySelectorAll('video')].every(v=>v.paused)));
 await page.emulateMedia({reducedMotion:'no-preference'});
 const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),staticPage=await noJs.newPage();await staticPage.goto(origin);
 await check('Sans JavaScript : textes, chapitres et traits visibles',await staticPage.evaluate(()=>document.querySelectorAll('#stephane .ds-bio__chapter').length===3&&[...document.querySelectorAll('[data-ds-entry-content],.ds-bio__chapter p,[data-project=portfolio] .project-copy > :is(h3,p)')].every(e=>getComputedStyle(e).opacity==='1')&&[...document.querySelectorAll('.ds-title-line path')].every(e=>getComputedStyle(e).strokeDashoffset==='0px')));await noJs.close();
 await open(1440,900);await still(0);
 const clips=await page.locator('.ds-hero video').evaluateAll(v=>v.map(e=>({duration:e.duration,rate:e.playbackRate,src:e.currentSrc})));report.clips=clips;
 const buffers=[];
 for(let i=0;i<6;i++){
  await page.locator('.ds-hero video').evaluateAll(async(list,fraction)=>{await Promise.all(list.map(async v=>{v.pause();v.currentTime=Math.max(.02,v.duration*fraction-.03);if(v.seeking)await new Promise(r=>v.addEventListener('seeked',r,{once:true}));}));},i/5);
  const img=await page.locator('.ds-hero').screenshot({path:`${out}/sequence-${i}.png`});buffers.push(await sharp(img).resize(480,300).toBuffer());
 }
 await sharp({create:{width:1440,height:600,channels:3,background:'#faf8f6'}}).composite(buffers.map((input,i)=>({input,left:(i%3)*480,top:Math.floor(i/3)*300}))).png().toFile(`${out}/boucles-ordinateur.png`);
 await page.locator('.ds-hero video').evaluateAll(list=>Promise.all(list.map(async v=>{v.currentTime=0;await v.play();})));
 const samples=await page.evaluate(async seconds=>{
  const samples=[];const until=performance.now()+seconds*1000;
  while(performance.now()<until){samples.push({colors:[...document.querySelectorAll('h1,h1 span')].map(e=>getComputedStyle(e).color),centers:[...document.querySelectorAll('.ds-hero__brand,h1,.ds-hero__text')].map(e=>{const r=e.getBoundingClientRect();return r.left+r.width/2;}),times:[...document.querySelectorAll('.ds-hero video')].map(v=>({time:v.currentTime,rate:v.playbackRate,paused:v.paused}))});await new Promise(r=>setTimeout(r,250));}return samples;
 },Math.max(...clips.map(c=>c.duration))+1);
 report.loopSamples=samples;
 await check('Boucles à vitesse réelle : blanc pur et centrage constants, trois vidéos en lecture',samples.every(s=>s.colors.every(c=>c==='rgb(255, 255, 255)')&&s.centers.every(c=>Math.abs(c-720)<1)&&s.times.every(t=>t.rate===1&&!t.paused))&&clips.every((_,i)=>samples.some((s,n)=>n>0&&s.times[i].time<samples[n-1].times[i].time)),{samples:samples.length,seconds:Math.max(...clips.map(c=>c.duration))+1});
 await check('Aucune erreur JavaScript/console',report.errors.length===0,report.errors);
 report.pass=report.checks.every(c=>c.pass);
}catch(error){report.errors.push(String(error.stack||error));report.pass=false;console.error(error);}finally{await save();await browser.close();}
if(!report.pass)process.exitCode=1;
