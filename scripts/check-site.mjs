import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.env.PORTFOLIO_URL || 'http://127.0.0.1:3000';
const slugs = ['relaydesk','glamsheet','hindustan-planet','quackquack','bestpicksfor','nicobar'];
const pages = ['/', '/about', '/contact', '/resume', '/work', ...slugs.map(slug => '/work/' + slug)];
for (const path of pages) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path + ' status');
  const html = await response.text();
  assert.ok(html.includes('id="main"'), path + ' main landmark');
  assert.ok(!/\bfreelance\b/i.test(html), path + ' prohibited visible terminology');
  assert.ok(html.includes('github.com/itzruddha'), path + ' GitHub link');
  assert.ok(html.includes('mailto:aniruddhamandal540@gmail.com'), path + ' email link');
  assert.ok(html.includes('/resume/Aniruddha-Mandal-Resume.pdf'), path + ' resume download');
  if (path.startsWith('/work/')) assert.ok(html.includes('Illustrative project artwork'), path + ' artwork labelling');
  console.log('PASS page ' + path);
}
const resume = await fetch(base + '/resume/Aniruddha-Mandal-Resume.pdf');
assert.equal(resume.status, 200);
assert.match(resume.headers.get('content-type') || '', /application\/pdf/);
const pdf = Buffer.from(await resume.arrayBuffer());
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
assert.ok(pdf.length > 3000);
assert.deepEqual(pdf, await readFile('public/resume/Aniruddha-Mandal-Resume.pdf'));
console.log('PASS downloadable PDF matches verified file');
for (const file of ['portrait-hero','relaydesk-cover','glamsheet-cover','expertise-orbit','hindustanplanet-cover','quackquack-cover','bestpicksfor-cover','nicobar-cover']) {
  const response = await fetch(base + '/images/' + file + '.png');
  assert.equal(response.status, 200, file);
  assert.match(response.headers.get('content-type') || '', /image\/png/);
}
const missing = await fetch(base + '/not-a-real-portfolio-page');
assert.equal(missing.status, 404);
console.log('PASS artwork files, PDF delivery, and 404 route. These HTTP checks do not substitute for browser interaction tests.');
