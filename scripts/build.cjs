'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');
const allowed = /^src\/(?:styles|runtime|pwa)\/[\w.-]+$/;
const used = new Set();
const html = template.replace(/@@ORBIT:([^@]+)@@/g, (_, file) => {
  if (!allowed.test(file) || used.has(file)) throw new Error('Invalid or repeated source: ' + file);
  used.add(file);
  return fs.readFileSync(path.join(root, file), 'utf8');
});
if (html.includes('@@ORBIT:') || used.size !== 15) throw new Error('Incomplete source assembly');
// Parse the complete scripts, not the individual legacy shared-scope fragments.
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>/g)];
const main = scripts[0];
const bootstrap = scripts.find(s => s[0] === '<script id="pwa-phone-bootstrap">');
if (!main || !bootstrap) throw new Error('Missing scripts');
for (const [name, start] of [['orbit-runtime', main], ['orbit-pwa', bootstrap]]) {
  const begin = start.index + start[0].length;
  const end = html.indexOf('</script>', begin);
  if (end < 0) throw new Error('Unclosed script: ' + name);
  new vm.Script(html.slice(begin, end), { filename: name + '.js' });
}
const output = path.join(root, 'index.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(output, 'utf8') !== html) {
    console.error('index.html is stale. Run npm run build and commit the generated file.');
    process.exitCode = 1;
  } else console.log('Build is reproducible and JavaScript syntax is valid.');
} else {
  fs.writeFileSync(output, html, 'utf8');
  console.log('Built standalone index.html (' + Buffer.byteLength(html) + ' bytes)');
}
