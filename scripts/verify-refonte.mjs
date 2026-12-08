import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const directory = 'docs/refonte-20261208';
const root = 'http://127.0.0.1:3000';
const html = await (await fetch(root)).text();
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
const images = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
const paths = [
  '/', '/mentions-legales', '/logoDSteph.png',
  ...['danseur', 'peintre', 'artisan'].flatMap(name => [`/studio/video/${name}.mp4`, `/studio/posters/${name}.webp`]),
  ...['public-artiste', 'public-association', 'public-independant', 'portfolio-prototype', 'projet-taxi-concept', 'methode-atelier'].map(name => `/studio/images/${name}.webp`),
  ...['ds-relief-desktop', 'ds-relief-mobile'].map(name => `/studio/backgrounds/${name}.webp`),
  ...['icon-site-bleu-320.webp', 'icon-application-violet-320.webp', 'icon-solutions-orange-320.webp', 'waves.svg', 'button-triangle.svg'].map(name => `/studio/services-bvo-v3/${name}`),
];
const resources = await Promise.all(paths.map(async path => {
  const response = await fetch(root + path, { method: 'HEAD' });
  return { path, status: response.status, type: response.headers.get('content-type') };
}));
const originals = ['public/logoDSteph.png', ...['danseur', 'peintre', 'artisan'].flatMap(name => [`public/studio/video/${name}.mp4`, `public/studio/posters/${name}.webp`])].map(path => {
  const original = execFileSync('git', ['show', `HEAD:${path}`], { maxBuffer: 8 * 1024 * 1024 });
  const current = fs.readFileSync(path);
  return { path, unchanged: original.equals(current), sha256: crypto.createHash('sha256').update(current).digest('hex') };
});
const report = {
  date: new Date().toISOString(), resources, originals, duplicateIds,
  allImagesDimensioned: images.every(image => /\bwidth="\d+"/.test(image) && /\bheight="\d+"/.test(image)),
  french: html.includes('<html lang="fr"'),
  singleH1: (html.match(/<h1\b/g) || []).length === 1,
  renderedServicesWithoutJS: (html.match(/class="ds-service-card /g) || []).length === 3,
  renderedProjects: (html.match(/class="project-card"/g) || []).length === 3,
};
report.pass = resources.every(resource => resource.status === 200) && originals.every(original => original.unchanged) && !duplicateIds.length && report.allImagesDimensioned && report.french && report.singleH1 && report.renderedServicesWithoutJS && report.renderedProjects;
fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/technical-results.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ pass: report.pass, resources: resources.length, originalsUnchanged: originals.every(original => original.unchanged), duplicateIds, allImagesDimensioned: report.allImagesDimensioned }, null, 2));
if (!report.pass) process.exitCode = 1;
