// Local before/after comparison. Nothing here is part of the website.
//   node scripts/compare-local.mjs [folder with the "before" build, default .tmp/before]
// http://localhost:5300  both versions side by side
// http://localhost:5301  before: the build that is live today
// http://localhost:5302  after:  dist/public of this branch
// Forms answer "ok" but send and store nothing, and analytics is blocked.
import http from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BEFORE = path.resolve(process.argv[2] ?? path.join(ROOT, ".tmp", "before"));
const AFTER = path.join(ROOT, "dist", "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".mp4": "video/mp4", ".woff2": "font/woff2" };
const CSP = "default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; frame-src https://www.youtube-nocookie.com; connect-src 'self' data: blob:; frame-ancestors http://localhost:5300";
// Tells the comparison page where this side is, and lets it scroll or open a page.
const BRIDGE = `<script>(function(){if(parent===window)return;var quiet=0,last="";
function where(){var h=document.documentElement;return Math.max(1,h.scrollHeight-innerHeight)}
addEventListener("scroll",function(){if(Date.now()<quiet)return;parent.postMessage({kind:"scroll",at:scrollY/where()},"http://localhost:5300")},{passive:true});
setInterval(function(){var p=location.pathname+location.hash;if(p!==last){last=p;parent.postMessage({kind:"path",path:p,open:document.querySelectorAll("[data-placeholder]").length},"http://localhost:5300")}},400);
addEventListener("message",function(e){if(e.origin!=="http://localhost:5300")return;if(e.data.kind==="scroll"){quiet=Date.now()+180;scrollTo({top:e.data.at*where(),behavior:"instant"})}});})()</script>`;

// Inside the comparison the address alone decides the language, not a choice remembered from an earlier page.
const LANGUAGE = `<script>if(parent!==window)try{localStorage.setItem("i18nextLng",(location.pathname.match(/^\\/(nl|tr|es|ar)(?=\\/|$)/)||[])[1]||"en")}catch(e){}</script>`;

function site(root, port) {
  http.createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (url.startsWith("/api/")) {
      req.resume();
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(req.method === "POST" ? '{"success":true,"message":"Local test: nothing was sent"}' : "{}");
    }
    let file = path.join(root, url);
    if (!file.startsWith(root)) return res.writeHead(403).end();
    let status = 200;
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!existsSync(file)) {
      if (path.extname(url)) return res.writeHead(404).end();
      file = path.join(root, "404.html");
      status = 404;
    }
    const type = TYPES[path.extname(file)] ?? "application/octet-stream";
    if (file.endsWith(".html")) {
      const html = readFileSync(file, "utf8").replaceAll("https://www.googletagmanager.com", "/blocked").replace("<head>", `<head>${LANGUAGE}`).replace("</body>", `${BRIDGE}</body>`);
      return res.writeHead(status, { "Content-Type": type, "Content-Security-Policy": CSP, "Cache-Control": "no-store" }).end(html);
    }
    const body = readFileSync(file);
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
    if (range) {
      const from = Number(range[1]), to = range[2] ? Number(range[2]) : body.length - 1;
      return res.writeHead(206, { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Range": `bytes ${from}-${to}/${body.length}` }).end(body.subarray(from, to + 1));
    }
    res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" }).end(body);
  }).listen(port, "127.0.0.1");
}

const PAGE = readFileSync(path.join(ROOT, "scripts", "compare-local.html"), "utf8");
site(BEFORE, 5301);
site(AFTER, 5302);
http.createServer((req, res) => res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }).end(PAGE))
  .listen(5300, "127.0.0.1", () => console.log("Before/after: http://localhost:5300"));
