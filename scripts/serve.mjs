// A small local server for out/, under the same path the live site uses.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const base = "/nucleardeployment/";
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".csv": "text/csv", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const port = Number(process.env.PORT ?? 5610);
createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://x").pathname);
  if (!path.startsWith(base)) return response.writeHead(302, { location: base }).end();
  let file = join(root, normalize(path.slice(base.length)));
  if (file.startsWith(root) && existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) return response.writeHead(301, { location: `${encodeURI(path)}/` }).end();
    file = join(file, "index.html");
  }
  const found = file.startsWith(root) && existsSync(file);
  if (!found) file = join(root, "404.html");
  response.writeHead(found ? 200 : 404, { "content-type": `${types[extname(file)] ?? "application/octet-stream"}; charset=utf-8` });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}${base}`));
