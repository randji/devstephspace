// Recette Chrome réelle ; réutilise l'outillage local du dépôt, sans dépendance de production.
// Après npm run build et npm start : node scripts/portfolio-artiste-qa.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const { chromium } = await import(pathToFileURL(path.resolve('.tools/browser-qa/node_modules/playwright-core/index.mjs')));
const origin = process.env.STUDIO_URL || 'http://127.0.0.1:3000';
const output = 'docs/portfolio-artiste';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
const report = { date: new Date().toISOString(), browser: browser.version(), origin, checks: [], sizes: [], errors: [], externalProtocolMessages: [], media: [] };
await fs.mkdir(output, { recursive: true });
page.on('pageerror', error => report.errors.push(String(error)));
page.on('console', message => {
  if (message.type() !== 'error') return;
  if (message.text().includes('mailto:') && message.text().includes('handler')) report.externalProtocolMessages.push(message.text());
  else report.errors.push(`console.error: ${message.text()}`);
});
page.on('response', response => { if (response.status() >= 400 && response.url().startsWith(origin)) report.errors.push(`${response.status()} ${response.url()}`); });
const save = () => fs.writeFile(`${output}/browser-results.json`, JSON.stringify(report, null, 2));
async function check(name, pass, details) {
  report.checks.push({ name, pass: Boolean(pass), ...(details === undefined ? {} : { details }) });
  console.log(`${pass ? 'OK' : 'ÉCHEC'} ${name}`);
  await save();
}
async function loaded() {
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    await Promise.all([...document.images].map(img => img.decode()));
  });
}
async function geometry() {
  return page.evaluate(() => {
    const bad = [...document.querySelectorAll('main *, header *')].filter(e => {
      const r = e.getBoundingClientRect();
      return r.width && (r.left < -1 || r.right > innerWidth + 1);
    }).map(e => `${e.tagName}.${e.className}`);
    const buttons = [...document.querySelectorAll('.pf-button')].filter(e => e.getBoundingClientRect().width).map(e => {
      const r = e.getBoundingClientRect(), style = getComputedStyle(e);
      return { text: e.textContent.trim() || e.getAttribute('aria-label'), width: r.width, height: r.height, clipped: e.scrollWidth > e.clientWidth + 1, gradient: style.backgroundImage, background: style.backgroundColor, radius: style.borderRadius };
    });
    const cards = [...document.querySelectorAll('.pf-price-card')].map(e => e.getBoundingClientRect().toJSON());
    const ctas = [...document.querySelectorAll('.pf-price-card .pf-button')].map(e => e.getBoundingClientRect().toJSON());
    return { width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth, bad, buttons, cards, aligned: innerWidth < 600 ? cards[1].top > cards[0].bottom : Math.abs(ctas[0].bottom - ctas[1].bottom) < 1 };
  });
}

