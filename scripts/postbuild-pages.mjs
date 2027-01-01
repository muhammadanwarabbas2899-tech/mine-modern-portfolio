import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
await copyFile(resolve(dist, 'index.html'), resolve(dist, '404.html'));
console.log('postbuild-pages: wrote dist/404.html');
