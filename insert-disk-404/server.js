const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "public");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { pathname = "/"; }

  if (pathname === "/") {
    const body = fs.readFileSync(path.join(root, "index.html"));
    res.writeHead(200, { "Content-Type": types[".html"], "Cache-Control": "no-store" });
    return res.end(body);
  }

  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  const target = path.join(root, safePath);
  if (target.startsWith(root) && fs.existsSync(target) && fs.statSync(target).isFile()) {
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    return fs.createReadStream(target).pipe(res);
  }

  const notFound = fs.readFileSync(path.join(root, "404.html"));
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(notFound);
}).listen(process.env.PORT || 3000, () => {
  console.log(`Insert Disk 404 running at http://localhost:${process.env.PORT || 3000}`);
});
