// Comparaisons constituées uniquement de captures Chrome réelles horodatées.
import { chromium } from '../.tools/browser-qa/node_modules/playwright-core/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
const origin=process.env.STUDIO_URL||'http://localhost:3110',out=process.env.STUDIO_QA_DIR||'.tools/studio-qa';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const records=[];
try{
 for(const [width,height] of [[390,844],[1440,900]]){
  const pages=await Promise.all(['initial','ajuste'].map(async variant=>{
   const page=await browser.newPage({viewport:{width,height}});await page.goto(`${origin}/?rythme=${variant}`);
   await page.waitForFunction(()=>document.querySelector('[data-studio]')?.dataset.dsRhythm);
   await page.evaluate(async()=>{document.documentElement.style.scrollBehavior='auto';await document.fonts.ready;document.querySelectorAll('img').forEach(e=>e.loading='eager');await Promise.all([...document.images].map(e=>e.decode().catch(()=>{})));scrollTo(0,0);});
   await page.addStyleTag({content:'nextjs-portal{display:none!important}'});return page;
  }));
  const points=await pages[0].evaluate(()=>({project:document.querySelector('#projets').getBoundingClientRect().top+scrollY-innerHeight*.75,end:document.querySelector('#stephane').getBoundingClientRect().bottom+scrollY-innerHeight*.6}));
  const folder=path.resolve(`.tools/ds-v2-record-${width}`);await fs.mkdir(folder,{recursive:true});
  const frames=[],start=Date.now();let skew=0;
  while(Date.now()-start<14000){
   const t=(Date.now()-start)/1000;
   const y=t<1?0:t<3?points.project*(t-1)/2:points.project+(points.end-points.project)*Math.min(1,(t-3)/10);
   await Promise.all(pages.map(page=>page.evaluate(y=>scrollTo(0,y),y)));
   const captures=await Promise.allSettled(pages.map(async page=>{const time=Date.now();return{time,image:await page.screenshot({type:'jpeg',quality:80,animations:'allow'})};}));
   if(captures.some(r=>r.status==='rejected'))throw new Error('Une capture comparative a échoué.');
   const values=captures.map(r=>r.value);skew=Math.max(skew,Math.abs(values[0].time-values[1].time));
   const n=frames.length,file=path.join(folder,`${String(n).padStart(5,'0')}.jpg`);
   const labels=Buffer.from(`<svg width="${width*2}" height="36"><rect width="100%" height="100%" fill="#faf8f6"/><g fill="#211d1a" font-size="16" font-family="Arial"><text x="12" y="24">Initial</text><text x="${width+12}" y="24">Ajusté</text></g></svg>`);
   await sharp({create:{width:width*2,height:height+36,channels:3,background:'#faf8f6'}}).composite([{input:labels,left:0,top:0},...values.map((v,i)=>({input:v.image,left:i*width,top:36}))]).jpeg({quality:85}).toFile(file);
   frames.push({file:path.basename(file),time:values[0].time/1000,scrollY:Math.round(y)});
   const pause=100-(Date.now()-start-t*1000);if(pause>0)await new Promise(r=>setTimeout(r,pause));
  }
  const list=frames.map((f,i)=>`file '${f.file}'\nduration ${Math.max(.001,(frames[i+1]?.time??f.time+.1)-f.time)}`).join('\n');
  await fs.writeFile(path.join(folder,'frames.txt'),list);
  const video=`${out}/comparaison-rythme-${width}.mp4`;
  execFileSync(path.resolve('.tools/package/ffmpeg.exe'),['-hide_banner','-loglevel','error','-y','-safe','0','-f','concat','-i','frames.txt','-vf',width>1000?'fps=24,scale=1440:468':'fps=24','-c:v','libx264','-crf','22','-pix_fmt','yuv420p','-movflags','+faststart',path.resolve(video)],{cwd:folder});
  records.push({width,height,frames:frames.length,duration:frames.at(-1).time-frames[0].time,maxCaptureSkewMs:skew,video,scrollPoints:points});
  await fs.writeFile(`${out}/videos.json`,JSON.stringify(records,null,2));
  console.log(`Comparaison ${width}px : ${frames.length} captures, ${records.at(-1).duration.toFixed(1)} s`);
  await Promise.all(pages.map(p=>p.close()));
 }
}finally{await browser.close();}
