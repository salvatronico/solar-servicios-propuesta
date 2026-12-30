import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function setSecurityHeaders(res, isPreviewRequest) {
  const frameAncestors = isPreviewRequest
    ? "frame-ancestors 'self' http://localhost:* http://127.0.0.1:*"
    : "frame-ancestors 'self'";
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' https:",
      "frame-src https://maps.google.com https://www.google.com",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      frameAncestors,
    ].join("; ")
  );
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=()"
  );
  if (!isPreviewRequest) {
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  }
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || "/";
  if (rawUrl.length > 2048) {
    setSecurityHeaders(res, false);
    res.writeHead(414, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("URI Too Long");
    return;
  }
  const [rawPath, rawQuery = ""] = rawUrl.split("?");
  const queryParams = new URLSearchParams(rawQuery);
  const isPreview =
    queryParams.get("preview") === "1" || queryParams.get("preview") === "true";

  setSecurityHeaders(res, isPreview);

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, {
      "Content-Type": "text/plain; charset=utf-8",
      Allow: "GET, HEAD",
    });
    res.end("Method Not Allowed");
    return;
  }

  if (
    rawPath.includes("\\") ||
    /%2e|%2f|%5c/i.test(rawPath) ||
    /[\u0000-\u001F\u007F]/.test(rawPath)
  ) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  if (decodedPath.includes("\0")) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  const normalized = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const segments = normalized.split(/[\\/]+/);

  // Bloquear archivos y directorios ocultos (.git, .env, etc.) y segmentos '..'
  if (segments.some((seg) => seg === ".." || seg.startsWith("."))) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  const filePath = path.resolve(__dirname, normalized);
  const rel = path.relative(__dirname, filePath);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const isContentJson = rel.replace(/\\/g, "/") === "data/content.json";
    const headers = {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": stats.size,
    };
    if (isContentJson) {
      headers["Cache-Control"] = "no-store";
    } else if (ext === ".html" || ext === ".js" || ext === ".css") {
      headers["Cache-Control"] = "no-cache";
    }
    res.writeHead(200, headers);

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Solar Servicios local server running at http://127.0.0.1:${PORT}`);
});
