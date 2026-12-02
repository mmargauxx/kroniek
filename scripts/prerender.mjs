import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntry = path.join(distDir, 'server', 'entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(indexPath, 'utf-8');
const appHtml = render();
const html = template.replace('<!--app-html-->', appHtml);

fs.writeFileSync(indexPath, html, 'utf-8');
fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });
console.log('Prerender voltooid: dist/index.html');
