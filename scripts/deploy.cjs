'use strict';
const fs = require('node:fs');
const path = require('node:path');
require('./build.cjs');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
fs.mkdirSync(out, { recursive: true });
for (const name of ['index.html', 'sw.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(root, name), path.join(out, name));
}
console.log('Prepared static deployment in dist/');
