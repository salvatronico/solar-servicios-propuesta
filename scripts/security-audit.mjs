#!/usr/bin/env node
/**
 * Auditoría de seguridad estática local para webs estáticas del grupo
 * (Solar, Punilla, CAP, Boulevard). Sin dependencias externas.
 *
 * Uso: node scripts/security-audit.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const checks = [];

function record(name, ok, detail = "") {
  checks.push({ name, ok, detail });
  if (!ok) {
    errors.push(`${name}${detail ? `: ${detail}` : ""}`);
  }
}

function read(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

function walkFiles(dir, ignoreDirs = new Set([".git", "node_modules"])) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, ignoreDirs));
    } else {
      out.push(path.relative(ROOT, full));
    }
  }
  return out;
}

// 1. Validación estricta de data/content.json contra data/content.schema.json
function validateContentSchema() {
  if (!exists("data/content.json") || !exists("data/content.schema.json")) {
    record("Schema JSON", false, "Faltan data/content.json o data/content.schema.json");
    return;
  }
  const schema = JSON.parse(read("data/content.schema.json"));
  const content = JSON.parse(read("data/content.json"));
  const sErrs = [];

  function resolveRef(ref) {
    return ref
      .replace(/^#\//, "")
      .split("/")
      .reduce((acc, k) => acc[k], schema);
  }

  function validate(val, s, loc) {
    if (!s) return;
    if (s.$ref) return validate(val, resolveRef(s.$ref), loc);
    if (s.oneOf) {
      let matched = false;
      for (const sub of s.oneOf) {
        const before = sErrs.length;
        validate(val, sub, loc);
        const added = sErrs.splice(before);
        if (added.length === 0) {
          matched = true;
          break;
        }
      }
      if (!matched) sErrs.push(`${loc}: no coincide con oneOf`);
      return;
    }
    if (s.const !== undefined) {
      if (val !== s.const) sErrs.push(`${loc}: esperaba ${JSON.stringify(s.const)}`);
      return;
    }
    if (s.enum && !s.enum.includes(val)) {
      sErrs.push(`${loc}: valor fuera de enum (${JSON.stringify(val)})`);
      return;
    }
    if (s.type) {
      const t = Array.isArray(val)
        ? "array"
        : val === null
          ? "null"
          : Number.isInteger(val)
            ? "integer"
            : typeof val;
      const ok = s.type === t || (s.type === "number" && (t === "integer" || t === "number"));
      if (!ok) {
        sErrs.push(`${loc}: tipo esperado ${s.type}, recibido ${t}`);
        return;
      }
    }
    if (typeof val === "string") {
      if (s.minLength !== undefined && val.length < s.minLength) {
        sErrs.push(`${loc}: longitud < ${s.minLength}`);
      }
      if (s.pattern && !new RegExp(s.pattern).test(val)) {
        sErrs.push(`${loc}: no cumple patrón ${s.pattern}`);
      }
    }
    if (typeof val === "number" && s.minimum !== undefined && val < s.minimum) {
      sErrs.push(`${loc}: < mínimo ${s.minimum}`);
    }
    if (Array.isArray(val)) {
      if (s.minItems !== undefined && val.length < s.minItems) {
        sErrs.push(`${loc}: menos de ${s.minItems} ítems`);
      }
      if (s.items) val.forEach((it, i) => validate(it, s.items, `${loc}[${i}]`));
    }
    if (val && typeof val === "object" && !Array.isArray(val)) {
      for (const req of s.required || []) {
        if (!(req in val)) sErrs.push(`${loc}: falta clave obligatoria "${req}"`);
      }
      if (s.additionalProperties === false && s.properties) {
        for (const k of Object.keys(val)) {
          if (!(k in s.properties)) sErrs.push(`${loc}: clave extra no permitida "${k}"`);
        }
      }
      if (s.properties) {
        for (const [k, ps] of Object.entries(s.properties)) {
          if (k in val) validate(val[k], ps, `${loc}.${k}`);
        }
      }
    }
  }

  validate(content, schema, "$");
  record("Schema JSON (content.json)", sErrs.length === 0, sErrs.slice(0, 5).join("; "));
}

// 2. CSP + Referrer-Policy + inline handlers/scripts + links + iframes + form bounds
const htmlFiles = ["index.html", "clasica.html"].filter(exists);
for (const file of htmlFiles) {
  const html = read(file);
  const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
  const csp = cspMatch ? cspMatch[1] : "";
  const cspOk =
    Boolean(csp) &&
    /script-src\s+'self'/.test(csp) &&
    !/script-src[^;]*'unsafe-inline'/i.test(csp) &&
    !/script-src[^;]*'unsafe-eval'/i.test(csp) &&
    !/frame-ancestors/i.test(csp);
  record(`CSP estricta en ${file}`, cspOk, cspOk ? "" : "CSP faltante o insegura en <meta>");

  const cspDirectivesOk =
    /object-src\s+'none'/i.test(csp) &&
    /base-uri\s+'self'/i.test(csp) &&
    /form-action\s+'self'/i.test(csp) &&
    !/img-src[^;]*\bdata:/i.test(csp);
  record(
    `Directivas CSP endurecidas en ${file}`,
    cspDirectivesOk,
    cspDirectivesOk ? "" : "Falta object-src/base-uri/form-action o img-src permite data:"
  );

  const refOk = /<meta\s+name="referrer"\s+content="strict-origin-when-cross-origin"/i.test(html);
  record(`Referrer-Policy en ${file}`, refOk, refOk ? "" : "Falta meta referrer");

  const inlineHandlers = html.match(/\son[a-z]+\s*=/gi) || [];
  const inlineStyles = html.match(/\sstyle="/gi) || [];
  const inlineScripts = html.match(/<script(?![^>]*type="application\/ld\+json")(?![^>]*src=)[^>]*>/gi) || [];
  record(
    `Sin JS/estilos/handlers inline en ${file}`,
    inlineHandlers.length === 0 && inlineStyles.length === 0 && inlineScripts.length === 0,
    `handlers=${inlineHandlers.length}, styles=${inlineStyles.length}, scripts=${inlineScripts.length}`
  );

  const blanks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map((m) => m[0]);
  const badBlanks = blanks.filter((tag) => !/rel="[^"]*noopener[^"]*noreferrer[^"]*"/i.test(tag));
  record(
    `Enlaces target="_blank" seguros en ${file}`,
    badBlanks.length === 0,
    badBlanks.length ? `${badBlanks.length} sin rel="noopener noreferrer"` : `${blanks.length} OK`
  );

  const iframes = [...html.matchAll(/<iframe\b[^>]*>/gi)].map((m) => m[0]);
  const badIframes = iframes.filter(
    (tag) => !/\bsandbox=/i.test(tag) || !/\breferrerpolicy=/i.test(tag)
  );
  record(
    `Iframes con sandbox y referrerpolicy en ${file}`,
    badIframes.length === 0,
    badIframes.length ? `${badIframes.length} sin sandbox o referrerpolicy` : `${iframes.length} OK`
  );

  const hasFormBounds =
    /id="cb-nombre"[^>]*minlength="2"[^>]*maxlength="80"/i.test(html) &&
    /id="cb-telefono"[^>]*minlength="6"[^>]*maxlength="22"/i.test(html) &&
    /id="cb-website"/i.test(html);
  record(
    `Límites y honeypot en formulario de ${file}`,
    hasFormBounds,
    hasFormBounds ? "" : "Falta minlength/maxlength o honeypot #cb-website"
  );
}

// 3. Sinks peligrosos en JS/HTML activos (ignorando comentarios)
const codeFiles = ["app.js", "clasica.js", "server.mjs", ...htmlFiles].filter(exists);
const sinkRe = /\b(?:innerHTML|outerHTML|document\.write|eval\s*\(|new\s+Function\s*\()/g;
const sinkHits = [];
for (const file of codeFiles) {
  const withoutComments = read(file)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const m = withoutComments.match(sinkRe);
  if (m) sinkHits.push(`${file}: ${[...new Set(m)].join(", ")}`);
}
record("Sin sinks XSS peligrosos", sinkHits.length === 0, sinkHits.join("; "));

// 4. Sin URLs http:// inseguras en HTML / JSON
const httpHits = [];
for (const file of [...htmlFiles, "data/content.json"]) {
  if (!exists(file)) continue;
  const txt = read(file);
  const matches = [...txt.matchAll(/http:\/\/[^\s"'<>]+/gi)].map((m) => m[0]);
  for (const url of matches) {
    if (/^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i.test(url)) continue;
    httpHits.push(`${file}: ${url}`);
  }
}
record("Sin enlaces http:// inseguros", httpHits.length === 0, httpHits.slice(0, 5).join("; "));

// 5. Blindaje postMessage en app.js
if (exists("app.js")) {
  const appJs = read("app.js");
  const allowsNull = /origin\s*===\s*["']null["']\s*\)\s*return\s+true/i.test(appJs);
  const allowsAnyHttps = /origin\.startsWith\(\s*["']https:\/\/["']\s*\)\s*\)\s*return\s+true/i.test(appJs);
  const hasWildcardPost = /postMessage\([^)]*["']\*["']\s*\)/.test(appJs);
  record(
    "postMessage endurecido en app.js",
    !allowsNull && !allowsAnyHttps && !hasWildcardPost,
    `allowsNull=${allowsNull}, allowsAnyHttps=${allowsAnyHttps}, wildcard=${hasWildcardPost}`
  );

  const hasParentCheck = /event\.source\s*!==\s*window\.parent/.test(appJs);
  const hasOwnProp = /Object\.prototype\.hasOwnProperty\.call/.test(appJs);
  const hasSafeId = /SAFE_ID_RE/.test(appJs);
  const hasEmailRe = /EMAIL_SAFE_RE/.test(appJs);
  const hasNonGlobalCtrl = /const\s+HAS_CTRL_CHARS_RE\s*=\s*\/\[[^\]]+\]\/;/.test(appJs);
  record(
    "Controles cliente endurecidos en app.js",
    hasParentCheck && hasOwnProp && hasSafeId && hasEmailRe && hasNonGlobalCtrl,
    `parent=${hasParentCheck}, hasOwn=${hasOwnProp}, safeId=${hasSafeId}, email=${hasEmailRe}, ctrl=${hasNonGlobalCtrl}`
  );
}

// 6. Sin secretos/tokens filtrados en el repo
const allFiles = walkFiles(ROOT).filter((rel) =>
  /\.(html|css|js|mjs|cjs|json|md|txt|xml|yml|yaml)$/i.test(rel)
);
const secretPatterns = [
  { name: "GitHub classic token", re: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { name: "GitHub fine-grained token", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "Google API key", re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "OpenAI/Sk secret", re: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: "Private key block", re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
];
const secretHits = [];
for (const rel of allFiles) {
  if (rel === path.join("scripts", "security-audit.mjs")) continue;
  const txt = read(rel);
  for (const pat of secretPatterns) {
    if (pat.re.test(txt)) secretHits.push(`${rel}: ${pat.name}`);
  }
}
record("Sin secretos o tokens filtrados", secretHits.length === 0, secretHits.join("; "));

// 7. Sin referencias rotas a archivos eliminados
const deletedRefs = [];
for (const rel of allFiles) {
  if (rel === path.join("scripts", "security-audit.mjs")) continue;
  const txt = read(rel);
  if (/presentacion\.html|propuesta-ux-ui\.html/i.test(txt)) {
    deletedRefs.push(rel);
  }
}
record(
  "Sin referencias a presentacion/propuesta eliminadas",
  deletedRefs.length === 0,
  deletedRefs.join(", ")
);

// 8. Endurecimiento de server.mjs
if (exists("server.mjs")) {
  const srv = read("server.mjs");
  const srvOk =
    /path\.relative/.test(srv) &&
    /startsWith\("\."\)/.test(srv) &&
    /405/.test(srv) &&
    /X-Content-Type-Options/.test(srv) &&
    /127\.0\.0\.1/.test(srv) &&
    /414/.test(srv) &&
    /Cross-Origin-Resource-Policy/.test(srv) &&
    /%2e/.test(srv) &&
    /includes\("\\\\"\)/.test(srv);
  record("Hardening de server.mjs", srvOk, srvOk ? "" : "Faltan controles CWE-22/dotfiles/405/414/CORP/%2e/headers");
}

// 9. Sin archivos huérfanos en assets/
if (exists("assets")) {
  const activeRefs = ["index.html", "clasica.html", "styles.css", "clasica.css", "app.js", "clasica.js", "data/content.json"]
    .filter(exists)
    .map((f) => read(f))
    .join("\n");
  const assetFiles = walkFiles(path.join(ROOT, "assets"));
  const orphans = assetFiles.filter((rel) => {
    const posix = rel.replace(/\\/g, "/");
    return !activeRefs.includes(posix);
  });
  record(
    "Sin archivos huérfanos en assets/",
    orphans.length === 0,
    orphans.length ? orphans.join(", ") : `${assetFiles.length} en uso`
  );
}

validateContentSchema();

console.log("=== AUDITORÍA DE SEGURIDAD — SOLAR ===");
for (const c of checks) {
  const tag = c.ok ? "PASS" : "FAIL";
  console.log(`[${tag}] ${c.name}${c.detail ? ` — ${c.detail}` : ""}`);
}
console.log(`\nTotal: ${checks.length} controles · ${errors.length} fallos`);
if (errors.length > 0) {
  process.exit(1);
}
