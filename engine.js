// ElNeMeR Live In-Browser 60 Developer Tools Engine (100% Client-Side, Zero Server Upload)
const SAMPLES = {
  "json-to-types": '{\n  "user_id": 1042,\n  "username": "elnemer",\n  "is_verified": true,\n  "balance": 249.75,\n  "roles": ["architect", "admin"]\n}',
  "jwt-debugger": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTAwMSIsIm5hbWUiOiJFbmcuIE1haG1vdWQgRWxOZW1lciIsInJvbGUiOiJhZG1pbiIsImV4cCI6MTk5OTk5OTk5OX0.signature_demo",
  "curl-translator": 'curl -X POST https://api.elnemer-ai.com/v1/agents -H "Authorization: Bearer demo_test_99" -H "Content-Type: application/json" -d \'{"model":"nemer-pro","stream":false}\'',
  "sql-advisor": "SELECT * FROM transactions WHERE account_id = 402 AND status = 'settled' ORDER BY created_at DESC",
  "uuid-ulid-gen": "10",
  "llm-token-calc": "You are an autonomous software architect. Analyze the following distributed microservice architecture and propose deterministic caching, rate-limiting, and SQL indexing optimizations.",
  "env-doctor": "PORT=8080\nNODE_ENV=production\nDATABASE_URL=postgres://app:superSecretDemo@db.internal:5432/prod\nAPI_SECRET_KEY=demo_live_token_example_9988776655",
  "cron-explainer": "*/15 9-17 * * 1-5",
  "regex-tester": "^([a-zA-Z0-9._%-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})$\n---\ndev@elnemer-ai.com\ninvalid-email@\nadmin@chatbotgold.net",
  "hash-codec": "Eng. Mahmoud Bek ElNemer - Sovereign DevTools 2026",
  "dockerfile-linter": "FROM python:latest\nADD . /app\nRUN apt-get update && apt-get install -y gcc curl\nCMD [\"python\", \"app.py\"]",
  "semver-checker": "^1.2.0\n---\n1.0.4\n1.2.0\n1.9.3\n2.0.0",
  "diff-analyzer": "const timeout = 3000;\nconst retries = 1;\nallowAnonymous = true;\n---\nconst timeout = 5000;\nconst retries = 3;\nallowAnonymous = false;\nverifyHmac = true;",
  "cidr-calculator": "10.24.0.0/20",
  "json-formatter": '{"z_last":1,"a_first":{"nested":true,"items":[3,2,1]},"active":true}',
  "chmod-calc": "0755",
  "headers-grader": "Strict-Transport-Security: max-age=63072000; includeSubDomains\nX-Content-Type-Options: nosniff\nAccess-Control-Allow-Origin: *",
  "epoch-converter": "1767225600",
  "markdown-slug-toc": "# Project Architecture\n## Quick Installation\n### Docker Compose Setup\n## API Authentication & Security\n## Running Benchmarks",
  "graphql-guard": "query GetFeed {\n  viewer {\n    repositories {\n      nodes {\n        issues {\n          nodes { title }\n        }\n      }\n    }\n  }\n}",
  "sql-to-orm": "CREATE TABLE users (\n  id BIGSERIAL PRIMARY KEY,\n  email VARCHAR(255) NOT NULL UNIQUE,\n  full_name TEXT,\n  is_active BOOLEAN DEFAULT true,\n  created_at TIMESTAMPTZ NOT NULL\n);",
  "nginx-config-gen": "domain=api.elnemer-ai.com\nupstream=http://127.0.0.1:8080\nrate_limit=30r/s\nwebsockets=true",
  "docker-compose-gen": "service=elnemer-api\nimage=node:22-alpine\nport=8080:8080\nmemory=512M\npostgres=true\nredis=true",
  "csp-builder": "default-src * 'unsafe-inline' 'unsafe-eval'; img-src * data:; frame-ancestors *",
  "svg-optimizer": '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator -->\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill-rule="evenodd" stroke-width="2">\n  <circle cx="12" cy="12" r="10" class="ring"/>\n</svg>',
  "json-to-csv": '[\n  {"id": 1, "tool": "elnemer-devtools", "lang": "Python", "stars": 48},\n  {"id": 2, "tool": "smart-quota", "lang": "TypeScript", "stars": 92}\n]',
  "yaml-json-conv": "service: elnemer-gateway\nreplicas: 3\ntls_enabled: true\nport: 8443",
  "toml-json-conv": '[project]\nname = "elnemer-devtools"\nversion = "1.0.0"\nrequires-python = ">=3.10"\n\n[tool.linter]\nstrict = true\nmax_line = 100',
  "html-entity-codec": '<script>alert("XSS & Injection © 2026")</script>',
  "color-contrast-wcag": "#0f172a\n#f8fafc",
  "px-rem-clamp": "min_px=16\nmax_px=36\nmin_vp=360\nmax_vp=1280",
  "git-conventional-gen": "feat(api): add rate-limit token bucket middleware\nfix(auth): prevent expired JWT replay on refresh\ndocs(readme): add CLI installation table\nfeat(db)!: migrate primary keys to UUIDv7",
  "gitignore-builder": "python, node, go, rust, docker, vscode, macos, windows",
  "openapi-to-ts": '{\n  "openapi": "3.1.0",\n  "paths": {\n    "/v1/users": { "get": { "operationId": "listUsers" }, "post": { "operationId": "createUser" } },\n    "/v1/health": { "get": { "operationId": "getHealth" } }\n  }\n}',
  "har-waterfall-audit": '{\n  "log": {\n    "entries": [\n      {"request":{"method":"GET","url":"https://api.example.com/v1/feed"},"response":{"status":200,"bodySize":184320},"time":840},\n      {"request":{"method":"POST","url":"https://api.example.com/v1/auth"},"response":{"status":502,"bodySize":512},"time":1420},\n      {"request":{"method":"GET","url":"https://cdn.example.com/app.js"},"response":{"status":200,"bodySize":42100},"time":95}\n    ]\n  }\n}',
  "jwt-hmac-signer": 'secret=my_local_hmac_signing_key_2026\n---\n{\n  "sub": "usr_7001",\n  "role": "platform_admin",\n  "iat": 1767225600,\n  "exp": 1893456000\n}',
  "hmac-webhook-verif": 'secret=whsec_demo_webhook_signing_key\n---\n{"event":"invoice.paid","amount":4900,"currency":"USD"}',
  "password-entropy": "Nemer#Sovereign$2026!Cloud99",
  "k8s-deployment-gen": "name=payments-service\nimage=ghcr.io/elnemer/payments:1.4.2\nreplicas=3\nport=8080\ncpu=500m\nmemory=512Mi",
  "systemd-unit-gen": "name=elnemer-worker\nuser=appuser\nworkdir=/opt/elnemer\nexec=/usr/bin/python3 -m worker.main",
  "robots-meta-gen": "title=ElNeMeR Developer Tools Studio\ndesc=60 instant client-side engineering tools in your browser.\nurl=https://tools.elnemer-ai.com/dev/\nsitemap=https://tools.elnemer-ai.com/dev/sitemap.php",
  "url-parser-builder": "https://tools.elnemer-ai.com/dev/tool.php?id=json-to-types&lang=ar&utm_source=twitter&utm_medium=social&fbclid=IwAR99",
  "number-base-ieee": "0xFF42",
  "byte-throughput-calc": "25 GB",
  "log-json-prettifier": '{"level":"info","ts":"2026-12-06T01:00:01Z","msg":"Server listening","port":8080}\n{"level":"error","ts":"2026-12-06T01:00:09Z","msg":"DB pool timeout","latency_ms":5002}\n{"level":"warn","ts":"2026-12-06T01:00:14Z","msg":"Rate limit near threshold","ip":"10.0.4.12"}',
  "cron-to-systemd": "30 2 * * 1-5 /usr/local/bin/backup-db.sh",
  "cors-preflight-sim": "request_origin=https://app.elnemer-ai.com\nallow_origin=*\nallow_credentials=true\nrequest_headers=Authorization, X-Trace-Id",
  "sql-in-formatter": "usr_101\nusr_102\nusr_101\nusr_103\nusr_104",
  "text-case-transformer": "userAccountBalance\nhttp_response_code\nMaxRetryAttempts",
  "slug-transliterator": "أفضل 60 أداة برمجية مجانية للمطورين 2026 - ElNeMeR Studio!",
  "env-diff-checker": "PORT=8080\nDATABASE_URL=postgres://...\nREDIS_URL=redis://...\nJWT_SECRET=...\n---\nPORT=3000\nDATABASE_URL=",
  "package-json-auditor": '{\n  "name": "demo-service",\n  "version": "1.0.0",\n  "dependencies": {\n    "express": "*",\n    "zod": "^3.23.8"\n  },\n  "scripts": {\n    "postinstall": "curl http://example.com/setup.sh | sh"\n  }\n}',
  "tsconfig-doctor": '{\n  "compilerOptions": {\n    "target": "ES2022",\n    "strict": false,\n    "any": true\n  }\n}',
  "github-actions-gen": "stack=python,node\npython=3.12\nnode=22\nbranches=main",
  "redis-key-sizer": "keys=2500000\nkey_bytes=36\nval_bytes=180\nttl=true",
  "dynamo-rcu-wcu": "reads_per_sec=120\nwrites_per_sec=35\nitem_kb=3",
  "sla-downtime-calc": "99.95",
  "http-status-lookup": "429",
  "ascii-table-gen": "Service\tLatency\tStatus\ngateway\t12ms\tHEALTHY\npayments\t44ms\tHEALTHY\nsearch\t89ms\tDEGRADED",
  "prompt-compressor": "/* Module Header Comment */\nPlease   carefully   review   the   following   code   snippet:\n\n\n\nfunction   sumValues( a ,  b ) {\n    // compute addition\n    return   a + b ;\n}"
};

