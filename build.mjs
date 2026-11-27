import { build } from 'esbuild';
import { copyFile, mkdir, writeFile } from 'node:fs/promises';

await mkdir('docs', { recursive: true });
await build({
  entryPoints: ['src/viewer.js'],
  outfile: 'docs/viewer.js',
  bundle: true,
  minify: true,
  legalComments: 'eof',
  target: 'es2020',
  format: 'esm'
});
await Promise.all([
  copyFile('src/index.html', 'docs/index.html'),
  copyFile('src/style.css', 'docs/style.css'),
  copyFile('node_modules/three/LICENSE', 'docs/three-LICENSE.txt'),
  writeFile('docs/.nojekyll', '')
]);
