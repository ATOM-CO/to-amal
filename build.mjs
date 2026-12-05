import { readFile, writeFile } from 'node:fs/promises';
import { mountRose } from './dist/rose.js';

// A classic script works both on static hosting and when index.html is opened
// directly. The authored modules remain separate for maintenance.
const modules = ['rose.js', 'music.js', 'app.js'];
const sources = await Promise.all(modules.map(name => readFile(new URL(`./dist/${name}`, import.meta.url), 'utf8')));
const bundle = sources.map((source, index) => {
  const classic = source.replace(/^import\s+[^\r\n]+;\r?\n/gm, '').replace(/^export\s+(?=function\s)/gm, '');
  if (/^\s*(?:import|export)\s/m.test(classic)) throw new Error(`Unexpected module syntax in ${modules[index]}`);
  return `// ${modules[index]}\n${classic}`;
}).join('\n\n');
await writeFile(new URL('./dist/website.js', import.meta.url), `/* À toi. Standalone browser bundle. */\n(() => {\n'use strict';\n${bundle}\n})();\n`);
// Keep the main artwork visible before JavaScript starts, including file previews.
const roseMarkup = { innerHTML: '', classList: { add() {} } };
mountRose(roseMarkup, { autoplay: false });
const htmlPath = new URL('./dist/index.html', import.meta.url);
const html = await readFile(htmlPath, 'utf8');
await writeFile(htmlPath, html.replace(/<!-- ROSE_ART_START -->[\s\S]*?<!-- ROSE_ART_END -->/, `<!-- ROSE_ART_START -->${roseMarkup.innerHTML}<!-- ROSE_ART_END -->`));
console.log('Built dist/website.js — supports direct file opening and static hosting.');
