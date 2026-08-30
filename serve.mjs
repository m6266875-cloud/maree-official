// ─────────────────────────────────────────────────────────────
// Maree — static file server for the built SPA.
// Zero dependencies (Node built-ins only). This is NOT a backend:
// it has no API, no data and no database — it simply serves the
// files in /dist with SPA history fallback.
// ─────────────────────────────────────────────────────────────

import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const DIST = resolve(process.cwd(), "dist");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

const send = (res, status, body, headers = {}) => {
  res.writeHead(status, { "Cache-Control": "no-cache", ...headers });
  res.end(body);
};

const sendFile = (res, filePath, status = 200) => {
  const ext = extname(filePath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const immutable = filePath.includes(`${"assets"}/`);
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Length": statSync(filePath).size,
    "Cache-Control": immutable
      ? "public, max-age=31536000, immutable"
      : "public, max-age=0, must-revalidate",
  });
  createReadStream(filePath).pipe(res);
};

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    let pathname = decodeURIComponent(url.pathname);

    // Health endpoint (static JSON, no backend involved).
    if (pathname === "/api/health") {
      return send(
        res,
        200,
        JSON.stringify({ status: "ok", service: "Maree", mode: "frontend-only" }),
        { "Content-Type": "application/json; charset=utf-8" }
      );
    }

    // Prevent path traversal.
    const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let filePath = join(DIST, safe);
    if (!filePath.startsWith(DIST)) filePath = join(DIST, "index.html");

    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }

    if (existsSync(filePath) && statSync(filePath).isFile()) {
      return sendFile(res, filePath);
    }

    // SPA history fallback — every unknown route renders the app.
    const indexHtml = join(DIST, "index.html");
    if (existsSync(indexHtml)) return sendFile(res, indexHtml, 200);

    return send(res, 404, "Not found", { "Content-Type": "text/plain" });
  } catch {
    return send(res, 500, "Server error", { "Content-Type": "text/plain" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`✦ Maree static server → http://${HOST}:${PORT} (serving ./dist)`);
});
