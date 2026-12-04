// Banc local de recette. Ne fait partie ni des routes ni du build publié.
import http from 'node:http';
import fs from 'node:fs';
import content from '../app/config/studio-content.json' with { type: 'json' };

const target = Number(process.env.STUDIO_PORT || 3000);
const harness = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Recette locale DEV-STEPH</title>
<style>body{margin:0;font:16px Arial;background:#ddd;color:#202020}header{padding:12px;background:white;position:sticky;top:0;z-index:2}button{padding:10px;margin:4px}iframe{display:block;border:0;margin:20px auto;background:white}pre{white-space:pre-wrap;padding:16px;background:white}</style>
<header><strong>Recette locale DEV-STEPH</strong> <button id="run">Vérifier toutes les largeurs</button>
${[320,390,768,1280,1440].map(w=>`<button data-width="${w}">${w} px</button>`).join('')}
<a href="/" target="_blank">Ouvrir la page</a><span id="status"></span></header>
<button id="services">Voir les services</button>
<iframe id="preview" title="Page en cours de recette" width="1440" height="900" src="/"></iframe><pre id="results"></pre>
<script>
const content=${JSON.stringify(content)};
const frame=document.getElementById('preview'); const results=document.getElementById('results');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
document.querySelectorAll('[data-width]').forEach(b=>b.onclick=()=>{frame.width=b.dataset.width;frame.contentWindow.scrollTo(0,0);document.getElementById('status').textContent='Largeur '+b.dataset.width+' px';});
document.getElementById('services').onclick=()=>frame.contentDocument.getElementById('studio').scrollIntoView({behavior:'instant'});
document.getElementById('run').onclick=async()=>{
document.getElementById('run').disabled=true;
document.getElementById('status').textContent=' — Contrôles en cours';
// Repartir du HTML et de l'état React initiaux à chaque recette.
await new Promise(resolve=>{frame.onload=resolve;frame.src='/';});await delay(500);
const report={date:new Date().toISOString(),widths:[],checks:[]};
const check=(name,pass,details)=>report.checks.push({name,pass,details});
for(const width of [320,390,768,1280,1440]){
frame.width=width;frame.contentWindow.scrollTo(0,0);await delay(400);
const doc=frame.contentDocument;const win=frame.contentWindow;
const overflowing=()=>Array.from(doc.querySelectorAll('body *')).filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>win.innerWidth+1||r.left < -1)&&getComputedStyle(e).position!=='fixed'&&!e.closest('svg')&&!e.classList.contains('sr-only');}).map(e=>e.className||e.tagName);
const points=[];for(const y of [0,win.innerHeight,doc.documentElement.scrollHeight/2,doc.documentElement.scrollHeight]){win.scrollTo(0,y);await delay(80);points.push({y,overflow:doc.documentElement.scrollWidth>win.innerWidth,items:overflowing()});}
report.widths.push({width,viewport:win.innerWidth,scrollWidth:doc.documentElement.scrollWidth,pass:points.every(p=>!p.overflow&&p.items.length===0),points});
const cards=Array.from(doc.querySelectorAll('.ds-service-card'));
const buttons=Array.from(doc.querySelectorAll('.ds-service-cta'));
const bounds=cards.map(card=>card.getBoundingClientRect());
check('Grille de services à '+width+' px',width<900?bounds.every(b=>Math.abs(b.left-bounds[0].left)<1):bounds.every(b=>Math.abs(b.top-bounds[0].top)<1&&Math.abs(b.height-bounds[0].height)<1));
check('Boutons visibles à '+width+' px',buttons.every(button=>{const b=button.getBoundingClientRect(),card=button.closest('article').getBoundingClientRect();return b.width<=270.5&&b.height>=54&&b.left>card.left&&b.right<card.right&&b.bottom<card.bottom;}));
if(width>=900)check('Boutons alignés à '+width+' px',buttons.every(button=>Math.abs(button.getBoundingClientRect().bottom-buttons[0].getBoundingClientRect().bottom)<1));
}
const doc=frame.contentDocument,win=frame.contentWindow;
check('H1 unique et français',doc.querySelectorAll('h1').length===1&&doc.documentElement.lang==='fr');
check('Trois publics statiques',doc.querySelectorAll('.audience-card').length===3&&!doc.querySelector('.audience-card a,.audience-card button'));
check('Textes exacts des publics',content.audiences.every(a=>Array.from(doc.querySelectorAll('.audience-copy')).some(el=>el.textContent===a.title+a.description)));
check('Trois services distincts',doc.querySelectorAll('.ds-service-card').length===3);
check('Articles et un seul lien par service',Array.from(doc.querySelectorAll('.ds-service-card')).every(card=>card.tagName==='ARTICLE'&&card.querySelectorAll('a,button,[tabindex]').length===1)&&!doc.querySelector('a a'));
check('Textes exacts des services',content.services.items.every((service,index)=>{const card=doc.querySelectorAll('.ds-service-card')[index];return card.querySelector('h3').textContent===service.title&&card.querySelector('p').textContent===service.description;}));
check('Capsules blanches avec séparation oblique',Array.from(doc.querySelectorAll('.ds-service-cta')).every(button=>{const css=win.getComputedStyle(button),part=win.getComputedStyle(button,'::before');return css.backgroundColor==='rgb(255, 255, 255)'&&css.borderTopLeftRadius==='999px'&&part.clipPath==='polygon(28% 0px, 100% 0px, 100% 100%, 0px 100%)'&&button.querySelector('.ds-service-cta-arrow img').getAttribute('src')==='/studio/services-bvo-v3/button-triangle.svg';}));
check('Trois teintes BVO validées',Array.from(doc.querySelectorAll('.ds-service-card')).every((card,index)=>win.getComputedStyle(card).getPropertyValue('--service-accent').trim()===['#356fe4','#8844c9','#c45d35'][index]));
const gradients=[['rgb(86, 140, 244)','rgb(45, 98, 216)'],['rgb(175, 109, 221)','rgb(125, 43, 193)'],['rgb(223, 135, 103)','rgb(198, 85, 41)']];
const actualGradients=Array.from(doc.querySelectorAll('.ds-service-cta')).map(button=>win.getComputedStyle(button,'::before').backgroundImage);
// Le minificateur peut supprimer les positions 0%/100% implicites.
check('Dégradés BVO des extrémités',actualGradients.every((background,index)=>background.startsWith('linear-gradient(145deg,')&&gradients[index].every(color=>background.includes(color))),actualGradients);
check('Nouvelles icônes BVO dans src et srcset',Array.from(doc.querySelectorAll('.ds-service-icon')).every(picture=>{const img=picture.querySelector('img');return img.getAttribute('src').startsWith('/studio/services-bvo-v3/')&&picture.querySelector('source').srcset.split(',').every(candidate=>candidate.trim().startsWith('/studio/services-bvo-v3/'))&&img.currentSrc.includes('/studio/services-bvo-v3/');}));
check('Aucun filtre ni opacité sur les cartes et icônes',Array.from(doc.querySelectorAll('.ds-service-card,.ds-service-visual,.ds-service-icon,.ds-service-icon img')).every(el=>{const css=win.getComputedStyle(el);return css.filter==='none'&&css.opacity==='1';}));
check('Icônes décoratives et adaptatives',Array.from(doc.querySelectorAll('.ds-service-icon')).every(picture=>picture.querySelector('source').srcset.includes('320w')&&picture.querySelector('source').srcset.includes('640w')&&picture.querySelector('img').alt===''&&picture.querySelector('img').loading==='lazy'&&win.getComputedStyle(picture.querySelector('img')).opacity==='1'));
check('Deux projets',doc.querySelectorAll('.project-card').length===2);
check('Ancres valides',Array.from(doc.querySelectorAll('a[href^="#"]')).every(a=>a.hash.length>1&&doc.getElementById(decodeURIComponent(a.hash.slice(1)))));
for(const [index,service] of content.services.items.entries()){
doc.querySelectorAll('.ds-service-cta')[index].click();await delay(100);
check('Besoin prérempli : '+service.contactNeed,doc.getElementById('contact-need').value===service.contactNeed);
}
doc.querySelector('.project-card:nth-child(2) a').click();await delay(100);
check('Sujet Taxi prérempli',doc.getElementById('contact-need').value==='Projet Taxi entre nous');
const form=doc.querySelector('form');check('Formulaire vide refusé',!form.checkValidity());
doc.getElementById('contact-name').value='Recette locale';doc.getElementById('contact-email').value='invalide';doc.getElementById('contact-message').value='Test local, aucun envoi.';
check('E-mail invalide refusé',!form.checkValidity());doc.getElementById('contact-email').value='recette@example.test';check('Formulaire valide accepté',form.checkValidity());
check('Repli e-mail réel configuré',form.getAttribute('action')==='mailto:contact@devsteph.fr');
check('Aucun faux succès',!doc.querySelector('[role="status"]').textContent.includes('envoyé.'));
const images=Array.from(doc.images);images.forEach(img=>img.loading='eager');await Promise.all(images.map(img=>img.decode().catch(()=>{})));
check('Toutes les images décodées',images.every(img=>img.naturalWidth>0),images.filter(img=>!img.naturalWidth).map(img=>img.src));
const assetPaths=[...content.services.items.flatMap(service=>[service.icon,service.iconVariant320,service.iconVariant640]),'/studio/services-bvo-v3/waves.svg','/studio/services-bvo-v3/button-triangle.svg'];
const assetResponses=await Promise.all(assetPaths.map(async path=>{const response=await win.fetch(path);return {path,status:response.status};}));
check('Tous les chemins du pack servis en HTTP 200',assetResponses.every(response=>response.status===200),assetResponses);
const videos=Array.from(doc.querySelectorAll('video'));videos.forEach(v=>v.load());await delay(800);
check('Trois vidéos silencieuses et posters',videos.length===3&&videos.every(v=>v.muted&&v.playsInline&&v.loop&&v.poster));
win.scrollTo(0,0);await delay(300);const control=doc.querySelector('.video-control');if(control.getAttribute('aria-pressed')==='true')control.click();await delay(100);
check('Pause de toutes les vidéos',videos.every(v=>v.paused));control.click();await delay(1200);
check('Reprise des trois vidéos',videos.every(v=>!v.paused)&&control.getAttribute('aria-pressed')==='true');
win.scrollTo(0,doc.documentElement.scrollHeight);await delay(300);check('Pause hors écran',videos.every(v=>v.paused));
const targets=Array.from(doc.querySelectorAll('a,button,input,select,textarea')).filter(e=>!e.classList.contains('skip-link'));
check('Cibles de 44 pixels',targets.every(el=>el.getBoundingClientRect().height>=44),targets.filter(el=>el.getBoundingClientRect().height<44).map(el=>el.textContent));
frame.width='320';doc.documentElement.style.fontSize='200%';await delay(400);win.scrollTo(0,0);
check('Texte à 200% à 320 pixels sans débordement',doc.documentElement.scrollWidth<=win.innerWidth);
check('Cartes à 200% sans texte coupé',Array.from(doc.querySelectorAll('.ds-service-card h3,.ds-service-card p,.ds-service-cta-label')).every(el=>el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1));
doc.documentElement.style.fontSize='';frame.width='1440';
// Repli sans JavaScript : l'iframe sandboxée charge le HTML serveur sans exécuter React.
const staticFrame=document.createElement('iframe');staticFrame.sandbox='allow-same-origin';staticFrame.width='390';staticFrame.height='900';staticFrame.src='/';document.body.append(staticFrame);await new Promise(r=>staticFrame.onload=r);
const staticDoc=staticFrame.contentDocument;
check('Sans JS : textes et ancres de services',staticDoc.querySelectorAll('.audience-card').length===3&&staticDoc.querySelectorAll('.ds-service-cta').length===3&&Array.from(staticDoc.querySelectorAll('.ds-service-cta')).every(a=>a.getAttribute('href')==='#contact-form'&&staticDoc.getElementById('contact-form')));
staticDoc.querySelector('.ds-service-cta').click();await delay(400);
check('Sans JS : navigation réelle au formulaire',staticFrame.contentWindow.location.hash==='#contact-form');
check('Sans JS : vidéos statiques',Array.from(staticDoc.querySelectorAll('video')).every(v=>v.paused&&!v.autoplay));staticFrame.remove();
report.pass=report.widths.every(r=>r.pass)&&report.checks.every(r=>r.pass);results.textContent=JSON.stringify(report,null,2);document.getElementById('status').textContent=report.pass?' — TOUT VALIDÉ':' — ÉCHECS À CORRIGER';
await fetch('/__qa-report',{method:'POST',body:JSON.stringify(report,null,2)});
frame.width='1440';win.scrollTo(0,0);
window.scrollTo(0,0);document.getElementById('run').disabled=false;
};
</script></html>`;

http.createServer((req,res)=>{
  if(req.url==='/__qa'){res.setHeader('content-type','text/html; charset=utf-8');res.end(harness);return;}
  if(req.url==='/__qa-report'&&req.method==='POST'){
    let data='';req.on('data',chunk=>data+=chunk);req.on('end',()=>{fs.mkdirSync('docs/cartes-services-bvo-v3',{recursive:true});fs.writeFileSync('docs/cartes-services-bvo-v3/browser-results.json',data);res.end('ok');});return;
  }
  const upstream=http.request({hostname:'127.0.0.1',port:target,path:req.url,method:req.method,headers:{...req.headers,host:'localhost:'+target}},response=>{res.writeHead(response.statusCode,response.headers);response.pipe(res);});
  upstream.on('error',error=>{res.writeHead(502);res.end(error.message);});req.pipe(upstream);
}).listen(4100,'127.0.0.1',()=>console.log('Recette : http://localhost:4100/__qa'));
