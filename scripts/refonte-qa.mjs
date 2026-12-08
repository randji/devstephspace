// Recette locale de la refonte du 8 décembre. Aucun code de cette page n'est publié.
import http from 'node:http';
import fs from 'node:fs';
const target = Number(process.env.STUDIO_PORT || 3000);
const sizes = [[320,568],[360,700],[390,740],[390,844],[768,1024],[1280,800]];
const harness = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Recette refonte DS</title>
<style>body{margin:0;font:15px Arial;background:#dedede;color:#202020}header{padding:10px;background:white;position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;align-items:center;gap:6px}button,a{padding:10px;min-height:44px;box-sizing:border-box}iframe{display:block;border:0;margin:16px auto;background:white}pre{white-space:pre-wrap;padding:16px;background:white}#status{padding:8px}#log{font-size:14px}</style>
<header><strong>Recette refonte DS</strong><button id="run">Vérifier la refonte</button>${sizes.map(([w,h])=>`<button data-size="${w},${h}">${w} × ${h}</button>`).join('')}
<button id="hero">Hero</button><button id="publics">Publics</button><button id="studio">Services</button><button id="projets">Projets</button><button id="method-title">Méthode</button><button id="contact">Contact</button>
<button id="reduced">Mouvement réduit simulé</button><button id="blocked">Autoplay refusé simulé</button><button id="normal">Mode normal</button><span id="status">Prêt</span></header>
<iframe id="preview" title="Prototype DS en recette" width="390" height="740" src="/__case?mode=normal"></iframe><pre id="log"></pre><pre id="results"></pre>
<script>
const frame=document.getElementById('preview'), status=document.getElementById('status'),log=document.getElementById('log');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const $=(s,d=frame.contentDocument)=>d.querySelector(s);
const $$=(s,d=frame.contentDocument)=>Array.from(d.querySelectorAll(s));
const load=async mode=>{frame.src='/__case?mode='+mode;await new Promise(r=>frame.onload=r);await wait(700);await frame.contentDocument.fonts.ready;};
const go=async id=>{const doc=frame.contentDocument;doc.documentElement.style.scrollBehavior='auto';if(id==='hero')frame.contentWindow.scrollTo(0,0);else doc.getElementById(id)?.scrollIntoView({block:'start'});await wait(200);};
document.querySelectorAll('[data-size]').forEach(b=>b.onclick=async()=>{const [w,h]=b.dataset.size.split(',');frame.width=w;frame.height=h;await go('hero');status.textContent=w+' × '+h;});
for(const id of ['hero','publics','studio','projets','method-title','contact'])document.getElementById(id).onclick=()=>go(id);
for(const mode of ['reduced','blocked','normal'])document.getElementById(mode).onclick=()=>load(mode);
document.getElementById('run').onclick=async()=>{
document.getElementById('run').disabled=true;
const report={date:new Date().toISOString(),sizes:[],checks:[],errors:[]};
const save=()=>fetch('/__qa-report',{method:'POST',body:JSON.stringify(report,null,2)});
const check=async(name,pass,details)=>{report.checks.push({name,pass:Boolean(pass),...(details===undefined?{}:{details})});log.textContent=report.checks.map(c=>(c.pass?'OK ':'ÉCHEC ')+c.name).join('\\n');await save();};
try{
await load('normal');
for(const [width,height] of ${JSON.stringify(sizes)}){
frame.width=width;frame.height=height;await wait(300);const doc=frame.contentDocument,win=frame.contentWindow;
await go('hero');const hero=$('.ds-hero').getBoundingClientRect();const ctas=$$('.ds-hero__cta').map(a=>{const r=a.getBoundingClientRect();return {top:r.top,bottom:r.bottom,width:r.width};});
const points=[];for(const id of ['hero','publics','studio','projets','contact']){await go(id);points.push({id,scrollWidth:doc.documentElement.scrollWidth,viewport:win.innerWidth,overflow:doc.documentElement.scrollWidth>win.innerWidth});}
await go('publics');const audience=$$('.audience-card').map(a=>a.getBoundingClientRect());
const triangle=audience[0].top===audience[1].top&&audience[0].left<audience[1].left&&audience[2].top>audience[0].top&&Math.abs((audience[2].left+audience[2].right)/2-(audience[0].left+audience[1].right)/2)<2;
const projects=$$('.project-card').map(p=>p.getBoundingClientRect());
const entry={width,height,heroHeight:hero.height,ctasVisible:ctas.every(r=>r.top>=0&&r.bottom<=height+1),points,triangle,projectColumn:projects.length===3&&projects.every(p=>Math.abs(p.left-projects[0].left)<2),centralCardWidth:$('.ds-service-card[data-position="center"]').getBoundingClientRect().width};
entry.pass=entry.ctasVisible&&Math.abs(entry.heroHeight-height)<2&&points.every(p=>!p.overflow)&&triangle&&entry.projectColumn;report.sizes.push(entry);await save();
}
frame.width='390';frame.height='740';await wait(200);
await check('H1 unique et français',$$('h1').length===1&&frame.contentDocument.documentElement.lang==='fr'&&$('h1').textContent==='Vos idées prennent forme.');
await check('Trois publics dans le bon ordre',$$('.audience-copy h3').map(e=>e.textContent).join('|')==='Artiste|Indépendant|Association'&&!$('.audience-card a,.audience-card button'));
await check('Trois services, trois projets et suite complète',$$('.ds-service-card').length===3&&$$('.project-card').length===3&&$('#method-title')&&$('#contact-form')&&$('footer'));
await check('Ancres locales valides',$$('a[href^="#"]').every(a=>a.hash.length>1&&frame.contentDocument.getElementById(decodeURIComponent(a.hash.slice(1)))));
await check('Flèche du hero vers les publics',$('.ds-hero__scroll').hash==='#publics');
await go('studio');
let carousel=$('.service-carousel');
await check('Première carte Site internet',carousel.dataset.active==='site');
await wait(6300);await check('Rotation automatique Site vers Application',carousel.dataset.active==='application',carousel.dataset.active);
await wait(6200);await check('Rotation automatique Application vers Solutions',carousel.dataset.active==='solutions',carousel.dataset.active);
await wait(6200);await check('Rotation automatique cyclique vers Site',carousel.dataset.active==='site',carousel.dataset.active);
await check('Un seul CTA accessible au centre',$$('.ds-service-content:not([inert]) .ds-service-cta').length===1);
const win=frame.contentWindow;
const pointerEvent=(name,x,y)=>new win.PointerEvent(name,{bubbles:true,pointerType:'touch',pointerId:99,clientX:x,clientY:y,button:0});
const scene=$('.service-scene');scene.dispatchEvent(pointerEvent('pointerdown',240,200));
// setPointerCapture exige un vrai pointeur : le mouvement manuel est aussi contrôlé dans Chrome.
scene.setPointerCapture=()=>{};scene.dispatchEvent(pointerEvent('pointermove',140,204));scene.dispatchEvent(pointerEvent('pointerup',100,204));await wait(1000);
await check('Balayage synthétique sélectionne Application',carousel.dataset.active==='application');
const beforeClick=frame.contentWindow.location.hash;$('.ds-service-card[data-position="center"] a').click();await wait(100);
// La suppression du clic dure 450ms ; ce clic intervient après la transition, il doit être utile.
await check('CTA actif préremplit Application',$('#contact-need').value==='Application sur mesure');
await go('studio');const side=$('.ds-service-card[data-position="right"] .service-select');side.click();await wait(1000);
await check('Sélection latérale sans navigation',carousel.dataset.active==='solutions'&&win.location.hash===beforeClick||carousel.dataset.active==='solutions'&&win.location.hash==='#contact-form');
const tab=$('#service-tab-site');tab.focus();tab.click();await wait(100);tab.dispatchEvent(new win.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));await wait(1000);
await check('Sélection clavier et focus conservé',carousel.dataset.active==='application'&&frame.contentDocument.activeElement.id==='service-tab-application');
const focused=carousel.dataset.active;await wait(6300);await check('Pause pendant le focus',carousel.dataset.active===focused&&carousel.dataset.rotating==='false');
frame.contentDocument.activeElement.blur();await wait(100);
carousel.dispatchEvent(new win.PointerEvent('pointerover',{bubbles:true,pointerType:'mouse'}));await wait(100);const hovered=carousel.dataset.active;await wait(6300);
await check('Pause au survol',carousel.dataset.active===hovered&&carousel.dataset.rotating==='false');carousel.dispatchEvent(new win.PointerEvent('pointerout',{bubbles:true,pointerType:'mouse',relatedTarget:frame.contentDocument.body}));
await go('hero');const offscreen=carousel.dataset.active;await wait(6300);await check('Pause du carrousel hors écran',carousel.dataset.active===offscreen&&carousel.dataset.rotating==='false');
await go('studio');win.__qaHidden=true;frame.contentDocument.dispatchEvent(new win.Event('visibilitychange'));await wait(100);const hidden=carousel.dataset.active;await wait(6300);
await check('Pause en arrière-plan',carousel.dataset.active===hidden&&$$('video').every(v=>v.paused));win.__qaHidden=false;frame.contentDocument.dispatchEvent(new win.Event('visibilitychange'));
const pause=$('.carousel-pause');pause.click();await wait(100);await check('Commande de suspension',pause.getAttribute('aria-pressed')==='true'&&carousel.dataset.rotating==='false');pause.click();await go('hero');
const menu=$('.ds-hero__menu');menu.click();await wait(100);await check('Menu modal ouvert',$('dialog').open&&menu.getAttribute('aria-expanded')==='true');
$('#ds-hero-menu a[href="#studio"]').click();await wait(500);await check('Menu fermé et bonne destination studio',!$('dialog').open&&Math.abs($('#studio').getBoundingClientRect().top-28)<40,$('#studio').getBoundingClientRect().top);
await go('hero');await wait(600);const times=$$('video').map(v=>v.currentTime);await wait(900);await check('Trois vidéos réellement en lecture',$$('video').every((v,i)=>!v.paused&&v.currentTime!==times[i]),$$('video').map(v=>({paused:v.paused,time:v.currentTime,ready:v.readyState})));
await go('contact');await wait(300);await check('Pause des vidéos hors écran',$$('video').every(v=>v.paused));
const form=$('form');await check('Formulaire vide refusé',!form.checkValidity());$('#contact-name').value='Recette locale';$('#contact-email').value='invalide';$('#contact-message').value='Test local sans envoi.';await check('E-mail invalide refusé',!form.checkValidity());$('#contact-email').value='recette@example.test';await check('Formulaire valide accepté',form.checkValidity());
await check('Repli e-mail existant et aucun faux succès',form.getAttribute('action')==='mailto:contact@devsteph.fr'&&!$('.form-status').textContent);
const images=$$('img');images.forEach(img=>img.loading='eager');await Promise.all(images.map(img=>img.decode().catch(()=>{})));await check('Images décodées et dimensionnées',images.every(img=>img.naturalWidth&&img.width&&img.height),images.filter(img=>!img.naturalWidth).map(img=>img.src));
frame.width='320';frame.height='568';frame.contentDocument.documentElement.style.fontSize='200%';await wait(400);await check('Texte à 200% sans débordement horizontal',frame.contentDocument.documentElement.scrollWidth<=win.innerWidth,frame.contentDocument.documentElement.scrollWidth);frame.contentDocument.documentElement.style.fontSize='';
report.errors.push(...(win.__qaErrors||[]));
await load('reduced');await go('hero');await wait(500);await check('Mouvement réduit : trois posters sans autoplay',$$('video').every(v=>v.paused&&!v.autoplay&&v.poster));await go('studio');carousel=$('.service-carousel');const reduced=carousel.dataset.active;await wait(6300);await check('Mouvement réduit : pas de rotation',carousel.dataset.active===reduced&&carousel.dataset.rotating==='false');$('#service-tab-solutions').click();await wait(100);await check('Mouvement réduit : trois services sélectionnables',carousel.dataset.active==='solutions');
await load('blocked');await go('hero');await wait(500);await check('Refus autoplay : posters et CTA conservés',$$('video').every(v=>v.paused&&v.poster)&&$$('.ds-hero__cta').length===2);report.errors.push(...(frame.contentWindow.__qaErrors||[]));
await load('normal');frame.width='390';frame.height='740';await go('hero');
await check('Pas d’erreur JavaScript observée',report.errors.length===0,report.errors);
report.pass=report.sizes.every(r=>r.pass)&&report.checks.every(r=>r.pass);status.textContent=report.pass?'TOUT VALIDÉ':'ÉCHECS À CORRIGER';
}catch(error){report.errors.push(String(error.stack||error));report.pass=false;status.textContent='ERREUR DE RECETTE';}
document.getElementById('results').textContent=JSON.stringify(report,null,2);await save();document.getElementById('run').disabled=false;
};
</script></html>`;

const instrument = mode => `<script>
window.__qaErrors=[];addEventListener('error',e=>{if(e.message)window.__qaErrors.push(e.message)});addEventListener('unhandledrejection',e=>window.__qaErrors.push(String(e.reason)));
Object.defineProperty(document,'hidden',{get:()=>window.__qaHidden||false,configurable:true});
${mode==='blocked'?`HTMLMediaElement.prototype.play=function(){return Promise.reject(new DOMException('Refus autoplay simulé','NotAllowedError'))};`:''}
${mode==='reduced'?`const original=window.matchMedia.bind(window);window.matchMedia=q=>q==='(prefers-reduced-motion: reduce)'?{matches:true,media:q,addEventListener(){},removeEventListener(){}}:original(q);`:''}
</script>`;

http.createServer((req,res)=>{
  if(req.url==='/__qa'){res.setHeader('content-type','text/html; charset=utf-8');res.end(harness);return;}
  if(req.url==='/__qa-report'&&req.method==='POST'){
    let data='';req.on('data',chunk=>data+=chunk);req.on('end',()=>{fs.mkdirSync('docs/refonte-20261208',{recursive:true});fs.writeFileSync('docs/refonte-20261208/browser-results.json',data);res.end('ok');});return;
  }
  const parsed=new URL(req.url,'http://localhost');const isCase=parsed.pathname==='/__case';
  const upstream=http.request({hostname:'127.0.0.1',port:target,path:isCase?'/':req.url,method:req.method,headers:{...req.headers,host:'localhost:'+target,'accept-encoding':'identity'}},response=>{
    if(isCase){let html='';response.setEncoding('utf8');response.on('data',data=>html+=data);response.on('end',()=>{res.writeHead(response.statusCode,{'content-type':'text/html; charset=utf-8'});res.end(html.replace('<head>','<head>'+instrument(parsed.searchParams.get('mode'))));});}
    else {res.writeHead(response.statusCode,response.headers);response.pipe(res);}
  });upstream.on('error',error=>{res.writeHead(502);res.end(error.message);});req.pipe(upstream);
}).listen(4100,'127.0.0.1',()=>console.log('Recette : http://localhost:4100/__qa'));
