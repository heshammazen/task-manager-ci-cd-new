import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';

const outputDirectory = new URL('../dist/', import.meta.url);
await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(new URL('../src/', import.meta.url), outputDirectory, { recursive: true });

// A small build-time marker makes it clear which commit produced this build.
const htmlPath = new URL('../dist/index.html', import.meta.url);
const html = await readFile(htmlPath, 'utf8');
const builtHtml = html.replace('</body>', '\n  <meta name="build" content="GitHub Actions CI/CD">\n</body>');
await writeFile(htmlPath, builtHtml);
console.log('Build complete: static website generated in dist/');
