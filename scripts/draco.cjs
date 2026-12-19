const fs = require('node:fs');
const path = require('node:path');

const source = path.join('node_modules', 'three', 'examples', 'jsm', 'libs', 'draco', 'gltf');
const output = path.join('public', 'draco');

fs.mkdirSync(output, { recursive: true });
for (const file of ['draco_decoder.wasm', 'draco_wasm_wrapper.js']) {
  fs.copyFileSync(path.join(source, file), path.join(output, file));
}
