import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, isAbsolute, join, relative, resolve } from "node:path";

const mode = process.argv[2] ?? "review";
if (!["review", "production"].includes(mode)) throw new Error("Expected review or production output.");
const port = Number(process.argv[3] ?? 4321);
const root = resolve(mode === "review" ? ".review" : "dist");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};
const notFound = await readFile(join(root, "404.html"));

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    let file = resolve(root, "." + pathname);
    const pathWithinRoot = relative(root, file);
    if (pathWithinRoot.startsWith("..") || isAbsolute(pathWithinRoot)) throw new Error("Invalid path.");

    const entry = await stat(file);
    if (entry.isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: encodeURI(pathname) + "/" }).end();
        return;
      }
      file = join(file, "index.html");
    }
    const data = await readFile(file);
    response.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream" });
    response.end(request.method === "HEAD" ? undefined : data);
  } catch {
    response.writeHead(404, { "Content-Type": mime[".html"] });
    response.end(request.method === "HEAD" ? undefined : notFound);
  }
}).listen(port, "127.0.0.1", () => console.log(`${mode} output at http://127.0.0.1:${port}/`));
