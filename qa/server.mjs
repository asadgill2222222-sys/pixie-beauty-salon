import http from 'node:http';
import { randomInt } from 'node:crypto';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { mkdir, mkdtemp, readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
async function htmlPages(directory = '') {
  const entries = await readdir(path.join(root, directory), {withFileTypes:true});
  return entries.filter(entry => entry.isFile() && entry.name.endsWith('.html'))
    .map(entry => path.posix.join(directory, entry.name)).sort();
}

const topLevel = (await htmlPages()).filter(name => name !== '404.html');
let services = [];
try {
  services = await htmlPages('services');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
// The empty route tests the public directory entry independently of index.html.
export const pages = [...(topLevel.includes('index.html') ? [''] : []), ...topLevel, ...services];
export const artifactName = route => route ? route.replace(/\.html$/, '').replaceAll('/', '-') : 'root';
export const executablePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';

export async function captureDirectory(prefix) {
  const parent = path.join(tmpdir(), 'pixie-beauty-salon-cmp');
  await mkdir(parent, {recursive:true});
  return mkdtemp(path.join(parent, prefix + '-'));
}
const mime = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',woff2:'font/woff2',svg:'image/svg+xml',jpg:'image/jpeg',txt:'text/plain',xml:'application/xml'};

export async function serve() {
  const missing = await readFile(path.join(root, '404.html'));
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const file = path.resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
      const relative = path.relative(root, file);
      if (!/^(?:(?:services\/)?[\w-]+\.html|site\.(?:css|js)|favicon\.svg|robots\.txt|sitemap\.xml|fonts\/[\w-]+\.woff2|images\/[\w-]+\.(?:webp|jpg))$/.test(relative)) {
        throw Error('Outside published site');
      }
      const info = await stat(file);
      if (!info.isFile()) throw Error('Expected a file');
      const data = req.method === 'HEAD' ? undefined : await readFile(file);
      res.writeHead(200, {'content-type':mime[path.extname(file).slice(1)] || 'application/octet-stream', 'content-length':info.size});
      res.end(data);
    } catch {
      res.writeHead(404, {'content-type':mime.html, 'content-length':missing.length});
      res.end(req.method === 'HEAD' ? undefined : missing);
    }
  });
  // Bind directly so another parallel run cannot take the port between check and use.
  for (let attempt = 0; ; attempt++) {
    try {
      server.listen(randomInt(41000, 49000), '127.0.0.1');
      await once(server, 'listening');
      break;
    } catch (error) {
      if (error.code !== 'EADDRINUSE' || attempt >= 20) throw error;
    }
  }
  return {server, origin:'http://127.0.0.1:' + server.address().port};
}
export const mobile = width => ({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {origin} = await serve();
  console.log(origin);
}
