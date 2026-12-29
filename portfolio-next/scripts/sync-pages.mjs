// Copy only the three new published files, preserving existing docs/ assets.
import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const destination = resolve(dirname(fileURLToPath(import.meta.url)), '../../docs');
await mkdir(destination, {recursive: true});
for (const file of ['index.html','service-worker.js','third-party-notices.txt']) {
  await copyFile(resolve(source, file), resolve(destination, file));
  console.log('Updated docs/' + file);
}
