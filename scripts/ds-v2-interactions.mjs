import { chromium } from '../.tools/browser-qa/node_modules/playwright-core/index.mjs';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const origin=process.env.STUDIO_URL||'http://localhost:3110',out=process.env.STUDIO_QA_DIR||'.tools/studio-qa';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const p=await browser.newPage({viewport:{width:1440,height:900}}),report={checks:[],errors:[]};
p.on('pageerror',e=>report.errors.push(String(e)));
function check(name,pass,details){report.checks.push({name,pass:!!pass,details});console.log(`${pass?'OK':'ÉCHEC'} ${name}`);}
async function open(){await p.goto(origin);await p.waitForFunction(()=>document.querySelector('[data-studio]')?.dataset.dsRhythm);await p.evaluate(()=>document.documentElement.style.scrollBehavior='auto');}
async function position(selector,top){await p.locator(selector).first().evaluate((e,top)=>scrollTo({top:scrollY+e.getBoundingClientRect().top-top,behavior:'instant'}),top);await p.waitForTimeout(70);}
try{
 await open();await p.mouse.move(0,0);
 await p.evaluate(()=>{window.cycles=[];const e=document.querySelector('.service-carousel');new MutationObserver(()=>{window.cycles.push({time:performance.now(),moving:!!e.dataset.moving,active:e.dataset.active,duration:e.querySelector('[data-recycling=true]')?.getAnimations()[0]?.effect.getTiming().duration});}).observe(e,{attributes:true,attributeFilter:['data-moving']});});
 await p.locator('.service-carousel').scrollIntoViewIfNeeded();
 await p.waitForFunction(()=>window.cycles.length>=4,null,{timeout:17000});
 const cycles=await p.evaluate(()=>window.cycles.slice(0,4));
 check('Carrousel : 675 ms par mouvement et 4800 ms de repos conservés',cycles[0].duration===675&&cycles[2].duration===675&&Math.abs(cycles[2].time-cycles[1].time-4800)<220,cycles);
 await p.locator('.device-preview').scrollIntoViewIfNeeded();await p.waitForFunction(()=>document.querySelector('.device-preview video').currentTime>.2);
 check('Vidéo portfolio réelle en lecture, hero arrêté hors écran',await p.evaluate(()=>{const v=document.querySelector('.device-preview video');return!v.paused&&v.playbackRate===1&&v.muted&&[...document.querySelectorAll('.ds-hero video')].every(e=>e.paused);}));
 const demo=p.locator('#projets button[aria-haspopup=dialog]');
 await demo.click();await p.locator('dialog.taxi-demo[open]').waitFor();await p.keyboard.press('Escape');
 await p.locator('dialog.taxi-demo').waitFor({state:'hidden'});
 check('Taxi Entre Nous : ouverture, fermeture et retour au déclencheur',await demo.evaluate(e=>document.activeElement===e));
 await open();await p.setViewportSize({width:1440,height:1000});await position('#studio [data-ds-entry]',825);
 check('Redimensionnement : entrée en attente juste après le nouveau seuil',await p.locator('#studio [data-ds-entry]').first().getAttribute('data-ds-entry-state')==='pending');
 await position('#studio [data-ds-entry]',819);
 check('Redimensionnement : seuil recalculé à 820 px',await p.locator('#studio [data-ds-entry]').first().getAttribute('data-ds-entry-state')==='running');
 await p.evaluate(()=>{const url=new URL(location.href);url.searchParams.set('rythme','initial');url.searchParams.set('repere','conserve');history.replaceState(null,'',url);dispatchEvent(new PopStateEvent('popstate'));});
 check('Changement de variante : animation nettoyée, contenu déjà lu complet',await p.evaluate(()=>document.querySelector('[data-studio]').dataset.dsRhythm==='initial'&&document.querySelector('#studio [data-ds-entry]').dataset.dsEntryState==='done'&&location.search.includes('repere=conserve')));
 await open();await position('#studio [data-ds-entry]',790);
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(50);
 check('Réduction activée pendant une entrée : fin immédiate',await p.locator('[data-ds-entry]').evaluateAll(list=>list.every(e=>e.dataset.dsEntryState==='done'&&!e.querySelector('[data-ds-entry-content]').getAnimations().length)));
 await p.emulateMedia({reducedMotion:'no-preference'});
 for(const width of[320,390]){
  await p.setViewportSize({width,height:844});await open();await p.evaluate(()=>document.documentElement.style.fontSize='200%');await p.waitForTimeout(150);
  check(`Sections à 200 % sur ${width}px : pas de débordement`,await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
 }
 check('Aucun fichier média modifié',!execFileSync('git',['diff','--name-only','HEAD','--','public/studio/video','public/studio/demo','public/studio/taxi'],{encoding:'utf8'}).trim());
 check('Aucune erreur JavaScript',!report.errors.length,report.errors);report.pass=report.checks.every(c=>c.pass);
}catch(error){report.errors.push(String(error.stack||error));report.pass=false;console.error(error);}finally{await fs.writeFile(`${out}/interactions.json`,JSON.stringify(report,null,2));await browser.close();}
if(!report.pass)process.exitCode=1;
