// Aplica os textos de content/site.json no index.html.
// Cada texto editável fica entre marcadores <!--cms:chave--> ... <!--/cms:chave-->.
// Uso: node scripts/render-content.mjs           (grava o index.html)
//      node scripts/render-content.mjs --check   (só confere; sai com erro se estiver desatualizado)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = join(root, 'index.html');
const data = JSON.parse(readFileSync(join(root, 'content', 'site.json'), 'utf8'));

const esc = (v) => String(v ?? '').trim()
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (v) => (Array.isArray(v) ? v : []);

const blocks = {
  'menu.servicos': esc(data.menu?.servicos),
  'menu.processo': esc(data.menu?.processo),
  'menu.contato': esc(data.menu?.contato),
  'inicio.titulo': esc(data.inicio?.titulo),
  'inicio.texto': esc(data.inicio?.texto),
  'inicio.botao': esc(data.inicio?.botao),
  'inicio.link': esc(data.inicio?.link),
  'servicos.titulo': esc(data.servicos?.titulo),
  'servicos.subtitulo': esc(data.servicos?.subtitulo),
  'servicos.itens': list(data.servicos?.itens).map((it, i) =>
    `\n      <li class="tile" style="--i:${i}"><h3>${esc(it.titulo)}</h3><p>${esc(it.texto)}</p></li>`).join(''),
  'processo.titulo': esc(data.processo?.titulo),
  'processo.subtitulo': esc(data.processo?.subtitulo),
  'processo.etapas': list(data.processo?.etapas).map((it, i) =>
    `\n        <li>\n          <h3>${i + 1}. ${esc(it.titulo)}</h3>\n          <p>${esc(it.texto)}</p>\n        </li>`).join(''),
  'contato.titulo': esc(data.contato?.titulo),
  'contato.subtitulo': esc(data.contato?.subtitulo),
  'contato.botao': esc(data.contato?.botao),
  'contato.email': esc(data.contato?.email || 'comercial@solaapps.com'),
  'rodape.texto': esc(data.rodape?.texto),
};

const before = readFileSync(htmlPath, 'utf8');
let html = before;
for (const [key, value] of Object.entries(blocks)) {
  const k = key.replace(/\./g, '\\.');
  const re = new RegExp(`(<!--cms:${k}-->)[\\s\\S]*?(<!--/cms:${k}-->)`, 'g');
  if (!re.test(html)) throw new Error(`Marcador não encontrado no index.html: ${key}`);
  html = html.replace(re, (_, a, b) => a + value + b);
}
if (data.seo?.titulo) html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(data.seo.titulo)}</title>`);
if (data.seo?.descricao) html = html.replace(/<meta name="description" content="[^"]*">/,
  () => `<meta name="description" content="${esc(data.seo.descricao)}">`);

if (process.argv.includes('--check')) {
  if (html !== before) { console.error('index.html está desatualizado em relação a content/site.json'); process.exit(1); }
  console.log('index.html está em dia com content/site.json');
} else if (html !== before) {
  writeFileSync(htmlPath, html);
  console.log('index.html atualizado');
} else {
  console.log('Nada a mudar');
}