try {
  const response = await page.goto(`${origin}/portfolio-artiste`);
  await loaded();
  await check('Route de production locale répond 200', response.status() === 200);
  for (const [width, height] of [[320,568],[360,740],[390,844],[768,1024],[1024,800],[1280,900],[1440,1000]]) {
    await page.setViewportSize({ width, height });
    await loaded();
    const result = await geometry();
    result.pass = result.scrollWidth <= width && !result.bad.length && result.buttons.every(b => b.height >= 44 && !b.clipped) && result.aligned;
    report.sizes.push(result);
    await check(`Responsive ${width} × ${height}, CTA entiers et tarifs alignés/empilés`, result.pass, result.bad);
    if ([390,1440].includes(width)) {
      await page.screenshot({ path: `${output}/page-${width}.png`, fullPage: true });
      await page.locator('#tarifs').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${output}/tarifs-${width}.png` });
    }
  }
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const result = await geometry();
    await check(`Texte à 200 % sur ${width}px sans débordement`, result.scrollWidth <= width && !result.bad.length && result.buttons.every(b => !b.clipped), { scrollWidth: result.scrollWidth, outside: result.bad, clippedButtons: result.buttons.filter(b => b.clipped) });
    if (width === 320) await page.screenshot({ path: `${output}/texte-200-320.png`, fullPage: true });
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
  await check('H1 unique, métadonnées et français', await page.evaluate(() => document.querySelectorAll('h1').length === 1 && document.documentElement.lang === 'fr' && document.title === 'Portfolio artiste : votre site sur mesure | DS Studio Web' && document.querySelector('meta[name="description"]').content.includes('790 €')));
  await check('Toutes les ancres locales existent', await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].every(a => document.getElementById(a.hash.slice(1)))));
  await check('Image de démo liée, aucun faux lecteur', await page.evaluate(() => !!document.querySelector('.pf-demo-visual[href="https://portfolioartist-eosin.vercel.app/"]') && !document.querySelector('video,iframe,[aria-label*="lecture"]')));
  await check('Tous les CTA démo utilisent la destination vérifiée', await page.locator('a[href="https://portfolioartist-eosin.vercel.app/"]').count() === 3);
  await check('Images décodées et hero entier', await page.evaluate(() => [...document.images].every(img => img.naturalWidth && img.width && img.height) && getComputedStyle(document.querySelector('.pf-hero-visual img')).objectFit === 'contain'));
  await check('Capsules : dégradé très clair et fin alpha zéro', (await geometry()).buttons.every(b =>
    b.gradient.startsWith('linear-gradient(105deg, rgba(219, 201, 183, 0.') &&
    b.gradient.endsWith('rgba(219, 201, 183, 0) 100%)') && b.background === 'rgba(0, 0, 0, 0)'));
  await page.locator('.pf-hero .pf-button').first().hover();
  await check('Survol sans aplat', await page.locator('.pf-hero .pf-button').first().evaluate(e => getComputedStyle(e).backgroundColor === 'rgba(0, 0, 0, 0)' && getComputedStyle(e).backgroundImage.endsWith('rgba(219, 201, 183, 0) 100%)')));
  const contrast = await page.locator('.pf-hero .pf-button').first().evaluate(e => {
    const style = getComputedStyle(e), root = getComputedStyle(document.querySelector('.portfolio-page'));
    const rgb = value => value.match(/[\d.]+/g).slice(0,3).map(Number);
    const ink = rgb(style.color), base = rgb(root.backgroundColor);
    const tint = root.getPropertyValue('--pf-btn-tint').split(',').map(Number);
    const alpha = Number(root.getPropertyValue('--pf-btn-start-alpha'));
    const luminance = color => color.map(c => c/255).map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4).reduce((sum,c,i) => sum+c*[.2126,.7152,.0722][i],0);
    return Math.min(...[base,[255,255,255],base.map((c,i) => c*(1-alpha)+tint[i]*alpha)].map(bg => (luminance(bg)+.05)/(luminance(ink)+.05)));
  });
  await check('Contraste des capsules au moins 4,5:1 sur leurs fonds', contrast >= 4.5, contrast);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${origin}/portfolio-artiste`);
  await loaded();
  await page.keyboard.press('Tab');
  await check('Lien d’évitement premier au clavier', await page.locator('.skip-link').evaluate(e => e === document.activeElement));
  await page.keyboard.press('Enter');
  await check('Lien d’évitement mène au contenu', await page.locator('#portfolio').evaluate(e => e === document.activeElement));
  await page.locator('.pf-menu-toggle').focus();
  await page.keyboard.press('Enter');
  await check('Menu clavier modal et focus intérieur', await page.locator('#pf-menu').evaluate(e => e.open && e.contains(document.activeElement)));
  for (let i=0;i<8;i++) await page.keyboard.press('Tab');
  await check('Focus contenu dans le menu', await page.locator('#pf-menu').evaluate(e => e.contains(document.activeElement)));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('#pf-menu').open && document.querySelector('.pf-menu-toggle').getAttribute('aria-expanded') === 'false');
  await check('Escape ferme et restitue le focus', await page.locator('.pf-menu-toggle').evaluate(e => e === document.activeElement && e.getAttribute('aria-expanded') === 'false'));
  await page.keyboard.press('Enter');
  await page.locator('#pf-menu a[href="#tarifs"]').click();
  await page.waitForFunction(() => document.activeElement.id === 'tarifs');
  await check('Menu : destination visible et focus transféré', await page.locator('#tarifs').evaluate(e => e === document.activeElement && e.getBoundingClientRect().top >= 0 && e.getBoundingClientRect().top <= 80));
  await page.locator('a[href="?offre=presentation#contact-portfolio"]').click();
  await check('Choix Présentation préremplit formulaire et URL', await page.locator('#contact-need').inputValue() === 'presentation' && page.url().includes('offre=presentation') && await page.locator('#contact-portfolio').evaluate(e => e === document.activeElement));
  await page.locator('#contact-message').fill('Mon projet artistique — recette locale sans envoi.');
  await page.locator('a[href="?offre=portfolio#contact-portfolio"]').click();
  await check('Changer d’offre préserve le brouillon', await page.locator('#contact-need').inputValue() === 'portfolio' && (await page.locator('#contact-message').inputValue()).includes('Mon projet artistique'));
  await page.goBack();
  await check('Retour navigateur synchronise l’offre', await page.locator('#contact-need').inputValue() === 'presentation');
  await page.reload();
  await page.waitForFunction(() => document.getElementById('contact-need').value === 'presentation');
  await check('Rechargement conserve l’offre', await page.locator('#contact-need').inputValue() === 'presentation');
  await page.locator('#contact-need').selectOption('portfolio');
  await check('Sélecteur synchronise l’URL', new URL(page.url()).searchParams.get('offre') === 'portfolio');
  await check('Contact e-mail direct conserve la formule', (await page.locator('#contact-help a').getAttribute('href')).includes(encodeURIComponent('Portfolio — à partir de 790 €')));
  await check('Formulaire vide refusé', await page.locator('form').evaluate(e => !e.checkValidity()));
  await page.locator('#contact-name').fill('Recette locale');
  await page.locator('#contact-email').fill('invalide');
  await page.locator('#contact-message').fill('Mon portfolio de danse.');
  await check('E-mail invalide refusé', await page.locator('form').evaluate(e => !e.checkValidity()));
  await page.locator('#contact-email').fill('recette@example.test');
  await check('Formulaire valide accepté', await page.locator('form').evaluate(e => e.checkValidity()));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Page.enable');
  let mailto;
  cdp.on('Page.frameRequestedNavigation', e => { if (e.url.startsWith('mailto:')) mailto = e.url; });
  await page.locator('button[type="submit"]').focus();
  await check('Focus clavier bouton visible', await page.locator('button[type="submit"]').evaluate(e => e.matches(':focus-visible') && getComputedStyle(e).outlineStyle === 'solid' && parseFloat(getComputedStyle(e).outlineWidth) >= 2));
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  const email = mailto ? new URL(mailto) : null;
  await check('E-mail réel préparé avec destinataire, offre, prix et message', email?.pathname === 'contact@devsteph.fr' && email.searchParams.get('subject').includes('Portfolio — à partir de 790 €') && email.searchParams.get('body').includes('Formule : Portfolio — à partir de 790 €') && email.searchParams.get('body').includes('Mon portfolio de danse.'), email ? { destination: email.pathname, subject: email.searchParams.get('subject') } : 'Aucune navigation mailto observée');
  await check('Aucun faux succès d’envoi', (await page.locator('.form-status').textContent()).includes('Aucun message n’a été envoyé'));
  await check('Aucune donnée de formulaire stockée', await page.evaluate(() => localStorage.length === 0 && sessionStorage.length === 0));
  await page.goto(`${origin}/portfolio-artiste?offre=inconnue#contact-portfolio`);
  await loaded();
  await check('Offre inconnue ignorée', await page.locator('#contact-need').inputValue() === '');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await check('Mouvement réduit respecté', await page.locator('.pf-hero .pf-button').first().evaluate(e => getComputedStyle(e).transitionDuration === '0s'));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const file of await fs.readdir('public/studio/portfolio-artiste')) {
    const buffer = await fs.readFile(`public/studio/portfolio-artiste/${file}`);
    const meta = await sharp(buffer).metadata();
    const { data } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const original = await fs.readFile(`PACK_CODEX_PAGE_PORTFOLIO_DS/PACK_CODEX_PAGE_PORTFOLIO_DS/assets/${file}`);
    const hash = data => createHash('sha256').update(data).digest('hex');
    report.media.push({ file, width: meta.width, height: meta.height, alpha: meta.hasAlpha, cornerAlpha: data[3], identicalToPack: hash(buffer) === hash(original) });
  }
  await check('Sept vrais assets, alpha conservé, aucune retouche', report.media.length === 7 && report.media.every(m => m.identicalToPack && (m.file === 'demo-danse.webp' ? !m.alpha : m.alpha && m.cornerAlpha === 0)));
  await page.goto(origin);
  await page.getByRole('link', { name: 'Découvrir les formules Portfolio artiste' }).waitFor();
  await check('Nouvelle page accessible depuis l’accueil', await page.locator('a[href="/portfolio-artiste"]').count() > 0);
  await page.getByRole('link', { name: 'Échanger sur ce projet' }).click();
  await check('Contact existant de l’accueil préservé', await page.locator('#contact-need').inputValue() === 'Projet Taxi entre nous');
  for (const route of ['/mentions-legales','/portfolio-artiste']) await check(`Lien interne ${route}`, (await page.request.get(`${origin}${route}`)).status() === 200);
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await noJs.newPage();
  await staticPage.goto(`${origin}/portfolio-artiste`);
  await check('Contenu et contact lisibles sans JavaScript', await staticPage.locator('h1').isVisible() && await staticPage.locator('.pf-price-card').count() === 2 && await staticPage.locator('a[href="mailto:contact@devsteph.fr"]').count() >= 1);
  await noJs.close();
  await check('Aucune erreur JavaScript ou réponse locale en échec', report.errors.length === 0, report.errors);
  report.pass = report.checks.every(c => c.pass) && report.sizes.every(s => s.pass);
} catch (error) {
  report.errors.push(String(error.stack || error));
  report.pass = false;
  console.error(error);
} finally {
  await save();
  await browser.close();
}
if (!report.pass) process.exitCode = 1;
