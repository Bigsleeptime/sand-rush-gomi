// Keep the release playable from file:// with no module loader or network.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
function read(path) {
  return readFileSync(new URL(path, root), 'utf8').replace(/\r\n/g, '\n');
}

const scripts = ['runtime', 'models', 'landscape', 'physics', 'render', 'main'];
const parts = {
  trophy: read('assets/trophy.svg').trim().replace(' xmlns="http://www.w3.org/2000/svg"', ''),
  styles: read('src/style.css').trimEnd(),
  scripts: scripts.map(name => read('src/' + name + '.js').trimEnd()).join('\n'),
};
let page = read('src/page.html');
for (const [name, text] of Object.entries(parts)) {
  const token = '{{' + name + '}}';
  if (page.split(token).length !== 2) throw new Error('Expected one ' + token);
  page = page.replace(token, () => text);
}
const output = fileURLToPath(new URL('index.html', root));
if (process.argv.includes('--check')) {
  if (page !== read('index.html')) {
    console.error('index.html is out of date. Run node scripts/build.mjs and commit index.html.');
    process.exitCode = 1;
  } else console.log('index.html matches the source files.');
} else {
  writeFileSync(output, page);
  console.log('Built index.html');
}
