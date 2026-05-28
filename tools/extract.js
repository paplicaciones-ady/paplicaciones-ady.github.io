const fs = require('fs');
const path = require('path');
const vm = require('vm');

const src = path.resolve(__dirname, '..', 'js', 'componentes.js');
const dest = path.resolve(__dirname, '..', 'componentes');

const code = fs.readFileSync(src, 'utf-8')
  .replace('const COMPONENTES =', 'COMPONENTES =');
const sandbox = { COMPONENTES: undefined, console };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const COMPONENTES = sandbox.COMPONENTES;

for (const [section, variants] of Object.entries(COMPONENTES)) {
  const dir = path.join(dest, section);
  fs.mkdirSync(dir, { recursive: true });

  for (const [key, html] of Object.entries(variants)) {
    const file = path.join(dir, `${key}.html`);
    fs.writeFileSync(file, html.trimStart() + '\n', 'utf-8');
    console.log(`  ✓ ${section}/${key}.html`);
  }
}

console.log(`\nDone — ${Object.values(COMPONENTES).reduce((a, v) => a + Object.keys(v).length, 0)} files extracted.`);