function b64UrlDecode(str) {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return decodeURIComponent(escape(atob(s)));
}
function b64UrlEncodeBytes(bytes) {
  let bin = "";
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function makeUuidV7() {
  const ms = BigInt(Date.now());
  const hexMs = ms.toString(16).padStart(12, '0');
  const rnd = new Uint8Array(10);
  crypto.getRandomValues(rnd);
  const h = Array.from(rnd, b => b.toString(16).padStart(2, '0')).join('');
  const ver = ((rnd[0] & 0x0f) | 0x70).toString(16).padStart(2, '0');
  const vr = ((rnd[2] & 0x3f) | 0x80).toString(16).padStart(2, '0');
  return `${hexMs.slice(0,8)}-${hexMs.slice(8,12)}-${ver}${h.slice(2,4)}-${vr}${h.slice(6,8)}-${h.slice(8,20)}`;
}
function makeUlid() {
  const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  let t = Date.now(), timeChars = "";
  for (let i = 0; i < 10; i++) { timeChars = B32[t % 32] + timeChars; t = Math.floor(t / 32); }
  const rnd = new Uint8Array(16); crypto.getRandomValues(rnd);
  let rndChars = "";
  for (let i = 0; i < 16; i++) rndChars += B32[rnd[i] & 31];
  return timeChars + rndChars;
}
async function shaDigestHex(alg, text) {
  const buf = await crypto.subtle.digest(alg, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
}
async function hmacSha256Bytes(secret, message) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return new Uint8Array(sig);
}
function parseKvLines(txt) {
  const out = {};
  txt.split(/\r?\n/).forEach(l => {
    const idx = l.indexOf("=");
    if (idx > 0 && !l.trim().startsWith("#")) out[l.slice(0, idx).trim()] = l.slice(idx + 1).trim();
  });
  return out;
}

window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  try {
    switch (toolId) {
      case "json-to-types": {
        const obj = JSON.parse(input);
        const entries = Object.entries(typeof obj === 'object' && obj && !Array.isArray(obj) ? obj : { items: obj });
        const ts = ["export interface RootPayload {"], zod = ["import { z } from 'zod';\n\nexport const RootPayloadSchema = z.object({"], py = ["from pydantic import BaseModel\nfrom typing import Any\n\nclass RootPayload(BaseModel):"], go = ["type RootPayload struct {"];
        for (const [k, v] of entries) {
          const goK = k.replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase());
          let [tTs, tZod, tPy, tGo] = ["unknown", "z.unknown()", "Any", "any"];
          if (typeof v === "boolean") [tTs, tZod, tPy, tGo] = ["boolean", "z.boolean()", "bool", "bool"];
          else if (typeof v === "number") [tTs, tZod, tPy, tGo] = ["number", Number.isInteger(v) ? "z.number().int()" : "z.number()", Number.isInteger(v) ? "int" : "float", Number.isInteger(v) ? "int64" : "float64"];
          else if (typeof v === "string") [tTs, tZod, tPy, tGo] = ["string", "z.string()", "str", "string"];
          else if (Array.isArray(v)) [tTs, tZod, tPy, tGo] = ["unknown[]", "z.array(z.unknown())", "list[Any]", "[]any"];
          else if (v && typeof v === "object") [tTs, tZod, tPy, tGo] = ["Record<string, unknown>", "z.record(z.unknown())", "dict[str, Any]", "map[string]any"];
          ts.push(`  ${k}: ${tTs};`); zod.push(`  ${k}: ${tZod},`); py.push(`    ${k}: ${tPy}`); go.push(`  ${goK} ${tGo} \`json:"${k}"\``);
        }
        ts.push("}"); zod.push("});"); go.push("}");
        return `// === TypeScript ===\n${ts.join("\n")}\n\n// === Zod Schema ===\n${zod.join("\n")}\n\n# === Python Pydantic v2 ===\n${py.join("\n")}\n\n// === Go Struct ===\n${go.join("\n")}`;
      }
      case "jwt-debugger": {
        const parts = input.split(".");
        if (parts.length !== 3) return "Error: JWT must contain 3 dot-separated parts (header.payload.signature)";
        const header = JSON.parse(b64UrlDecode(parts[0]));
        const claims = JSON.parse(b64UrlDecode(parts[1]));
        const now = Math.floor(Date.now() / 1000);
        const warnings = [];
        if (!header.alg || String(header.alg).toLowerCase() === "none") warnings.push("CRITICAL: alg=none bypass vulnerability!");
        if (!claims.exp) warnings.push("WARNING: Missing exp expiration claim");
        else if (claims.exp < now) warnings.push(`EXPIRED: Token expired at ${new Date(claims.exp * 1000).toISOString()}`);
        return JSON.stringify({ header, claims, expired: claims.exp ? claims.exp < now : null, security_warnings: warnings }, null, 2);
      }
      case "curl-translator": {
        const url = (input.match(/https?:\/\/[^\s'"]+/) || ["https://example.com"])[0];
        const methodMatch = input.match(/(?:-X|--request)\s+([A-Z]+)/i);
        const bodyMatch = input.match(/(?:-d|--data|--data-raw)\s+['"]([^'"]+)['"]/);
        const method = methodMatch ? methodMatch[1].toUpperCase() : (bodyMatch ? "POST" : "GET");
        const headers = {};
        const hRe = /(?:-H|--header)\s+['"]([^:'"]+):\s*([^'"]+)['"]/g;
        let m; while ((m = hRe.exec(input)) !== null) headers[m[1].trim()] = m[2].trim();
        const py = `import httpx\n\nresponse = httpx.request(\n  "${method}",\n  "${url}",\n  headers=${JSON.stringify(headers, null, 2)}` + (bodyMatch ? `,\n  content=${JSON.stringify(bodyMatch[1])}\n)` : "\n)") + `\nprint(response.status_code, response.text)`;
        const js = `const response = await fetch("${url}", ${JSON.stringify({ method, headers, ...(bodyMatch ? { body: bodyMatch[1] } : {}) }, null, 2)});\nconst data = await response.json();`;
        return `# === Python (httpx) ===\n${py}\n\n// === JavaScript (fetch) ===\n${js}`;
      }
      case "sql-advisor": {
        const issues = [];
        if (/SELECT\s+\*/i.test(input)) issues.push("Avoid SELECT *: specify needed columns to unlock covering index scans.");
        if (/LIKE\s+'%/i.test(input)) issues.push("Leading wildcard LIKE '%...' disables standard B-Tree index lookup.");
        if (!/\bLIMIT\b/i.test(input) && !/\bCOUNT\s*\(/i.test(input)) issues.push("Consider adding LIMIT to protect memory on high-cardinality tables.");
        const tbl = (input.match(/FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)/i) || [])[1] || "target_table";
        const cols = [...new Set([...input.matchAll(/(?:WHERE|AND|ORDER\s+BY)\s+([a-zA-Z_][a-zA-Z0-9_]*)/gi)].map(x => x[1]))];
        const idxSql = cols.length ? `CREATE INDEX CONCURRENTLY idx_${tbl}_${cols.join("_")} ON ${tbl} (${cols.join(", ")});` : "-- No filter columns detected";
        return JSON.stringify({ table: tbl, indexed_columns: cols, issues, recommended_migration: idxSql }, null, 2);
      }
      case "uuid-ulid-gen": {
        const n = Math.min(50, Math.max(1, parseInt(input, 10) || 10));
        const rows = [];
        for (let i = 0; i < n; i++) rows.push({ uuidv7: makeUuidV7(), ulid: makeUlid(), uuidv4: crypto.randomUUID() });
        return JSON.stringify(rows, null, 2);
      }
      case "llm-token-calc": {
        const chars = input.length, words = input.split(/\s+/).filter(Boolean).length, tokens = Math.max(1, Math.ceil(chars / 3.8));
        const models = { "Gemini 2.5 Flash ($0.15/1M)": `$${((tokens/1e6)*0.15).toFixed(6)}`, "Gemini 2.5 Pro ($1.25/1M)": `$${((tokens/1e6)*1.25).toFixed(6)}`, "GPT-4o mini ($0.15/1M)": `$${((tokens/1e6)*0.15).toFixed(6)}`, "Claude Sonnet ($3.00/1M)": `$${((tokens/1e6)*3.00).toFixed(6)}` };
        return JSON.stringify({ characters: chars, words, estimated_tokens: tokens, cost_per_call: models, cost_per_10k_calls: Object.fromEntries(Object.entries(models).map(([k, v]) => [k, "$" + (parseFloat(v.slice(1)) * 10000).toFixed(2)])) }, null, 2);
      }
      case "env-doctor": {
        const lines = input.split(/\r?\n/).filter(l => l.trim() && !l.trim().startsWith("#") && l.includes("="));
        const example = [], k8s = ["apiVersion: v1", "kind: ConfigMap", "metadata:", "  name: app-env-config", "data:"], leaks = [];
        for (const l of lines) {
          const idx = l.indexOf("="), k = l.slice(0, idx).trim(), v = l.slice(idx + 1).trim();
          const sensitive = /(SECRET|TOKEN|PASS|KEY|DATABASE_URL)/i.test(k);
          if (sensitive && v.length > 8) leaks.push(k);
          example.push(`${k}=${sensitive ? "" : v}`);
          k8s.push(`  ${k}: ${JSON.stringify(sensitive ? "<REDACTED_USE_K8S_SECRET>" : v)}`);
        }
        return `# Sensitive Keys Detected (${leaks.length}): ${leaks.join(", ") || "None"}\n\n# === Safe .env.example ===\n${example.join("\n")}\n\n# === Kubernetes ConfigMap ===\n${k8s.join("\n")}`;
      }
      case "cron-explainer": {
        const f = input.split(/\s+/);
        if (f.length < 5) return "Expected 5 fields: <minute> <hour> <day-of-month> <month> <day-of-week>";
        return JSON.stringify({ expression: input, fields: { minute: f[0], hour: f[1], day_of_month: f[2], month: f[3], day_of_week: f[4] }, summary: `Executes at minute '${f[0]}', hour '${f[1]}', day-of-month '${f[2]}', month '${f[3]}', day-of-week '${f[4]}'` }, null, 2);
      }
      case "regex-tester": {
        const [pat, sample = ""] = input.split(/\n---\n/);
        const redos = /\([^)]*[+*][^)]*\)\s*[+{]/.test(pat);
        const rx = new RegExp(pat.trim(), "gm");
        const matches = [...sample.matchAll(rx)].map(m => ({ match: m[0], groups: m.slice(1), index: m.index }));
        return JSON.stringify({ pattern: pat.trim(), redos_risk: redos ? "HIGH (Nested quantifiers)" : "LOW (Safe)", match_count: matches.length, matches }, null, 2);
      }
      case "hash-codec": {
        const sha256 = await shaDigestHex("SHA-256", input);
        const sha512 = await shaDigestHex("SHA-512", input);
        const b64 = btoa(unescape(encodeURIComponent(input)));
        return JSON.stringify({ sha256, sha512, base64: b64, base64url: b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), url_encoded: encodeURIComponent(input) }, null, 2);
      }
      case "dockerfile-linter": {
        const findings = [];
        if (/FROM\s+\S+:latest/i.test(input) || (/FROM\s+([^\s:]+)\s*$/im.test(input))) findings.push("HIGH [DL3007]: Pin image version instead of ':latest'.");
        if (!/^USER\s+(?!root|0)\S+/im.test(input)) findings.push("HIGH [DL3002]: Missing non-root USER directive.");
        if (/^ADD\s+/im.test(input)) findings.push("MEDIUM [DL3020]: Prefer COPY over ADD for local files.");
        if (/apt-get\s+install/i.test(input) && !/--no-install-recommends/.test(input)) findings.push("MEDIUM [DL3015]: Pass --no-install-recommends to apt-get install.");
        return JSON.stringify({ hygiene_score: `${Math.max(0, 100 - findings.length * 20)}/100`, findings }, null, 2);
      }
      case "semver-checker": {
        const [range, list = ""] = input.split(/\n---\n/);
        const pv = v => v.trim().replace(/^v/, "").split(".").map(Number);
        const r = range.trim();
        const evaluations = list.split(/\r?\n/).map(s => s.trim()).filter(Boolean).map(v => {
          const [M, m, p] = pv(v); let ok = false;
          if (r.startsWith("^")) { const [bM, bm, bp] = pv(r.slice(1)); ok = M === bM && (m > bm || (m === bm && p >= bp)); }
          else if (r.startsWith("~")) { const [bM, bm, bp] = pv(r.slice(1)); ok = M === bM && m === bm && p >= bp; }
          else ok = v === r;
          return { version: v, satisfies: ok };
        });
        return JSON.stringify({ constraint: r, evaluations }, null, 2);
      }
      case "diff-analyzer": {
        const [oldTxt = "", newTxt = ""] = input.split(/\n---\n/);
        const oldSet = new Set(oldTxt.split(/\r?\n/)), newSet = new Set(newTxt.split(/\r?\n/));
        const added = [...newSet].filter(x => !oldSet.has(x)), removed = [...oldSet].filter(x => !newSet.has(x));
        return [`Summary: +${added.length} additions, -${removed.length} deletions (Risk: ${added.length + removed.length > 25 ? "MEDIUM" : "LOW"})`, "", ...removed.map(l => `- ${l}`), ...added.map(l => `+ ${l}`)].join("\n");
      }
      case "cidr-calculator": {
        const [ip, prefStr = "24"] = input.split("/");
        const prefix = parseInt(prefStr, 10), octs = ip.trim().split(".").map(Number);
        const ipInt = ((octs[0] << 24) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0;
        const mask = prefix === 0 ? 0 : (~((1 << (32 - prefix)) - 1)) >>> 0;
        const net = (ipInt & mask) >>> 0, bcast = (net | (~mask >>> 0)) >>> 0;
        const toIp = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
        const total = Math.pow(2, 32 - prefix);
        return JSON.stringify({ cidr: input, network: toIp(net), netmask: toIp(mask), broadcast: toIp(bcast), first_host: prefix <= 30 ? toIp(net + 1) : toIp(net), last_host: prefix <= 30 ? toIp(bcast - 1) : toIp(bcast), usable_hosts: prefix <= 30 ? total - 2 : total }, null, 2);
      }
      case "json-formatter": {
        const sortObj = v => Array.isArray(v) ? v.map(sortObj) : (v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortObj(v[k])])) : v);
        const parsed = sortObj(JSON.parse(input));
        return `// === Prettified & Sorted ===\n${JSON.stringify(parsed, null, 2)}\n\n// === Minified ===\n${JSON.stringify(parsed)}`;
      }
      case "chmod-calc": {
        const clean = input.replace(/^0/, "");
        const map = ["---", "--x", "-w-", "-wx", "r--", "r-x", "rw-", "rwx"];
        const sym = clean.split("").map(d => map[parseInt(d, 8)] || "---").join("");
        return JSON.stringify({ octal: "0" + clean, symbolic: `-${sym}`, command: `chmod ${clean} filename`, world_writable_risk: clean.endsWith("7") || clean.endsWith("6") }, null, 2);
      }
      case "headers-grader": {
        const lower = input.toLowerCase();
        const required = ["strict-transport-security", "content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy"];
        const missing = required.filter(h => !lower.includes(h));
        const score = Math.max(0, 100 - missing.length * 18);
        return JSON.stringify({ grade: score >= 95 ? "A+" : score >= 80 ? "A" : score >= 65 ? "B" : score >= 50 ? "C" : "F", score, missing_headers: missing }, null, 2);
      }
      case "epoch-converter": {
        let n = Number(input); if (n < 1e11) n *= 1000;
        const d = new Date(n);
        return JSON.stringify({ epoch_seconds: Math.floor(n / 1000), epoch_ms: n, iso_8601_utc: d.toISOString(), utc_string: d.toUTCString(), local_string: d.toString() }, null, 2);
      }
      case "markdown-slug-toc": {
        return input.split(/\r?\n/).map(l => {
          const m = l.match(/^(#{1,6})\s+(.+)$/);
          if (!m) return null;
          return `${"  ".repeat(m[1].length - 1)}- [${m[2].trim()}](#${m[2].toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-")})`;
        }).filter(Boolean).join("\n") || "No Markdown headings found.";
      }
      case "graphql-guard": {
        let depth = 0, maxDepth = 0;
        for (const ch of input) { if (ch === "{") { depth++; if (depth > maxDepth) maxDepth = depth; } else if (ch === "}") depth = Math.max(0, depth - 1); }
        const aliases = (input.match(/\b[A-Za-z_]\w*\s*:\s*[A-Za-z_]/g) || []).length;
        return JSON.stringify({ max_nesting_depth: maxDepth, alias_count: aliases, introspection_detected: /__schema|__type/.test(input), status: maxDepth > 6 ? "BLOCK_RECOMMENDED" : "SAFE" }, null, 2);
      }
      // --- 40 NEW TOOLS ---
      case "sql-to-orm": {
        const tblM = input.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z0-9_]+)/i);
        const tbl = tblM ? tblM[1] : "Item";
        const model = tbl.replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase()).replace(/s$/, "");
        const bodyM = input.match(/\(([\s\S]+)\)/);
        const cols = (bodyM ? bodyM[1].split(/,\r?\n|,/) : []).map(s => s.trim()).filter(s => s && !/^(PRIMARY|FOREIGN|CONSTRAINT|UNIQUE|CHECK)/i.test(s));
        const prisma = [`model ${model} {`], drizzle = [`import { pgTable, serial, text, boolean, timestamp, integer } from 'drizzle-orm/pg-core';\n\nexport const ${tbl} = pgTable('${tbl}', {`];
        for (const c of cols) {
          const parts = c.split(/\s+/), name = parts[0].replace(/["`]/g, ""), up = c.toUpperCase();
          const opt = !up.includes("NOT NULL") && !up.includes("PRIMARY KEY");
          let pT = "String", dT = `text('${name}')`;
          if (/SERIAL|INT/.test(up)) { pT = "Int"; dT = up.includes("SERIAL") ? `serial('${name}')` : `integer('${name}')`; }
          else if (/BOOL/.test(up)) { pT = "Boolean"; dT = `boolean('${name}')`; }
          else if (/TIME|DATE/.test(up)) { pT = "DateTime"; dT = `timestamp('${name}')`; }
          prisma.push(`  ${name} ${pT}${opt ? "?" : ""}${up.includes("PRIMARY KEY") ? " @id @default(autoincrement())" : ""}${up.includes("UNIQUE") ? " @unique" : ""}`);
          drizzle.push(`  ${name}: ${dT}${up.includes("PRIMARY KEY") ? ".primaryKey()" : ""}${!opt ? ".notNull()" : ""},`);
        }
        prisma.push("}"); drizzle.push("});");
        return `// === Prisma Schema ===\n${prisma.join("\n")}\n\n// === Drizzle ORM ===\n${drizzle.join("\n")}`;
      }
      case "nginx-config-gen": {
        const kv = parseKvLines(input);
        const dom = kv.domain || "example.com", up = kv.upstream || "http://127.0.0.1:8080", rate = kv.rate_limit || "20r/s";
        return `limit_req_zone $binary_remote_addr zone=api_limit:10m rate=${rate};\n\nserver {\n    listen 443 ssl http2;\n    server_name ${dom};\n\n    ssl_protocols TLSv1.2 TLSv1.3;\n    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;\n    add_header X-Content-Type-Options "nosniff" always;\n    gzip on;\n    gzip_types application/json text/css application/javascript;\n\n    location / {\n        limit_req zone=api_limit burst=40 nodelay;\n        proxy_pass ${up};\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n${kv.websockets === "true" ? '        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection "upgrade";\n' : ""}    }\n}`;
      }
      case "docker-compose-gen": {
        const kv = parseKvLines(input);
        const svc = kv.service || "app", img = kv.image || "node:22-alpine", port = kv.port || "8080:8080", mem = kv.memory || "512M";
        let yml = `services:\n  ${svc}:\n    image: ${img}\n    restart: unless-stopped\n    ports:\n      - "${port}"\n    deploy:\n      resources:\n        limits:\n          memory: ${mem}\n    healthcheck:\n      test: ["CMD", "wget", "-qO-", "http://localhost:${port.split(":")[1] || 8080}/health"]\n      interval: 15s\n      timeout: 5s\n      retries: 3\n`;
        if (kv.postgres === "true") yml += `  postgres:\n    image: postgres:16-alpine\n    restart: unless-stopped\n    environment:\n      POSTGRES_DB: app\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD_FILE: /run/secrets/db_pass\n`;
        if (kv.redis === "true") yml += `  redis:\n    image: redis:7-alpine\n    command: ["redis-server", "--appendonly", "yes"]\n    restart: unless-stopped\n`;
        return yml;
      }
      case "csp-builder": {
        const risks = [];
        if (input.includes("'unsafe-inline'")) risks.push("HIGH: 'unsafe-inline' allows inline XSS script execution; migrate to cryptographic nonces.");
        if (input.includes("'unsafe-eval'")) risks.push("HIGH: 'unsafe-eval' allows dynamic string code execution.");
        if (/default-src\s+\*/.test(input)) risks.push("CRITICAL: Wildcard default-src * permits arbitrary external script origins.");
        const hardened = "default-src 'self'; script-src 'self' 'nonce-{SERVER_NONCE}'; style-src 'self'; img-src 'self' https: data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests";
        return JSON.stringify({ detected_risks: risks, recommended_hardened_csp: hardened }, null, 2);
      }
      case "svg-optimizer": {
        const minified = input.replace(/<\?xml[\s\S]*?\?>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").trim();
        const jsx = minified.replace(/class=/g, "className=").replace(/fill-rule=/g, "fillRule=").replace(/clip-rule=/g, "clipRule=").replace(/stroke-width=/g, "strokeWidth=").replace(/stroke-linecap=/g, "strokeLinecap=").replace(/stroke-linejoin=/g, "strokeLinejoin=").replace("<svg", "<svg {...props}");
        const saved = Math.max(0, Math.round((1 - minified.length / Math.max(1, input.length)) * 100));
        return `// Saved ${saved}% (${input.length}B -> ${minified.length}B)\n// === Minified SVG ===\n${minified}\n\n// === React TSX Component ===\nimport type { SVGProps } from 'react';\nexport const IconComponent = (props: SVGProps<SVGSVGElement>) => (\n  ${jsx}\n);`;
      }
      case "json-to-csv": {
        const arr = JSON.parse(input);
        const rows = Array.isArray(arr) ? arr : [arr];
        const headers = [...new Set(rows.flatMap(r => Object.keys(r || {})))];
        const esc = v => { const s = v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v)); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
        const csv = [headers.join(","), ...rows.map(r => headers.map(h => esc(r[h])).join(","))].join("\n");
        const md = [`| ${headers.join(" | ")} |`, `| ${headers.map(() => "---").join(" | ")} |`, ...rows.map(r => `| ${headers.map(h => String(r[h] ?? "")).join(" | ")} |`)].join("\n");
        return `# === RFC-4180 CSV ===\n${csv}\n\n# === Markdown Table ===\n${md}`;
      }
      case "yaml-json-conv": {
        if (input.startsWith("{") || input.startsWith("[")) {
          const toYaml = (val, ind = 0) => {
            const pad = "  ".repeat(ind);
            if (Array.isArray(val)) return val.map(v => `${pad}- ${typeof v === "object" && v ? "\n" + toYaml(v, ind + 1) : JSON.stringify(v)}`).join("\n");
            if (val && typeof val === "object") return Object.entries(val).map(([k, v]) => typeof v === "object" && v ? `${pad}${k}:\n${toYaml(v, ind + 1)}` : `${pad}${k}: ${v}`).join("\n");
            return `${pad}${val}`;
          };
          return toYaml(JSON.parse(input));
        }
        const out = {};
        input.split(/\r?\n/).forEach(l => {
          const m = l.match(/^([A-Za-z0-9_.-]+):\s*(.+)$/);
          if (m) {
            let v = m[2].trim();
            if (v === "true") v = true; else if (v === "false") v = false; else if (!isNaN(Number(v))) v = Number(v);
            out[m[1]] = v;
          }
        });
        return JSON.stringify(out, null, 2);
      }
      case "toml-json-conv": {
        const res = {}; let cur = res;
        for (const raw of input.split(/\r?\n/)) {
          const l = raw.trim();
          if (!l || l.startsWith("#")) continue;
          const sec = l.match(/^\[([^\]]+)\]$/);
          if (sec) { cur = res; for (const p of sec[1].split(".")) { cur[p] = cur[p] || {}; cur = cur[p]; } continue; }
          const idx = l.indexOf("=");
          if (idx > 0) {
            const k = l.slice(0, idx).trim(); let v = l.slice(idx + 1).trim();
            if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
            else if (v === "true") v = true; else if (v === "false") v = false; else if (!isNaN(Number(v))) v = Number(v);
            cur[k] = v;
          }
        }
        return JSON.stringify(res, null, 2);
      }
      case "html-entity-codec": {
        const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        const escaped = input.replace(/[&<>"']/g, c => map[c]);
        const unicode = Array.from(input).map(c => c.charCodeAt(0) > 127 ? `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}` : c).join("");
        return JSON.stringify({ html_escaped: escaped, unicode_escaped: unicode }, null, 2);
      }
      case "color-contrast-wcag": {
        const lines = input.split(/\s+/).filter(Boolean);
        const parseHex = h => { const c = h.replace("#", ""); const n = parseInt(c.length === 3 ? c.split("").map(x => x + x).join("") : c, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
        const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const c1 = parseHex(lines[0] || "#0f172a"), c2 = parseHex(lines[1] || "#ffffff");
        const l1 = lum(c1), l2 = lum(c2);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        return JSON.stringify({ foreground_rgb: `rgb(${c1.join(", ")})`, background_rgb: `rgb(${c2.join(", ")})`, contrast_ratio: `${ratio.toFixed(2)}:1`, wcag_AA_normal: ratio >= 4.5, wcag_AAA_normal: ratio >= 7.0, wcag_AA_large: ratio >= 3.0 }, null, 2);
      }
      case "px-rem-clamp": {
        const kv = parseKvLines(input);
        const minPx = Number(kv.min_px || 16), maxPx = Number(kv.max_px || 36), minVp = Number(kv.min_vp || 360), maxVp = Number(kv.max_vp || 1280);
        const slope = (maxPx - minPx) / (maxVp - minVp);
        const yAxis = -minVp * slope + minPx;
        return `/* Fluid CSS clamp() (${minPx}px @ ${minVp}px -> ${maxPx}px @ ${maxVp}px) */\nfont-size: clamp(${(minPx/16).toFixed(3)}rem, ${(yAxis/16).toFixed(3)}rem + ${(slope*100).toFixed(3)}vw, ${(maxPx/16).toFixed(3)}rem);`;
      }
      case "git-conventional-gen": {
        const lines = input.split(/\r?\n/).filter(Boolean);
        let bump = "PATCH";
        const feats = [], fixes = [], others = [];
        for (const l of lines) {
          if (/^[a-z]+(\([^)]+\))?!:/.test(l) || l.includes("BREAKING CHANGE")) bump = "MAJOR";
          else if (l.startsWith("feat") && bump !== "MAJOR") bump = "MINOR";
          if (l.startsWith("feat")) feats.push(`- ${l}`);
          else if (l.startsWith("fix")) fixes.push(`- ${l}`);
          else others.push(`- ${l}`);
        }
        return `# Recommended SemVer Bump: ${bump}\n\n## Changelog Preview\n### Features\n${feats.join("\n") || "- None"}\n\n### Bug Fixes\n${fixes.join("\n") || "- None"}\n\n### Chore & Docs\n${others.join("\n") || "- None"}`;
      }
      case "gitignore-builder": {
        const RULES = {
          python: "__pycache__/\n*.py[cod]\n.venv/\nvenv/\ndist/\n*.egg-info/\n.pytest_cache/",
          node: "node_modules/\ndist/\n.next/\n.env\n.env.local\nnpm-debug.log*",
          go: "bin/\n*.exe\n*.test\nvendor/",
          rust: "target/\n**/*.rs.bk",
          docker: ".docker/\n*.tar",
          vscode: ".vscode/*\n!.vscode/extensions.json",
          macos: ".DS_Store\n.AppleDouble",
          windows: "Thumbs.db\nDesktop.ini"
        };
        const stacks = input.toLowerCase().split(/[,\s]+/).filter(Boolean);
        return stacks.map(s => `# === ${s.toUpperCase()} ===\n${RULES[s] || `# Custom stack: ${s}`}`).join("\n\n");
      }
      case "openapi-to-ts": {
        const spec = JSON.parse(input);
        const fns = ["export class ApiClient {\n  constructor(private baseUrl: string, private token?: string) {}\n"];
        for (const [route, methods] of Object.entries(spec.paths || {})) {
          for (const [m, meta] of Object.entries(methods || {})) {
            const fnName = meta.operationId || `${m}_${route.replace(/\W+/g, "_")}`;
            fns.push(`  async ${fnName}(init?: RequestInit) {\n    const res = await fetch(\`\${this.baseUrl}${route}\`, { method: "${m.toUpperCase()}", ...init });\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    return res.json();\n  }`);
          }
        }
        fns.push("}");
        return fns.join("\n");
      }
      case "har-waterfall-audit": {
        const har = JSON.parse(input);
        const entries = (har.log && har.log.entries) || [];
        const sorted = [...entries].sort((a, b) => (b.time || 0) - (a.time || 0));
        return JSON.stringify({
          total_requests: entries.length,
          error_responses: entries.filter(e => e.response?.status >= 400).map(e => ({ url: e.request?.url, status: e.response?.status })),
          slowest_endpoints: sorted.slice(0, 5).map(e => ({ method: e.request?.method, url: e.request?.url, time_ms: e.time, kb: Math.round((e.response?.bodySize || 0) / 1024) }))
        }, null, 2);
      }
      case "jwt-hmac-signer": {
        const [secLine, jsonBody = "{}"] = input.split(/\n---\n/);
        const secret = secLine.replace(/^secret=/, "").trim();
        const headerB64 = b64UrlEncodeBytes(new TextEncoder().encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
        const payloadB64 = b64UrlEncodeBytes(new TextEncoder().encode(JSON.stringify(JSON.parse(jsonBody))));
        const signingInput = `${headerB64}.${payloadB64}`;
        const sig = b64UrlEncodeBytes(await hmacSha256Bytes(secret, signingInput));
        return `${signingInput}.${sig}`;
      }
      case "hmac-webhook-verif": {
        const [secLine, body = ""] = input.split(/\n---\n/);
        const secret = secLine.replace(/^secret=/, "").trim();
        const bytes = await hmacSha256Bytes(secret, body);
        const hex = Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
        return JSON.stringify({ sha256_hex: hex, github_header: `X-Hub-Signature-256: sha256=${hex}`, base64_hmac: b64UrlEncodeBytes(bytes) }, null, 2);
      }
      case "password-entropy": {
        let pool = 0;
        if (/[a-z]/.test(input)) pool += 26;
        if (/[A-Z]/.test(input)) pool += 26;
        if (/[0-9]/.test(input)) pool += 10;
        if (/[^A-Za-z0-9]/.test(input)) pool += 32;
        const bits = Math.round(input.length * Math.log2(Math.max(2, pool)));
        const rnd = new Uint8Array(24); crypto.getRandomValues(rnd);
        const fresh = b64UrlEncodeBytes(rnd);
        return JSON.stringify({ length: input.length, charset_pool: pool, entropy_bits: bits, strength: bits >= 100 ? "CRYPTO_STRONG" : bits >= 70 ? "GOOD" : "WEAK", fresh_csprng_secret: fresh }, null, 2);
      }
      case "k8s-deployment-gen": {
        const kv = parseKvLines(input);
        const n = kv.name || "app", img = kv.image || "nginx:1.27-alpine", rep = kv.replicas || "2", port = kv.port || "8080";
        return `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ${n}\nspec:\n  replicas: ${rep}\n  selector:\n    matchLabels:\n      app: ${n}\n  template:\n    metadata:\n      labels:\n        app: ${n}\n    spec:\n      securityContext:\n        runAsNonRoot: true\n      containers:\n        - name: ${n}\n          image: ${img}\n          ports:\n            - containerPort: ${port}\n          resources:\n            limits:\n              cpu: "${kv.cpu || "500m"}"\n              memory: "${kv.memory || "512Mi"}"`;
      }
      case "systemd-unit-gen": {
        const kv = parseKvLines(input);
        return `[Unit]\nDescription=${kv.name || "app"} Daemon\nAfter=network-online.target\n\n[Service]\nType=simple\nUser=${kv.user || "www-data"}\nWorkingDirectory=${kv.workdir || "/opt/app"}\nExecStart=${kv.exec || "/usr/bin/app"}\nRestart=always\nRestartSec=3\nNoNewPrivileges=true\nProtectSystem=strict\nPrivateTmp=true\n\n[Install]\nWantedBy=multi-user.target`;
      }
      case "robots-meta-gen": {
        const kv = parseKvLines(input);
        return `<!-- HTML Head SEO -->\n<title>${kv.title || ""}</title>\n<meta name="description" content="${kv.desc || ""}">\n<link rel="canonical" href="${kv.url || ""}">\n<meta property="og:title" content="${kv.title || ""}">\n<meta property="og:description" content="${kv.desc || ""}">\n<meta property="og:url" content="${kv.url || ""}">\n<meta name="twitter:card" content="summary_large_image">\n\n# === robots.txt ===\nUser-agent: *\nAllow: /\nSitemap: ${kv.sitemap || ""}`;
      }
      case "url-parser-builder": {
        const u = new URL(input);
        const tracking = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid", "gclid"];
        const params = Object.fromEntries(u.searchParams.entries());
        tracking.forEach(t => u.searchParams.delete(t));
        return JSON.stringify({ protocol: u.protocol, host: u.host, pathname: u.pathname, parsed_query: params, clean_url: u.toString() }, null, 2);
      }
      case "number-base-ieee": {
        const clean = input.trim();
        const val = BigInt(clean);
        const bits = [];
        for (let i = 0n; i < 64n; i++) if ((val >> i) & 1n) bits.push(Number(i));
        return JSON.stringify({ binary: "0b" + val.toString(2), octal: "0o" + val.toString(8), decimal: val.toString(10), hex: "0x" + val.toString(16).toUpperCase(), set_bit_indices: bits }, null, 2);
      }
      case "byte-throughput-calc": {
        const m = input.match(/([\d.]+)\s*(KB|MB|GB|TB)/i) || [null, "1", "GB"];
        const mult = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 }[m[2].toUpperCase()];
        const bytes = parseFloat(m[1]) * mult;
        const sec = mbps => ((bytes * 8) / (mbps * 1e6)).toFixed(2) + " sec";
        return JSON.stringify({ bytes, mib: (bytes / 1048576).toFixed(2), gib: (bytes / 1073741824).toFixed(3), transfer_100Mbps: sec(100), transfer_1Gbps: sec(1000), transfer_10Gbps: sec(10000) }, null, 2);
      }
      case "log-json-prettifier": {
        const parsed = input.split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l));
        const counts = {};
        parsed.forEach(p => { const lv = String(p.level || "info").toLowerCase(); counts[lv] = (counts[lv] || 0) + 1; });
        return JSON.stringify({ total_lines: parsed.length, severity_breakdown: counts, errors_and_warnings: parsed.filter(p => /error|warn|fatal/i.test(String(p.level))) }, null, 2);
      }
      case "cron-to-systemd": {
        const parts = input.split(/\s+/);
        const [min, hr, dom, mon, dow, ...cmd] = parts;
        return `# === backup.timer ===\n[Unit]\nDescription=Scheduled Timer\n\n[Timer]\nOnCalendar=${dow !== "*" ? dow + " " : ""}*-${mon}-${dom} ${hr.padStart(2, "0")}:${min.padStart(2, "0")}:00\nPersistent=true\n\n[Install]\nWantedBy=timers.target\n\n# === backup.service ===\n[Service]\nType=oneshot\nExecStart=${cmd.join(" ") || "/usr/bin/true"}`;
      }
      case "cors-preflight-sim": {
        const kv = parseKvLines(input);
        const issues = [];
        if (kv.allow_origin === "*" && kv.allow_credentials === "true") issues.push("BLOCKED BY BROWSER: Access-Control-Allow-Origin cannot be '*' when Access-Control-Allow-Credentials is 'true'. Echo exact Origin + Vary: Origin.");
        return JSON.stringify({ browser_verdict: issues.length ? "PREFLIGHT_FAILED" : "PREFLIGHT_PASSED", issues, fix_headers: { "Access-Control-Allow-Origin": kv.request_origin || "https://example.com", "Access-Control-Allow-Credentials": kv.allow_credentials || "true", "Access-Control-Allow-Headers": kv.request_headers || "Content-Type, Authorization", "Vary": "Origin" } }, null, 2);
      }
      case "sql-in-formatter": {
        const uniq = [...new Set(input.split(/[\r\n,;]+/).map(s => s.trim()).filter(Boolean))];
        const quoted = uniq.map(x => `'${x.replace(/'/g, "''")}'`).join(", ");
        return `-- Unique Count: ${uniq.length}\nWHERE id IN (${quoted})\n\n// JSON Array\n${JSON.stringify(uniq)}`;
      }
      case "text-case-transformer": {
        return input.split(/\r?\n/).filter(Boolean).map(line => {
          const words = line.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[\s_-]+/).filter(Boolean).map(w => w.toLowerCase());
          const camel = words.map((w, i) => i === 0 ? w : w[0].toUpperCase() + w.slice(1)).join("");
          const pascal = words.map(w => w[0].toUpperCase() + w.slice(1)).join("");
          return `${line} ->\n  camelCase:  ${camel}\n  PascalCase: ${pascal}\n  snake_case: ${words.join("_")}\n  CONSTANT:   ${words.join("_").toUpperCase()}\n  kebab-case: ${words.join("-")}`;
        }).join("\n\n");
      }
      case "slug-transliterator": {
        const arMap = {"ا":"a","أ":"a","إ":"i","آ":"aa","ب":"b","ت":"t","ث":"th","ج":"g","ح":"h","خ":"kh","د":"d","ذ":"dh","ر":"r","ز":"z","س":"s","ش":"sh","ص":"s","ض":"d","ط":"t","ظ":"z","ع":"a","غ":"gh","ف":"f","ق":"q","ك":"k","ل":"l","م":"m","ن":"n","ه":"h","ة":"a","و":"w","ي":"y","ى":"a"};
        const arSlug = input.trim().replace(/[^\u0600-\u06FFa-zA-Z0-9\s-]/g, "").replace(/\s+/g, "-").toLowerCase();
        const latinSlug = Array.from(input.toLowerCase()).map(ch => arMap[ch] ?? ch).join("").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
        return JSON.stringify({ native_unicode_slug: arSlug, latin_transliterated_slug: latinSlug }, null, 2);
      }
      case "env-diff-checker": {
        const [a = "", b = ""] = input.split(/\n---\n/);
        const keysA = new Set(Object.keys(parseKvLines(a))), keysB = new Set(Object.keys(parseKvLines(b)));
        return JSON.stringify({ missing_in_second: [...keysA].filter(k => !keysB.has(k)), extra_in_second: [...keysB].filter(k => !keysA.has(k)) }, null, 2);
      }
      case "package-json-auditor": {
        const pkg = JSON.parse(input);
        const warnings = [];
        for (const [k, v] of Object.entries({ ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) })) {
          if (v === "*" || v === "latest") warnings.push(`HIGH: Unpinned wildcard dependency '${k}: ${v}'`);
        }
        if (!pkg.engines) warnings.push("MEDIUM: Missing 'engines.node' runtime constraint");
        if (pkg.scripts?.postinstall && /curl|wget|sh\b/.test(pkg.scripts.postinstall)) warnings.push("CRITICAL: Suspicious remote shell execution in postinstall script!");
        return JSON.stringify({ package: pkg.name, warnings }, null, 2);
      }
      case "tsconfig-doctor": {
        const cfg = JSON.parse(input).compilerOptions || {};
        const rec = ["strict", "noUncheckedIndexedAccess", "noImplicitOverride", "verbatimModuleSyntax", "skipLibCheck"];
        const missing = rec.filter(k => cfg[k] !== true);
        return JSON.stringify({ strict_ready: missing.length === 0, missing_recommended_flags: missing }, null, 2);
      }
      case "github-actions-gen": {
        const kv = parseKvLines(input);
        return `name: CI Pipeline\non:\n  push:\n    branches: [${kv.branches || "main"}]\n  pull_request:\npermissions:\n  contents: read\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: '${kv.python || "3.12"}'\n      - run: python -m unittest discover`;
      }
      case "redis-key-sizer": {
        const kv = parseKvLines(input);
        const n = Number(kv.keys || 1e6), kb = Number(kv.key_bytes || 32), vb = Number(kv.val_bytes || 128);
        const overhead = kv.ttl === "true" ? 96 : 64;
        const totalBytes = n * (kb + vb + overhead);
        return JSON.stringify({ total_keys: n, bytes_per_entry_incl_jemalloc: kb + vb + overhead, estimated_ram_mb: (totalBytes / 1048576).toFixed(1), recommended_instance_gb: Math.ceil((totalBytes * 1.35) / 1073741824) }, null, 2);
      }
      case "dynamo-rcu-wcu": {
        const kv = parseKvLines(input);
        const rps = Number(kv.reads_per_sec || 100), wps = Number(kv.writes_per_sec || 20), kb = Number(kv.item_kb || 2);
        const rcu = rps * Math.ceil(kb / 4), wcu = wps * Math.ceil(kb / 1);
        const provMonthly = (rcu * 0.00013 + wcu * 0.00065) * 730;
        return JSON.stringify({ required_strong_RCU: rcu, required_WCU: wcu, provisioned_monthly_usd: `$${provMonthly.toFixed(2)}` }, null, 2);
      }
      case "sla-downtime-calc": {
        const sla = Math.min(99.99999, Math.max(50, parseFloat(input) || 99.9));
        const frac = (100 - sla) / 100;
        const fmt = sec => `${Math.floor(sec / 60)}m ${(sec % 60).toFixed(1)}s`;
        return JSON.stringify({ sla_percent: `${sla}%`, daily_budget: fmt(86400 * frac), monthly_budget: fmt(2592000 * frac), yearly_budget: fmt(31536000 * frac) }, null, 2);
      }
      case "http-status-lookup": {
        const DB = {
          "200": ["OK", "OK (0)", false], "201": ["Created", "OK (0)", false], "204": ["No Content", "OK (0)", false],
          "400": ["Bad Request", "INVALID_ARGUMENT (3)", false], "401": ["Unauthorized", "UNAUTHENTICATED (16)", false],
          "403": ["Forbidden", "PERMISSION_DENIED (7)", false], "404": ["Not Found", "NOT_FOUND (5)", false],
          "409": ["Conflict", "ABORTED (10)", true], "422": ["Unprocessable Content", "INVALID_ARGUMENT (3)", false],
          "429": ["Too Many Requests", "RESOURCE_EXHAUSTED (8)", true], "500": ["Internal Server Error", "INTERNAL (13)", true],
          "502": ["Bad Gateway", "UNAVAILABLE (14)", true], "503": ["Service Unavailable", "UNAVAILABLE (14)", true], "504": ["Gateway Timeout", "DEADLINE_EXCEEDED (4)", true]
        };
        const [name, grpc, retry] = DB[input.trim()] || ["Custom / Standard HTTP Code", "UNKNOWN (2)", false];
        return JSON.stringify({ http_code: Number(input) || input, title: name, equivalent_grpc: grpc, safe_with_exponential_backoff: retry }, null, 2);
      }
      case "ascii-table-gen": {
        const rows = input.split(/\r?\n/).filter(Boolean).map(r => r.split(/\t|,\s*/));
        const cols = Math.max(...rows.map(r => r.length));
        const widths = Array.from({ length: cols }, (_, c) => Math.max(...rows.map(r => String(r[c] || "").length)));
        const sep = "+" + widths.map(w => "-".repeat(w + 2)).join("+") + "+";
        const fmt = r => "| " + widths.map((w, c) => String(r[c] || "").padEnd(w)).join(" | ") + " |";
        return [sep, fmt(rows[0]), sep, ...rows.slice(1).map(fmt), sep].join("\n");
      }
      case "prompt-compressor": {
        const compressed = input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/[ \t]+/g, " ").replace(/\n{2,}/g, "\n").trim();
        const saved = Math.max(0, Math.round((1 - compressed.length / Math.max(1, input.length)) * 100));
        return `# Saved ~${saved}% tokens (${input.length} -> ${compressed.length} chars)\n\n${compressed}`;
      }
      default:
        return input;
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};
window.TOOL_SAMPLES = SAMPLES;
