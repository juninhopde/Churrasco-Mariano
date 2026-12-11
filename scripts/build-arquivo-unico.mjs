/**
 * Gera um HTML único (CSS, JS e favicon embutidos) que funciona com clique duplo,
 * sem servidor. Use depois de:  npx vite build --config vite.config.singlefile.ts
 *
 * Rode tudo de uma vez com:  npm run build:arquivo-unico
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = resolve('dist-single');
const read = (f) => readFileSync(resolve(dir, f), 'utf8');

const js = read('bundle.js');
const css = read('bundle.css');
const favicon = readFileSync(resolve(dir, 'favicon.png'));
const appleIcon = readFileSync(resolve(dir, 'apple-touch-icon.png'));
let html = read('index.html');

if (js.toLowerCase().includes('</script')) {
  throw new Error('O bundle contém </script> — não é seguro embutir inline.');
}

// Ícones incorporados apenas na versão offline, não no site público.
html = html.replace('./favicon.png', `data:image/png;base64,${favicon.toString('base64')}`);
html = html.replace('./apple-touch-icon.png', `data:image/png;base64,${appleIcon.toString('base64')}`);

// CSS no lugar do <link>
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/bundle\.css"[^>]*>/, () => `<style>\n${css}\n</style>`);

// remove o <script> que o Vite coloca no <head> ...
html = html.replace(/\s*<script type="module"[^>]*src="\.\/bundle\.js"[^>]*><\/script>/, '');
// ... e reinsere no fim do <body>, senão o script roda antes do #root existir
html = html.replace(/<\/body>/, () => `  <script>\n${js}\n  </script>\n</body>`);

if (html.indexOf('id="root"') > html.indexOf('<script>\n')) {
  throw new Error('O script ficou antes do #root — a página abriria em branco.');
}

// Trava: o arquivo único não pode depender de nenhum arquivo solto ao lado dele.
// Se aparecer "./bundle.jpg" (ou similar), alguma imagem local ficou de fora e quebraria.
const loose = html.match(/\.\/bundle\.[a-z0-9]+/gi);
if (loose) {
  throw new Error(`O HTML ainda aponta para arquivo externo: ${[...new Set(loose)].join(', ')}`);
}

const out = resolve('site-clique-e-abre.html');
writeFileSync(out, html, 'utf8');
console.log(`OK: ${out} (${(html.length / 1024).toFixed(0)} KB)`);
