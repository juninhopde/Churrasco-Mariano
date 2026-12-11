import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const dir = process.argv[2] || 'dist';
const read = (name) => readFileSync(new URL('../' + dir + '/' + name, import.meta.url));
const html = read('index.html').toString();
const url = 'https://marianochurrasco.com.br/';
assert.match(html, /<html lang="pt-BR"/);
assert.match(html, /<title>Mariano Churrasco/);
assert.ok(html.includes('href="' + url + '"'));
assert.ok(html.includes('content="' + url + 'og.jpg"'));
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.ok(schema['@graph'].some(x => x['@type'] === 'WebSite' && x.name === 'Mariano Churrasco' && x.url === url));
assert.ok(schema['@graph'].some(x => x.telephone === '+5511973829765'));
for (const file of ['favicon.png', 'apple-touch-icon.png']) {
  const png = read(file);
  assert.equal(png.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 180);
  assert.equal(png.readUInt32BE(20), 180);
}
assert.equal(read('og.jpg').subarray(0,2).toString('hex'), 'ffd8');
assert.ok(read('robots.txt').toString().includes(url + 'sitemap.xml'));
assert.ok(read('sitemap.xml').toString().includes('<loc>' + url + '</loc>'));
assert.ok(read('llms.txt').toString().includes(url));
console.log('SEO: metadados, JSON-LD, ícones, imagem social, robots, sitemap e llms.txt OK.');
