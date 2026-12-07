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

// === Extension Pack: Tools #61 to #100 ===
Object.assign(window.TOOL_SAMPLES, {
  "json-to-dart-freezed": '{\n  "id": 42,\n  "title": "Naqel Route",\n  "distance_km": 128.5,\n  "active": true\n}',
  "json-to-kotlin-data": '{\n  "order_id": 901,\n  "customer_name": "Mahmoud",\n  "paid": true,\n  "total_egp": 1450.0\n}',
  "json-to-rust-serde": '{\n  "node_id": "edge-eu-1",\n  "connections": 1024,\n  "healthy": true\n}',
  "json-to-csharp-record": '{\n  "player_id": "p_99",\n  "score": 8500,\n  "is_vip": true\n}',
  "json-to-php-dto": '{\n  "invoice_id": 774,\n  "currency": "USD",\n  "settled": true\n}',
  "spf-dmarc-dkim-gen": "domain=elnemer-ai.com\ninclude=_spf.google.com\npolicy=quarantine\nrua=dmarc@elnemer-ai.com",
  "css-grid-generator": "min_card_px=280\ngap_rem=1.25\nitems=6",
  "css-flexbox-builder": "direction=row\njustify=space-between\nalign=center\ngap=1rem\nwrap=wrap",
  "tailwind-shadow-grad": "color=#0284c7\nelevation=medium",
  "cloudflare-finops-calc": "requests_millions=25\nkv_reads_millions=10\nr2_storage_gb=120",
  "aws-lambda-cost-calc": "invocations_millions=15\navg_ms=180\nmemory_mb=512\narch=arm64",
  "caddyfile-generator": "domain=hub.elnemer-ai.com\nupstream=localhost:3000",
  "apache-htaccess-gen": "domain=tools.elnemer-ai.com\ncache_days=30\nforce_https=true",
  "robots-ai-blocker": "allow_search=true\nblock_ai_training=true\nsitemap=https://tools.elnemer-ai.com/dev/sitemap.php",
  "graphql-to-ts": "type User {\n  id: ID!\n  email: String!\n  age: Int\n  verified: Boolean!\n}",
  "protobuf-to-ts": "message PaymentEvent {\n  string event_id = 1;\n  int64 amount_cents = 2;\n  bool captured = 3;\n  repeated string tags = 4;\n}",
  "sql-explain-auditor": "Seq Scan on orders  (cost=0.00..48920.00 rows=950000 width=124)\n  Filter: (status = 'pending'::text)",
  "mongo-to-sql": '{\n  "table": "users",\n  "filter": { "country": "EG", "karma": { "$gte": 100 }, "active": true }\n}',
  "redis-cli-builder": "namespace=session\nttl_sec=3600\nrate_limit_rpm=120",
  "jwt-rs256-keygen": "curve=P-256",
  "csr-openssl-cmd": "cn=elnemer-ai.com\nsans=www.elnemer-ai.com,tools.elnemer-ai.com,hub.elnemer-ai.com",
  "ssh-config-gen": "alias=prod-edge\nhost=203.0.113.42\nuser=ubuntu\nbastion=jump.elnemer-ai.com",
  "wireguard-conf-gen": "subnet=10.88.0.1/24\nport=51820\npeer_ip=10.88.0.2/32",
  "cron-next-10-runs": "*/20 * * * *",
  "semver-changelog-diff": '{"dependencies":{"react":"18.2.0","zod":"3.21.0"}}\n---\n{"dependencies":{"react":"19.0.0","zod":"3.23.8"}}',
  "flutter-pubspec-audit": "name: naqel_pro\nenvironment:\n  sdk: '>=3.2.0 <4.0.0'\ndependencies:\n  http: any",
  "android-manifest-audit": '<application android:debuggable="true" android:usesCleartextTraffic="true">\n  <activity android:name=".DeepLinkActivity" android:exported="true"/>\n</application>',
  "ios-plist-privacy-gen": "camera, location, photos",
  "unity-urp-perf-audit": "target_fps=90\nplatform=mobile_vr",
  "wasm-memory-pages": "initial_mb=16\nmax_mb=128",
  "utf8-byte-inspector": "المهندس محمود بك النمر 🚀",
  "arabic-diacritics-clean": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا",
  "csv-to-sql-insert": "table=products\n---\nid,title,price\n101,Pro Plan,49\n102,Enterprise,199",
  "markdown-to-html": "# ElNeMeR Studio\nFast **zero-latency** `client-side` tools at [tools.elnemer-ai.com](https://tools.elnemer-ai.com/dev/).",
  "html-to-markdown": "<h1>Architecture</h1><p>Pure <strong>zero-dependency</strong> runtime with <code>O(1)</code> lookup.</p>",
  "json-patch-rfc6902": '{"role":"viewer","quota":100,"legacy":true}\n---\n{"role":"admin","quota":500}',
  "openapi-mock-payload": '{\n  "properties": {\n    "id": {"type": "integer"},\n    "email": {"type": "string", "format": "email"},\n    "active": {"type": "boolean"},\n    "created_at": {"type": "string", "format": "date-time"}\n  }\n}',
  "rate-limit-headers": "requests_per_min=300\nburst_multiplier=1.5",
  "mermaid-flowchart-gen": "Client Browser Request\nCloudflare Edge WAF\nAPI Gateway Auth\nPostgreSQL Primary",
  "git-command-wizard": "undo-last-commit-keep-changes"
});

const _origRunDevTool = window.runDevTool;
window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  const kvOf = txt => { const o = {}; txt.split(/\r?\n/).forEach(l => { const i = l.indexOf("="); if (i > 0) o[l.slice(0,i).trim()] = l.slice(i+1).trim(); }); return o; };
  try {
    switch (toolId) {
      case "json-to-dart-freezed": {
        const obj = JSON.parse(input);
        const fields = Object.entries(obj).map(([k, v]) => {
          const camel = k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
          const t = typeof v === "boolean" ? "bool" : typeof v === "number" ? (Number.isInteger(v) ? "int" : "double") : "String";
          return { k, camel, t };
        });
        return `class GeneratedModel {\n${fields.map(f => `  final ${f.t} ${f.camel};`).join("\n")}\n\n  const GeneratedModel({${fields.map(f => `required this.${f.camel}`).join(", ")}});\n\n  factory GeneratedModel.fromJson(Map<String, dynamic> json) => GeneratedModel(\n${fields.map(f => `    ${f.camel}: json['${f.k}'] as ${f.t},`).join("\n")}\n  );\n\n  Map<String, dynamic> toJson() => {\n${fields.map(f => `    '${f.k}': ${f.camel},`).join("\n")}\n  };\n}`;
      }
      case "json-to-kotlin-data": {
        const obj = JSON.parse(input);
        const lines = Object.entries(obj).map(([k, v]) => {
          const camel = k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
          const t = typeof v === "boolean" ? "Boolean" : typeof v === "number" ? (Number.isInteger(v) ? "Long" : "Double") : "String";
          return `    @SerialName("${k}") val ${camel}: ${t}`;
        });
        return `import kotlinx.serialization.SerialName\nimport kotlinx.serialization.Serializable\n\n@Serializable\ndata class GeneratedDto(\n${lines.join(",\n")}\n)`;
      }
      case "json-to-rust-serde": {
        const obj = JSON.parse(input);
        const lines = Object.entries(obj).map(([k, v]) => {
          const t = typeof v === "boolean" ? "bool" : typeof v === "number" ? (Number.isInteger(v) ? "i64" : "f64") : "String";
          return `    pub ${k}: ${t},`;
        });
        return `use serde::{Deserialize, Serialize};\n\n#[derive(Debug, Clone, Serialize, Deserialize)]\npub struct GeneratedPayload {\n${lines.join("\n")}\n}`;
      }
      case "json-to-csharp-record": {
        const obj = JSON.parse(input);
        const lines = Object.entries(obj).map(([k, v]) => {
          const pas = k.replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase());
          const t = typeof v === "boolean" ? "bool" : typeof v === "number" ? (Number.isInteger(v) ? "long" : "double") : "string";
          return `    [property: JsonPropertyName("${k}")] ${t} ${pas}`;
        });
        return `using System.Text.Json.Serialization;\n\npublic sealed record GeneratedDto(\n${lines.join(",\n")}\n);`;
      }
      case "json-to-php-dto": {
        const obj = JSON.parse(input);
        const props = Object.entries(obj).map(([k, v]) => {
          const t = typeof v === "boolean" ? "bool" : typeof v === "number" ? (Number.isInteger(v) ? "int" : "float") : "string";
          return { k, t };
        });
        return `<?php\ndeclare(strict_types=1);\n\nfinal readonly class GeneratedDto\n{\n    public function __construct(\n${props.map(p => `        public ${p.t} $${p.k},`).join("\n")}\n    ) {}\n\n    public static function fromArray(array $d): self\n    {\n        return new self(\n${props.map(p => `            ${p.k}: (${p.t}) $d['${p.k}'],`).join("\n")}\n        );\n    }\n}`;
      }
      case "spf-dmarc-dkim-gen": {
        const kv = kvOf(input);
        const dom = kv.domain || "example.com";
        return `; === SPF Record ===\n${dom}. 3600 IN TXT "v=spf1 include:${kv.include || "_spf.google.com"} ~all"\n\n; === DMARC Record ===\n_dmarc.${dom}. 3600 IN TXT "v=DMARC1; p=${kv.policy || "quarantine"}; rua=mailto:${kv.rua || "dmarc@" + dom}; adkim=s; aspf=s"`;
      }
      case "css-grid-generator": {
        const kv = kvOf(input);
        return `.grid-container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, ${kv.min_card_px || 280}px), 1fr));\n  gap: ${kv.gap_rem || "1.25"}rem;\n}`;
      }
      case "css-flexbox-builder": {
        const kv = kvOf(input);
        return `.flex-row {\n  display: flex;\n  flex-direction: ${kv.direction || "row"};\n  justify-content: ${kv.justify || "space-between"};\n  align-items: ${kv.align || "center"};\n  flex-wrap: ${kv.wrap || "wrap"};\n  gap: ${kv.gap || "1rem"};\n}`;
      }
      case "tailwind-shadow-grad": {
        const kv = kvOf(input);
        const col = kv.color || "#0284c7";
        return `/* Clean Light Elevation */\nbox-shadow: 0 4px 14px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(2, 132, 199, 0.12);\nbackground: linear-gradient(135deg, #ffffff 0%, ${col}14 100%);\n\n/* Tailwind Class */\nclass="bg-gradient-to-br from-white to-sky-50 shadow-[0_4px_14px_rgba(15,23,42,0.07)] rounded-2xl border border-slate-200"`;
      }
      case "cloudflare-finops-calc": {
        const kv = kvOf(input);
        const reqM = Number(kv.requests_millions || 10), kvM = Number(kv.kv_reads_millions || 5), r2G = Number(kv.r2_storage_gb || 50);
        const workersUsd = 5 + Math.max(0, reqM - 10) * 0.30;
        const kvUsd = Math.max(0, kvM - 10) * 0.50;
        const r2Usd = Math.max(0, r2G - 10) * 0.015;
        return JSON.stringify({ workers_paid_base_plus_req: `$${workersUsd.toFixed(2)}`, kv_reads_usd: `$${kvUsd.toFixed(2)}`, r2_storage_zero_egress_usd: `$${r2Usd.toFixed(2)}`, estimated_monthly_total: `$${(workersUsd + kvUsd + r2Usd).toFixed(2)}` }, null, 2);
      }
      case "aws-lambda-cost-calc": {
        const kv = kvOf(input);
        const inv = Number(kv.invocations_millions || 10) * 1e6, ms = Number(kv.avg_ms || 200), mb = Number(kv.memory_mb || 512);
        const gbSec = inv * (ms / 1000) * (mb / 1024);
        const rate = (kv.arch || "arm64") === "arm64" ? 0.0000133334 : 0.0000166667;
        const compute = Math.max(0, gbSec - 400000) * rate;
        const reqCost = Math.max(0, inv - 1e6) * (0.20 / 1e6);
        return JSON.stringify({ total_gb_seconds: Math.round(gbSec), architecture: kv.arch || "arm64", monthly_compute_usd: `$${compute.toFixed(2)}`, monthly_requests_usd: `$${reqCost.toFixed(2)}`, total_monthly_usd: `$${(compute + reqCost).toFixed(2)}` }, null, 2);
      }
      case "caddyfile-generator": {
        const kv = kvOf(input);
        return `${kv.domain || "example.com"} {\n    encode zstd gzip\n    reverse_proxy ${kv.upstream || "localhost:8080"}\n    header {\n        Strict-Transport-Security "max-age=31536000; includeSubDomains"\n        X-Content-Type-Options "nosniff"\n        -Server\n    }\n}`;
      }
      case "apache-htaccess-gen": {
        const kv = kvOf(input);
        return `RewriteEngine On\n${kv.force_https === "true" ? "RewriteCond %{HTTPS} !=on\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n" : ""}\n<IfModule mod_headers.c>\n  Header always set X-Content-Type-Options "nosniff"\n  Header always set Referrer-Policy "strict-origin-when-cross-origin"\n</IfModule>\n<IfModule mod_expires.c>\n  ExpiresActive On\n  ExpiresDefault "access plus ${kv.cache_days || 30} days"\n</IfModule>`;
      }
      case "robots-ai-blocker": {
        const kv = kvOf(input);
        return `User-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\n${kv.block_ai_training === "true" ? "User-agent: GPTBot\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n" : ""}Sitemap: ${kv.sitemap || "https://example.com/sitemap.xml"}`;
      }
      case "graphql-to-ts": {
        const map = { ID: "string", String: "string", Int: "number", Float: "number", Boolean: "boolean" };
        const lines = ["export interface GraphQLType {"];
        for (const m of input.matchAll(/^\s*([A-Za-z_]\w*)\s*:\s*([A-Za-z_]\w*)(!)?/gm)) {
          lines.push(`  ${m[1]}${m[3] ? "" : "?"}: ${map[m[2]] || m[2]};`);
        }
        lines.push("}");
        return lines.join("\n");
      }
      case "protobuf-to-ts": {
        const map = { string: "string", bool: "boolean", int32: "number", int64: "string", double: "number", float: "number" };
        const lines = ["export interface ProtoMessage {"];
        for (const m of input.matchAll(/^\s*(repeated\s+)?([A-Za-z0-9_]+)\s+([A-Za-z0-9_]+)\s*=/gm)) {
          const tsT = map[m[2]] || m[2];
          lines.push(`  ${m[3]}: ${m[1] ? tsT + "[]" : tsT};`);
        }
        lines.push("}");
        return lines.join("\n");
      }
      case "sql-explain-auditor": {
        const alerts = [];
        if (/Seq Scan/i.test(input)) alerts.push("HIGH: Sequential table scan detected — add composite B-Tree index on filter columns.");
        if (/external merge\s+Disk/i.test(input)) alerts.push("MEDIUM: Sort spilled to disk — consider raising work_mem or adding an ORDER BY index.");
        const costM = input.match(/cost=[\d.]+\.\.([\d.]+)/);
        return JSON.stringify({ estimated_max_cost: costM ? Number(costM[1]) : null, alerts }, null, 2);
      }
      case "mongo-to-sql": {
        const d = JSON.parse(input);
        const clauses = Object.entries(d.filter || {}).map(([k, v]) => {
          if (v && typeof v === "object") {
            if ("$gte" in v) return `${k} >= ${JSON.stringify(v.$gte)}`;
            if ("$gt" in v) return `${k} > ${JSON.stringify(v.$gt)}`;
            if ("$lt" in v) return `${k} < ${JSON.stringify(v.$lt)}`;
          }
          return `${k} = ${typeof v === "string" ? `'${v}'` : v}`;
        });
        return `SELECT *\nFROM ${d.table || "collection"}\nWHERE ${clauses.join(" AND ") || "1=1"};`;
      }
      case "redis-cli-builder": {
        const kv = kvOf(input);
        const ns = kv.namespace || "app";
        return `# Atomic Distributed Lock\nSET ${ns}:lock:resource_1 "owner_uuid" NX EX 30\n\n# Cache Write with Jittered TTL\nSET ${ns}:cache:item_42 '{"ok":true}' EX ${kv.ttl_sec || 3600}\n\n# Sliding Window Rate Limit (${kv.rate_limit_rpm || 120} req/min)\nINCR ${ns}:rl:user_99\nEXPIRE ${ns}:rl:user_99 60 NX`;
      }
      case "jwt-rs256-keygen": {
        const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
        const pub = await crypto.subtle.exportKey("jwk", kp.publicKey);
        const priv = await crypto.subtle.exportKey("jwk", kp.privateKey);
        return JSON.stringify({ algorithm: "ES256 (ECDSA P-256)", public_jwk: pub, private_jwk: priv }, null, 2);
      }
      case "csr-openssl-cmd": {
        const kv = kvOf(input);
        const cn = kv.cn || "example.com";
        const sans = (kv.sans || cn).split(",").map(s => `DNS:${s.trim()}`).join(",");
        return `openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \\\n  -keyout ${cn}.key -out ${cn}.csr \\\n  -subj "/CN=${cn}" \\\n  -addext "subjectAltName=${sans}"`;
      }
      case "ssh-config-gen": {
        const kv = kvOf(input);
        return `Host ${kv.alias || "prod"}\n    HostName ${kv.host || "192.0.2.10"}\n    User ${kv.user || "ubuntu"}\n    IdentityFile ~/.ssh/id_ed25519\n    IdentitiesOnly yes\n${kv.bastion ? `    ProxyJump ${kv.bastion}\n` : ""}    ServerAliveInterval 30`;
      }
      case "wireguard-conf-gen": {
        const kv = kvOf(input);
        return `[Interface]\nAddress = ${kv.subnet || "10.88.0.1/24"}\nListenPort = ${kv.port || "51820"}\nPrivateKey = <SERVER_PRIVATE_KEY>\n\n[Peer]\nPublicKey = <CLIENT_PUBLIC_KEY>\nAllowedIPs = ${kv.peer_ip || "10.88.0.2/32"}\nPersistentKeepalive = 25`;
      }
      case "cron-next-10-runs": {
        const parts = input.split(/\s+/);
        const stepM = (parts[0] || "*/15").match(/\*\/(\d+)/);
        const stepMin = stepM ? Math.max(1, parseInt(stepM[1], 10)) : 60;
        const base = new Date(); base.setSeconds(0, 0);
        const runs = [];
        for (let i = 1; i <= 10; i++) runs.push(new Date(base.getTime() + i * stepMin * 60000).toISOString());
        return JSON.stringify({ expression: input, next_10_utc_runs: runs }, null, 2);
      }
      case "semver-changelog-diff": {
        const [a, b] = input.split(/\n---\n/).map(s => JSON.parse(s).dependencies || {});
        const diffs = [];
        for (const [pkg, newV] of Object.entries(b)) {
          const oldV = a[pkg];
          if (!oldV) diffs.push({ pkg, change: "ADDED", to: newV });
          else if (oldV !== newV) {
            const oMaj = oldV.replace(/\D*(\d+).*/, "$1"), nMaj = newV.replace(/\D*(\d+).*/, "$1");
            diffs.push({ pkg, from: oldV, to: newV, impact: oMaj !== nMaj ? "MAJOR_BREAKING" : "MINOR_OR_PATCH" });
          }
        }
        return JSON.stringify(diffs, null, 2);
      }
      case "flutter-pubspec-audit": {
        const warnings = [];
        if (/:\s*any\b/.test(input)) warnings.push("HIGH: Avoid 'any' version constraints; pin caret SemVer ranges.");
        if (!/sdk:\s*['"]?>=3\./.test(input)) warnings.push("MEDIUM: Upgrade Dart SDK constraint to >=3.0.0 for sound null safety & records.");
        return JSON.stringify({ clean: warnings.length === 0, warnings }, null, 2);
      }
      case "android-manifest-audit": {
        const findings = [];
        if (/debuggable="true"/i.test(input)) findings.push("CRITICAL: android:debuggable='true' must be disabled in release builds.");
        if (/usesCleartextTraffic="true"/i.test(input)) findings.push("HIGH: Cleartext HTTP traffic enabled; enforce HTTPS via networkSecurityConfig.");
        if (/exported="true"/i.test(input) && !/permission=/i.test(input)) findings.push("MEDIUM: Exported component without explicit permission guard.");
        return JSON.stringify({ security_findings: findings }, null, 2);
      }
      case "ios-plist-privacy-gen": {
        const MAP = {
          camera: ["NSCameraUsageDescription", "This app requires camera access to scan QR codes and documents."],
          location: ["NSLocationWhenInUseUsageDescription", "This app uses your location to calculate accurate navigation routes."],
          photos: ["NSPhotoLibraryUsageDescription", "This app accesses your photo library so you can attach images."],
          mic: ["NSMicrophoneUsageDescription", "This app uses the microphone to record voice notes."]
        };
        return input.toLowerCase().split(/[,\s]+/).filter(k => MAP[k]).map(k => `<key>${MAP[k][0]}</key>\n<string>${MAP[k][1]}</string>`).join("\n");
      }
      case "unity-urp-perf-audit": {
        const kv = kvOf(input);
        const fps = Number(kv.target_fps || 60);
        const ms = (1000 / fps).toFixed(2);
        return JSON.stringify({ target_fps: fps, total_frame_budget_ms: Number(ms), recommended_cpu_ms: Number((ms * 0.65).toFixed(2)), max_mobile_draw_calls: kv.platform === "mobile_vr" ? 120 : 250 }, null, 2);
      }
      case "wasm-memory-pages": {
        const kv = kvOf(input);
        const initPages = Math.ceil((Number(kv.initial_mb || 16) * 1024) / 64);
        const maxPages = Math.ceil((Number(kv.max_mb || 128) * 1024) / 64);
        return JSON.stringify({ wasm_initial_pages_64KiB: initPages, wasm_maximum_pages_64KiB: maxPages, js_snippet: `new WebAssembly.Memory({ initial: ${initPages}, maximum: ${maxPages}, shared: true })`, required_headers: { "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "require-corp" } }, null, 2);
      }
      case "utf8-byte-inspector": {
        const bytes = new TextEncoder().encode(input);
        const cps = Array.from(input).map(ch => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
        return JSON.stringify({ utf8_byte_length: bytes.length, utf16_code_units: input.length, unicode_codepoints: cps.length, codepoints: cps.slice(0, 30) }, null, 2);
      }
      case "arabic-diacritics-clean": {
        const stripped = input.replace(/[\u064B-\u065F\u0670\u0640]/g, "");
        const normalized = stripped.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
        return JSON.stringify({ without_tashkeel: stripped, search_normalized: normalized, word_count: stripped.split(/\s+/).filter(Boolean).length }, null, 2);
      }
      case "csv-to-sql-insert": {
        const [meta, csv = ""] = input.split(/\n---\n/);
        const tbl = (kvOf(meta).table || "items");
        const lines = csv.split(/\r?\n/).filter(Boolean);
        const cols = lines[0].split(",");
        const vals = lines.slice(1).map(r => "(" + r.split(",").map(v => isNaN(Number(v)) ? `'${v.replace(/'/g, "''")}'` : v).join(", ") + ")");
        return `INSERT INTO ${tbl} (${cols.join(", ")})\nVALUES\n  ${vals.join(",\n  ")};`;
      }
      case "markdown-to-html": {
        return input
          .replace(/^### (.+)$/gm, "<h3>$1</h3>")
          .replace(/^## (.+)$/gm, "<h2>$1</h2>")
          .replace(/^# (.+)$/gm, "<h1>$1</h1>")
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/`([^`]+)`/g, "<code>$1</code>")
          .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
      }
      case "html-to-markdown": {
        return input
          .replace(/<h1[^>]*>(.*?)<\/h1>/gi, "# $1\n")
          .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "## $1\n")
          .replace(/<strong[^>]*>(.*?)<\/strong>/gi, "**$1**")
          .replace(/<code[^>]*>(.*?)<\/code>/gi, "`$1`")
          .replace(/<p[^>]*>(.*?)<\/p>/gi, "$1\n")
          .replace(/<[^>]+>/g, "").trim();
      }
      case "json-patch-rfc6902": {
        const [a, b] = input.split(/\n---\n/).map(s => JSON.parse(s));
        const ops = [];
        for (const k of Object.keys(a)) if (!(k in b)) ops.push({ op: "remove", path: `/${k}` });
        for (const [k, v] of Object.entries(b)) {
          if (!(k in a)) ops.push({ op: "add", path: `/${k}`, value: v });
          else if (JSON.stringify(a[k]) !== JSON.stringify(v)) ops.push({ op: "replace", path: `/${k}`, value: v });
        }
        return JSON.stringify(ops, null, 2);
      }
      case "openapi-mock-payload": {
        const props = (JSON.parse(input).properties) || {};
        const mock = {};
        for (const [k, s] of Object.entries(props)) {
          if (s.format === "email") mock[k] = "dev@elnemer-ai.com";
          else if (s.format === "date-time") mock[k] = "2026-12-06T03:00:00Z";
          else if (s.type === "integer" || s.type === "number") mock[k] = 101;
          else if (s.type === "boolean") mock[k] = true;
          else mock[k] = `sample_${k}`;
        }
        return JSON.stringify(mock, null, 2);
      }
      case "rate-limit-headers": {
        const kv = kvOf(input);
        const rpm = Number(kv.requests_per_min || 300), burst = Math.round(rpm * Number(kv.burst_multiplier || 1.5));
        return `RateLimit-Policy: ${rpm};w=60;burst=${burst}\nRateLimit-Limit: ${rpm}\nRateLimit-Remaining: ${rpm - 1}\nRateLimit-Reset: 60`;
      }
      case "mermaid-flowchart-gen": {
        const steps = input.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        const lines = ["flowchart TD"];
        steps.forEach((s, i) => {
          lines.push(`  N${i}["${s.replace(/"/g, "'")}"]`);
          if (i > 0) lines.push(`  N${i - 1} --> N${i}`);
        });
        return lines.join("\n");
      }
      case "git-command-wizard": {
        return `# Undo last commit while keeping all file edits staged:\ngit reset --soft HEAD~1\n\n# Recover a deleted commit/branch via reflog:\ngit reflog -n 15\ngit checkout -b recovered-branch HEAD@{2}\n\n# Safely revert a pushed commit on main:\ngit revert --no-edit <commit-sha>`;
      }
      default:
        return _origRunDevTool(toolId, rawInput);
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};

// === Extension Pack: Tools #101 to #150 ===
Object.assign(window.TOOL_SAMPLES, {
  "stripe-paymob-fees": "amount=100\npercent_fee=2.9\nfixed_fee=0.30",
  "mcp-tool-schema-gen": "name=search_codebase\ndesc=Search repository symbols by keyword\nparams=query:string*,limit:integer,case_sensitive:boolean",
  "agent-skill-md-gen": "name=api-security-auditor\ndesc=Audit REST and GraphQL routes for auth bypass, IDOR, and SQLi.\nsteps=Locate route handlers|Verify auth middleware|Check input schema validation",
  "laravel-migration-gen": "table=orders\nfields=user_id:foreignId,total_cents:integer,status:string,paid_at:timestamp?",
  "composer-json-auditor": '{\n  "name": "elnemer/sdk",\n  "require": { "php": "^8.3", "guzzlehttp/guzzle": "*" },\n  "autoload": { "psr-4": { "ElNemer\\\\Sdk\\\\": "src/" } }\n}',
  "fastapi-crud-router": "resource=Product\nfields=title:str,price:float,in_stock:bool",
  "sqlalchemy-model-gen": "table=accounts\nfields=email:str,balance_cents:int,is_verified:bool",
  "pandas-polars-cheats": "table=events\nfilter_col=status\nfilter_val=paid\ngroup_col=country\nagg_col=revenue",
  "subdomains-scope-clean": "*.api.elnemer-ai.com:443\nhttps://hub.elnemer-ai.com/path\napi.elnemer-ai.com\ndev.tools.elnemer-ai.com",
  "ssrf-ip-bypass-guard": "http://169.254.169.254/latest/meta-data/\nhttps://api.elnemer-ai.com/v1/health\nhttp://127.0.0.1:6379/",
  "jwt-none-confusion-test": "eyJhbGciOiJIUzI1NiIsImtpZCI6Ii4uLy4uL2Rldi9udWxsIiwiandrX3VybCI6Imh0dHA6Ly9ldmlsLmNvbSJ9.eyJzdWIiOiIxIn0.sig",
  "sri-subresource-hash": "console.log('ElNeMeR Verified CDN Script v1.0');",
  "permissions-policy-gen": "camera=none, microphone=none, geolocation=self, payment=self",
  "oauth2-pkce-generator": "elnemer-oauth-client-2026",
  "totp-uri-qr-builder": "issuer=ElNeMeR Cloud\naccount=admin@elnemer-ai.com",
  "pbkdf2-key-deriver": "passphrase=Sovereign#Architecture$2026\nsalt=elnemer_static_salt_v1",
  "aes-gcm-playground": "Confidential payload encrypted 100% inside the browser via WebCrypto AES-256-GCM.",
  "gitignore-monorepo-audit": "src/index.ts\n.env.production\ncerts/server.pem\nnode_modules/pkg/index.js\ndb/local.sqlite",
  "makefile-task-gen": "app=elnemer-service\npython=python3",
  "justfile-runner-gen": "service=gateway",
  "terraform-s3-backend": "bucket=elnemer-tf-state-prod\nkey=infra/prod.tfstate\nregion=eu-central-1",
  "prometheus-alert-gen": "service=payments-api\nerror_ratio=0.02\np99_seconds=0.8",
  "grafana-slo-burnrate": "99.9",
  "postgresql-conf-tuner": "ram_gb=32\ncores=8\nssd=true",
  "mysql-innodb-tuner": "ram_gb=16\nmax_connections=300",
  "sql-window-fn-builder": "table=payments\npartition=user_id\norder=created_at DESC\nvalue_col=amount",
  "json-pointer-rfc6901": '{\n  "service": "hub",\n  "endpoints": [{"path": "/v1/tools", "auth": true}]\n}',
  "ndjson-to-json-array": '{"id":1,"event":"signup"}\n{"id":2,"event":"upgrade"}',
  "ini-to-json-env": "[database]\nhost = 127.0.0.1\nport = 5432\n\n[cache]\nenabled = true",
  "xml-tag-outline": "<urlset><url><loc>https://tools.elnemer-ai.com/dev/</loc></url><url><loc>https://elnemer-ai.com/</loc></url></urlset>",
  "http-cache-diagnoser": "Cache-Control: public, max-age=300, s-maxage=86400, stale-while-revalidate=600\nAge: 420\nVary: Accept-Encoding",
  "dns-zone-bind-gen": "domain=elnemer-ai.com\nip=198.51.100.12\nmail=mail.elnemer-ai.com",
  "caa-record-builder": "domain=elnemer-ai.com\nca=letsencrypt.org",
  "ipv6-expander-comp": "2001:db8:85a3::8a2e:370:7334",
  "mac-oui-formatter": "00:1A:2B:3C:4D:5E",
  "websocket-frame-calc": "connections=50000\nmsg_per_min=12\nmsg_bytes=256",
  "video-bitrate-storage": "duration_min=45\nbitrate_mbps=5\nmonthly_views=10000",
  "image-aspect-srcset": "width=1920\nheight=1080\nsrc=/hero.webp",
  "svg-data-uri-encoder": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#0284c7"/></svg>',
  "font-fallback-cls-calc": "family=Cairo\nweight=700",
  "vscode-launch-json": "python-fastapi",
  "devcontainer-json-gen": "image=mcr.microsoft.com/devcontainers/python:3.12\nport=8000",
  "dependabot-renovate": "pip, npm, github-actions",
  "codeowners-validator": "default=@ElNeMeR70\nfrontend=@ElNeMeR70\nsecurity=@ElNeMeR70",
  "license-chooser-gen": "type=MIT\nyear=2026\nholder=Eng. Mahmoud Bek ElNemer",
  "semver-bump-preview": "1.4.2",
  "conventional-pr-title": "feat(mcp): add zero-dependency JSON-RPC tool schema builder",
  "llm-batch-api-savings": "monthly_input_millions=200\nmonthly_output_millions=40\nin_price=1.25\nout_price=5.00",
  "rag-chunk-overlap-calc": "total_chars=5000000\nchunk_chars=1200\noverlap_chars=150\ndim=768",
  "ai-eval-confusion-f1": "tp=92\nfp=6\ntn=185\nfn=8"
});

const _prevRun100 = window.runDevTool;
window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  const kv = txt => { const o = {}; txt.split(/\r?\n/).forEach(l => { const i = l.indexOf("="); if (i > 0) o[l.slice(0,i).trim()] = l.slice(i+1).trim(); }); return o; };
  const b64u = bytes => { let s = ""; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
  try {
    switch (toolId) {
      case "stripe-paymob-fees": {
        const d = kv(input);
        const amt = Number(d.amount || 100), pct = Number(d.percent_fee || 2.9) / 100, fix = Number(d.fixed_fee || 0.30);
        const fee = amt * pct + fix, net = amt - fee, grossUp = (amt + fix) / (1 - pct);
        return JSON.stringify({ charge_amount: amt.toFixed(2), gateway_fee: fee.toFixed(2), net_payout_to_you: net.toFixed(2), charge_to_receive_exact_amount: grossUp.toFixed(2) }, null, 2);
      }
      case "mcp-tool-schema-gen": {
        const d = kv(input);
        const props = {}, req = [];
        (d.params || "").split(",").map(s => s.trim()).filter(Boolean).forEach(p => {
          const [rawName, rawType = "string"] = p.split(":");
          const isReq = rawType.endsWith("*");
          const cleanT = rawType.replace("*", "");
          props[rawName] = { type: cleanT, description: `${rawName} parameter` };
          if (isReq) req.push(rawName);
        });
        return JSON.stringify({ name: d.name || "custom_tool", description: d.desc || "MCP tool", inputSchema: { type: "object", properties: props, required: req } }, null, 2);
      }
      case "agent-skill-md-gen": {
        const d = kv(input);
        const steps = (d.steps || "Inspect|Execute|Verify").split("|").map((s, i) => `${i + 1}. **${s.trim()}**`).join("\n");
        return `---\nname: ${d.name || "custom-skill"}\ndescription: ${d.desc || "Specialized agent workflow"}\n---\n\n# ${d.name || "custom-skill"}\n\n## Workflow Steps\n${steps}\n`;
      }
      case "laravel-migration-gen": {
        const d = kv(input), tbl = d.table || "items";
        const cols = (d.fields || "").split(",").map(f => {
          const [n, t = "string"] = f.trim().split(":");
          const nullable = t.endsWith("?");
          return `            $table->${t.replace("?", "")}('${n}')${nullable ? "->nullable()" : ""};`;
        });
        return `Schema::create('${tbl}', function (Blueprint $table) {\n            $table->id();\n${cols.join("\n")}\n            $table->timestamps();\n        });`;
      }
      case "composer-json-auditor": {
        const pkg = JSON.parse(input), issues = [];
        for (const [k, v] of Object.entries(pkg.require || {})) if (v === "*") issues.push(`HIGH: Wildcard version constraint on '${k}'`);
        if (!pkg.autoload?.["psr-4"]) issues.push("MEDIUM: Missing PSR-4 autoload configuration");
        return JSON.stringify({ package: pkg.name, php_constraint: pkg.require?.php || "unspecified", issues }, null, 2);
      }
      case "fastapi-crud-router": {
        const d = kv(input), res = d.resource || "Item", slug = res.toLowerCase() + "s";
        const fields = (d.fields || "name:str").split(",").map(f => `    ${f.trim().replace(":", ": ")}`).join("\n");
        return `from fastapi import APIRouter\nfrom pydantic import BaseModel\n\nrouter = APIRouter(prefix="/${slug}", tags=["${res}"])\n\nclass ${res}In(BaseModel):\n${fields}\n\n@router.post("/")\nasync def create_${res.toLowerCase()}(payload: ${res}In):\n    return {"id": 1, **payload.model_dump()}`;
      }
      case "sqlalchemy-model-gen": {
        const d = kv(input), tbl = d.table || "items", cls = tbl[0].toUpperCase() + tbl.slice(1);
        const cols = (d.fields || "name:str").split(",").map(f => { const [n, t = "str"] = f.trim().split(":"); return `    ${n}: Mapped[${t}] = mapped_column()`; });
        return `from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column\n\nclass Base(DeclarativeBase): pass\n\nclass ${cls}(Base):\n    __tablename__ = "${tbl}"\n    id: Mapped[int] = mapped_column(primary_key=True)\n${cols.join("\n")}`;
      }
      case "pandas-polars-cheats": {
        const d = kv(input);
        return `# === Polars (Rust-Backed Lazy) ===\npl.scan_parquet("${d.table || "data"}.parquet")\n  .filter(pl.col("${d.filter_col || "status"}") == "${d.filter_val || "ok"}")\n  .group_by("${d.group_col || "group"}")\n  .agg(pl.col("${d.agg_col || "val"}").sum())\n  .collect()\n\n# === Pandas ===\ndf[df["${d.filter_col || "status"}"] == "${d.filter_val || "ok"}"].groupby("${d.group_col || "group"}")["${d.agg_col || "val"}"].sum()`;
      }
      case "subdomains-scope-clean": {
        const hosts = [...new Set(input.split(/\r?\n/).map(s => s.trim().replace(/^https?:\/\//i, "").replace(/^\*\./, "").split(/[/:]/)[0].toLowerCase()).filter(Boolean))].sort();
        const apex = [...new Set(hosts.map(h => h.split(".").slice(-2).join(".")))];
        return JSON.stringify({ unique_hosts: hosts.length, apex_domains: apex, cleaned_subdomains: hosts }, null, 2);
      }
      case "ssrf-ip-bypass-guard": {
        const res = input.split(/\r?\n/).filter(Boolean).map(u => {
          const host = (new URL(u)).hostname;
          const blocked = /^(127\.|10\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|localhost$|0\.0\.0\.0)/.test(host);
          return { url: u, host, verdict: blocked ? "BLOCK_SSRF_INTERNAL" : "ALLOW_PUBLIC" };
        });
        return JSON.stringify(res, null, 2);
      }
      case "jwt-none-confusion-test": {
        const h = JSON.parse(atob(input.split(".")[0].replace(/-/g, "+").replace(/_/g, "/")));
        const alerts = [];
        if (h.kid && /(\.\.|\/|;|')/.test(h.kid)) alerts.push("CRITICAL: Path traversal / SQLi characters in JWT 'kid' header!");
        if (h.jku || h.x5u || h.jwk) alerts.push("HIGH: Embedded/remote key header (jku/x5u/jwk) — enforce server-side pinned keystore!");
        return JSON.stringify({ decoded_header: h, security_alerts: alerts }, null, 2);
      }
      case "sri-subresource-hash": {
        const dig = await crypto.subtle.digest("SHA-384", new TextEncoder().encode(input));
        let bin = ""; new Uint8Array(dig).forEach(b => bin += String.fromCharCode(b));
        const sri = `sha384-${btoa(bin)}`;
        return `<script src="https://cdn.example.com/app.js" integrity="${sri}" crossorigin="anonymous"></script>`;
      }
      case "permissions-policy-gen": {
        const rules = input.split(",").map(s => { const [k, v = "none"] = s.trim().split("="); return `${k.trim()}=(${v.trim() === "none" ? "" : v.trim()})`; });
        return `Permissions-Policy: ${rules.join(", ")}`;
      }
      case "oauth2-pkce-generator": {
        const rnd = new Uint8Array(32); crypto.getRandomValues(rnd);
        const verifier = b64u(rnd);
        const challenge = b64u(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
        return JSON.stringify({ code_challenge_method: "S256", code_verifier: verifier, code_challenge: challenge }, null, 2);
      }
      case "totp-uri-qr-builder": {
        const d = kv(input), B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", rnd = new Uint8Array(20);
        crypto.getRandomValues(rnd);
        const secret = Array.from(rnd, b => B32[b & 31]).join("");
        const iss = encodeURIComponent(d.issuer || "ElNeMeR"), acc = encodeURIComponent(d.account || "user@example.com");
        return JSON.stringify({ base32_secret: secret, otpauth_uri: `otpauth://totp/${iss}:${acc}?secret=${secret}&issuer=${iss}&algorithm=SHA1&digits=6&period=30` }, null, 2);
      }
      case "pbkdf2-key-deriver": {
        const d = kv(input);
        const baseKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(d.passphrase || "pass"), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(d.salt || "salt"), iterations: 100000, hash: "SHA-256" }, baseKey, 256);
        const hex = Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
        return JSON.stringify({ kdf: "PBKDF2-HMAC-SHA256", iterations: 100000, derived_key_256_hex: hex }, null, 2);
      }
      case "aes-gcm-playground": {
        const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(input));
        const rawK = await crypto.subtle.exportKey("raw", key);
        return JSON.stringify({ cipher: "AES-256-GCM", key_b64url: b64u(new Uint8Array(rawK)), iv_b64url: b64u(iv), ciphertext_b64url: b64u(new Uint8Array(ct)) }, null, 2);
      }
      case "gitignore-monorepo-audit": {
        const risky = input.split(/\r?\n/).filter(p => /(\.env|\.(pem|key|sqlite|db)$|node_modules\/|__pycache__\/)/i.test(p));
        return JSON.stringify({ flagged_paths: risky, recommended_gitignore: [".env*", "*.pem", "*.key", "*.sqlite", "node_modules/", "__pycache__/"] }, null, 2);
      }
      case "makefile-task-gen": {
        const d = kv(input);
        return `.PHONY: help lint test run\n\nhelp: ## Show available targets\n\t@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\\n", $$1, $$2}'\n\ntest: ## Run unit test suite\n\t${d.python || "python3"} -m unittest discover -v\n`;
      }
      case "justfile-runner-gen": {
        const d = kv(input);
        return `set dotenv-load := true\n\ndefault:\n    @just --list\n\ntest:\n    python3 -m unittest discover\n\ndev:\n    echo "Starting ${d.service || "app"}..."`;
      }
      case "terraform-s3-backend": {
        const d = kv(input);
        return `terraform {\n  backend "s3" {\n    bucket       = "${d.bucket || "tf-state"}"\n    key          = "${d.key || "prod/terraform.tfstate"}"\n    region       = "${d.region || "us-east-1"}"\n    encrypt      = true\n    use_lockfile = true\n  }\n}`;
      }
      case "prometheus-alert-gen": {
        const d = kv(input), svc = d.service || "api";
        return `groups:\n  - name: ${svc}.slo\n    rules:\n      - alert: HighErrorRatio\n        expr: sum(rate(http_requests_total{job="${svc}",status=~"5.."}[5m])) / sum(rate(http_requests_total{job="${svc}"}[5m])) > ${d.error_ratio || 0.02}\n        for: 5m\n        labels:\n          severity: critical`;
      }
      case "grafana-slo-burnrate": {
        const slo = parseFloat(input) || 99.9, errBudget = (100 - slo) / 100;
        return JSON.stringify({ slo_target: `${slo}%`, base_error_budget: errBudget, page_fast_1h_14_4x_rate: (errBudget * 14.4).toFixed(5), page_slow_6h_6x_rate: (errBudget * 6).toFixed(5), ticket_24h_3x_rate: (errBudget * 3).toFixed(5) }, null, 2);
      }
      case "postgresql-conf-tuner": {
        const d = kv(input), ramMb = Number(d.ram_gb || 16) * 1024;
        return `shared_buffers = ${Math.round(ramMb * 0.25)}MB\neffective_cache_size = ${Math.round(ramMb * 0.75)}MB\nmaintenance_work_mem = ${Math.min(2048, Math.round(ramMb * 0.0625))}MB\nwork_mem = 16MB\nrandom_page_cost = ${d.ssd === "false" ? "4.0" : "1.1"}\nmax_worker_processes = ${d.cores || 8}`;
      }
      case "mysql-innodb-tuner": {
        const d = kv(input), ramGb = Number(d.ram_gb || 16), conns = Number(d.max_connections || 200);
        const poolGb = (ramGb * 0.7).toFixed(1), threadMb = conns * 4;
        return JSON.stringify({ innodb_buffer_pool_size: `${poolGb}G`, max_connections: conns, estimated_thread_overhead_mb: threadMb, oom_safe: (Number(poolGb) * 1024 + threadMb) < ramGb * 950 }, null, 2);
      }
      case "sql-window-fn-builder": {
        const d = kv(input);
        return `WITH ranked AS (\n  SELECT *,\n    ROW_NUMBER() OVER (PARTITION BY ${d.partition || "user_id"} ORDER BY ${d.order || "created_at DESC"}) AS rn,\n    SUM(${d.value_col || "amount"}) OVER (PARTITION BY ${d.partition || "user_id"} ORDER BY ${d.order || "created_at DESC"}) AS running_total\n  FROM ${d.table || "events"}\n)\nSELECT * FROM ranked WHERE rn = 1;`;
      }
      case "json-pointer-rfc6901": {
        const obj = JSON.parse(input), ptrs = [];
        const walk = (v, p) => {
          ptrs.push({ pointer: p || "/", value_preview: typeof v === "object" && v ? (Array.isArray(v) ? `Array(${v.length})` : "Object") : v });
          if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}/${i}`));
          else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walk(x, `${p}/${k.replace(/~/g, "~0").replace(/\//g, "~1")}`));
        };
        walk(obj, "");
        return JSON.stringify(ptrs, null, 2);
      }
      case "ndjson-to-json-array": {
        if (input.startsWith("[")) return JSON.parse(input).map(x => JSON.stringify(x)).join("\n");
        return JSON.stringify(input.split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l)), null, 2);
      }
      case "ini-to-json-env": {
        const out = {}; let sec = "global";
        input.split(/\r?\n/).forEach(raw => {
          const l = raw.trim();
          if (!l || l.startsWith(";") || l.startsWith("#")) return;
          const m = l.match(/^\[([^\]]+)\]$/);
          if (m) { sec = m[1]; out[sec] = out[sec] || {}; return; }
          const i = l.indexOf("=");
          if (i > 0) {
            out[sec] = out[sec] || {};
            let v = l.slice(i + 1).trim();
            if (v === "true") v = true; else if (v === "false") v = false; else if (!isNaN(Number(v))) v = Number(v);
            out[sec][l.slice(0, i).trim()] = v;
          }
        });
        return JSON.stringify(out, null, 2);
      }
      case "xml-tag-outline": {
        const counts = {};
        for (const m of input.matchAll(/<([a-zA-Z0-9_:-]+)(?:\s|>|\/)/g)) counts[m[1]] = (counts[m[1]] || 0) + 1;
        return JSON.stringify({ total_opening_tags: Object.values(counts).reduce((a, b) => a + b, 0), tag_frequencies: counts }, null, 2);
      }
      case "http-cache-diagnoser": {
        const cc = (input.match(/cache-control:\s*(.+)/i) || [null, ""])[1];
        const sMax = (cc.match(/s-maxage=(\d+)/i) || [])[1], maxA = (cc.match(/max-age=(\d+)/i) || [])[1];
        const age = Number((input.match(/^age:\s*(\d+)/im) || [0, 0])[1]);
        const ttl = Number(sMax || maxA || 0);
        return JSON.stringify({ cdn_cacheable: !/no-store|private/i.test(cc), effective_cdn_ttl_sec: ttl, current_age_sec: age, remaining_fresh_sec: Math.max(0, ttl - age) }, null, 2);
      }
      case "dns-zone-bind-gen": {
        const d = kv(input), dom = d.domain || "example.com";
        return `$ORIGIN ${dom}.\n$TTL 3600\n@   IN  A      ${d.ip || "198.51.100.1"}\nwww IN  CNAME  ${dom}.\n@   IN  MX 10  ${d.mail || "mail." + dom}.`;
      }
      case "caa-record-builder": {
        const d = kv(input);
        return `${d.domain || "example.com"}. 3600 IN CAA 0 issue "${d.ca || "letsencrypt.org"}"\n${d.domain || "example.com"}. 3600 IN CAA 0 issuewild "${d.ca || "letsencrypt.org"}"`;
      }
      case "ipv6-expander-comp": {
        const [left, right] = input.split("::");
        const lParts = left ? left.split(":").filter(Boolean) : [];
        const rParts = right !== undefined ? (right ? right.split(":").filter(Boolean) : []) : [];
        const fill = right !== undefined ? Array(8 - lParts.length - rParts.length).fill("0000") : [];
        const full = [...lParts, ...fill, ...rParts].map(h => h.padStart(4, "0").toLowerCase());
        const ptr = full.join("").split("").reverse().join(".") + ".ip6.arpa.";
        return JSON.stringify({ expanded_ipv6: full.join(":"), reverse_ptr: ptr }, null, 2);
      }
      case "mac-oui-formatter": {
        const hex = input.replace(/[^0-9a-fA-F]/g, "").toUpperCase().padEnd(12, "0").slice(0, 12);
        const pairs = hex.match(/.{2}/g);
        const firstFlipped = (parseInt(pairs[0], 16) ^ 2).toString(16).padStart(2, "0");
        return JSON.stringify({ ieee_colon: pairs.join(":"), hyphen: pairs.join("-"), cisco_dot: hex.match(/.{4}/g).join(".").toLowerCase(), ipv6_link_local_eui64: `fe80::${firstFlipped}${pairs[1].toLowerCase()}:${pairs[2].toLowerCase()}ff:fe${pairs[3].toLowerCase()}:${pairs[4].toLowerCase()}${pairs[5].toLowerCase()}` }, null, 2);
      }
      case "websocket-frame-calc": {
        const d = kv(input), c = Number(d.connections || 10000), mpm = Number(d.msg_per_min || 10), bytes = Number(d.msg_bytes || 256);
        const ramMb = Math.round((c * 24) / 1024);
        const mbps = ((c * (mpm / 60) * bytes * 8) / 1e6).toFixed(2);
        return JSON.stringify({ concurrent_sockets: c, estimated_socket_ram_mb: ramMb, sustained_bandwidth_mbps: Number(mbps) }, null, 2);
      }
      case "video-bitrate-storage": {
        const d = kv(input), sec = Number(d.duration_min || 30) * 60, mbps = Number(d.bitrate_mbps || 5), views = Number(d.monthly_views || 1000);
        const fileGb = (sec * mbps) / 8000;
        return JSON.stringify({ single_asset_gb: Number(fileGb.toFixed(3)), monthly_delivery_tb: Number(((fileGb * views) / 1000).toFixed(3)), cloudflare_r2_egress_fee: "$0.00" }, null, 2);
      }
      case "image-aspect-srcset": {
        const d = kv(input), w = Number(d.width || 1920), h = Number(d.height || 1080);
        const gcd = (a, b) => b ? gcd(b, a % b) : a;
        const g = gcd(w, h);
        return `<img\n  src="${d.src || "/image.webp"}"\n  width="${w}" height="${h}"\n  style="aspect-ratio: ${w/g} / ${h/g}; width: 100%; height: auto;"\n  loading="lazy" decoding="async" alt=""\n/>`;
      }
      case "svg-data-uri-encoder": {
        const clean = input.replace(/\s+/g, " ").trim().replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");
        return `background-image: url("data:image/svg+xml,${clean}");`;
      }
      case "font-fallback-cls-calc": {
        const d = kv(input);
        return `@font-face {\n  font-family: '${d.family || "Cairo"} Fallback';\n  src: local('Segoe UI'), local('Arial');\n  size-adjust: 102%;\n  ascent-override: 95%;\n  descent-override: 24%;\n}`;
      }
      case "vscode-launch-json": {
        return JSON.stringify({ version: "0.2.0", configurations: [{ name: "FastAPI: Debug Uvicorn", type: "debugpy", request: "launch", module: "uvicorn", args: ["app.main:app", "--reload"], jinja: true }] }, null, 2);
      }
      case "devcontainer-json-gen": {
        const d = kv(input);
        return JSON.stringify({ name: "ElNeMeR DevContainer", image: d.image || "mcr.microsoft.com/devcontainers/python:3.12", forwardPorts: [Number(d.port || 8000)], customizations: { vscode: { extensions: ["elnemer.elnemer-devtools"] } } }, null, 2);
      }
      case "dependabot-renovate": {
        const ecos = input.split(",").map(s => s.trim()).filter(Boolean);
        return `version: 2\nupdates:\n` + ecos.map(e => `  - package-ecosystem: "${e}"\n    directory: "/"\n    schedule:\n      interval: "weekly"`).join("\n");
      }
      case "codeowners-validator": {
        const d = kv(input);
        return `# Global Fallback\n* ${d.default || "@ElNeMeR70"}\n\n# Frontend & UI\n/src/ui/ ${d.frontend || "@ElNeMeR70"}\n\n# Security & CI Workflows\n/.github/ ${d.security || "@ElNeMeR70"}\n/SECURITY.md ${d.security || "@ElNeMeR70"}`;
      }
      case "license-chooser-gen": {
        const d = kv(input);
        return `MIT License\n\nCopyright (c) ${d.year || "2026"} ${d.holder || "Eng. Mahmoud Bek ElNemer"}\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.`;
      }
      case "semver-bump-preview": {
        const [M, m, p] = input.replace(/^v/, "").split(".").map(Number);
        return JSON.stringify({ current: `${M}.${m}.${p}`, next_patch: `${M}.${m}.${p + 1}`, next_minor: `${M}.${m + 1}.0`, next_major: `${M + 1}.0.0`, release_candidate: `${M}.${m + 1}.0-rc.1` }, null, 2);
      }
      case "conventional-pr-title": {
        const ok = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._-]+\))?!?: .{3,72}$/.test(input);
        return JSON.stringify({ title: input, valid_conventional_pr: ok, length: input.length }, null, 2);
      }
      case "llm-batch-api-savings": {
        const d = kv(input), inM = Number(d.monthly_input_millions || 100), outM = Number(d.monthly_output_millions || 20), ip = Number(d.in_price || 1.25), op = Number(d.out_price || 5.0);
        const std = inM * ip + outM * op;
        const batch = std * 0.5;
        const cached = (inM * 0.8 * ip * 0.1) + (inM * 0.2 * ip) + (outM * op);
        return JSON.stringify({ standard_monthly_usd: `$${std.toFixed(2)}`, batch_api_50pct_off_usd: `$${batch.toFixed(2)}`, context_caching_80pct_hit_usd: `$${cached.toFixed(2)}`, max_annual_savings_usd: `$${((std - Math.min(batch, cached)) * 12).toFixed(2)}` }, null, 2);
      }
      case "rag-chunk-overlap-calc": {
        const d = kv(input), total = Number(d.total_chars || 1e6), ch = Number(d.chunk_chars || 1000), ov = Number(d.overlap_chars || 150), dim = Number(d.dim || 768);
        const chunks = Math.ceil(total / Math.max(1, ch - ov));
        const f32Mb = ((chunks * dim * 4) / 1048576).toFixed(2);
        return JSON.stringify({ estimated_chunks: chunks, float32_vector_ram_mb: Number(f32Mb), int8_quantized_ram_mb: Number((f32Mb / 4).toFixed(2)) }, null, 2);
      }
      case "ai-eval-confusion-f1": {
        const d = kv(input), tp = Number(d.tp || 0), fp = Number(d.fp || 0), tn = Number(d.tn || 0), fn = Number(d.fn || 0);
        const prec = tp / Math.max(1, tp + fp), rec = tp / Math.max(1, tp + fn);
        const f1 = (2 * prec * rec) / Math.max(1e-9, prec + rec);
        return JSON.stringify({ accuracy: ((tp + tn) / Math.max(1, tp + fp + tn + fn)).toFixed(4), precision: prec.toFixed(4), recall: rec.toFixed(4), f1_score: f1.toFixed(4) }, null, 2);
      }
      default:
        return _prevRun100(toolId, rawInput);
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};

// === Extension Pack: Tools #151 to #200 ===
Object.assign(window.TOOL_SAMPLES, {
  "saas-mrr-ltv-cac": "customers=420\narpu_usd=49\nmonthly_churn_pct=2.5\ncac_usd=320",
  "ab-test-significance": "visitors_a=5000\nconv_a=210\nvisitors_b=5000\nconv_b=265",
  "cvss3-score-calc": "AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N",
  "sarif-report-builder": "tool=elnemer-guard\nrule=SEC001\nfile=src/auth.py\nline=42\nmsg=Hardcoded JWT secret",
  "cyclonedx-sbom-gen": "app=elnemer-platform\nversion=2.0.0\npkgs=pkg:pypi/fastapi@0.115.0,pkg:npm/zod@3.23.8",
  "iban-luhn-validator": "GB82WEST12345698765432",
  "k8s-ingress-tls-gen": "name=web-ingress\nhost=hub.elnemer-ai.com\nservice=web-svc\nport=80",
  "k8s-rbac-least-priv": "namespace=prod\nsa=worker-sa\nresources=pods,configmaps\nverbs=get,list,watch",
  "k8s-cronjob-builder": "name=nightly-report\nschedule=0 2 * * *\nimage=ghcr.io/elnemer/reporter:1.0",
  "helm-values-scaffold": "chart=payments-api\nversion=0.1.0\napp_version=1.4.0",
  "haproxy-lb-config": "bind_port=443\nservers=10.0.1.11:8080,10.0.1.12:8080",
  "traefik-dynamic-yml": "router=api\nhost=api.elnemer-ai.com\nservice_url=http://127.0.0.1:8080",
  "cloudflare-wrangler-gen": "name=elnemer-edge\nd1_name=main-db\nr2_bucket=assets-bucket",
  "vercel-netlify-headers": "immutable_dir=/assets/*",
  "pg-partition-monthly": "table=audit_events\nyear=2026\nmonths=1,2,3",
  "pg-rls-policy-gen": "table=invoices\ntenant_col=org_id",
  "sqlite-pragma-tuner": "mmap_mb=256\ncache_mb=64",
  "elasticsearch-mapping": "index=products_v1\nkeyword_fields=sku,category\ntext_fields=title,description",
  "clickhouse-mergetree": "table=telemetry_events\norder_by=tenant_id, event_ts\nttl_days=90",
  "kafka-topic-retention": "msg_per_sec=5000\nmsg_kb=2\nretention_days=7\nreplication=3",
  "rabbitmq-dlq-topology": "queue=orders.process\ndlx=orders.dlx",
  "celery-systemd-worker": "app=proj.celery_app\nconcurrency=4\nqueue=high_priority",
  "pytest-fixture-param": "fn=parse_amount\ncases=('10.5', 10.5)|('0', 0.0)",
  "pydantic-settings-env": "APP_ENV=production\nPORT=8080\nDATABASE_URL=postgres://...\nJWT_SECRET=secret",
  "cmake-modern-cpp20": "project=nemer_engine\ncxx_std=20",
  "cargo-workspace-toml": "members=crates/core,crates/cli",
  "go-goreleaser-yml": "binary=elnemer-cli\nmain=./cmd/cli",
  "zig-build-zon-gen": "exe_name=nemer-fast",
  "flutter-theme-m3": "seed_hex=0284C7\nfont=Cairo",
  "gradle-version-catalog": "androidx.core:core-ktx:1.15.0\ncom.squareup.okhttp3:okhttp:4.12.0",
  "swift-codable-struct": '{\n  "trip_id": 88,\n  "driver_name": "Mahmoud",\n  "completed": true\n}',
  "arabic-abjad-hisab": "بسم الله الرحمن الرحيم",
  "arabic-number-words": "1450",
  "hijri-gregorian-approx": "2026-12-06",
  "rtl-css-logical-conv": ".box {\n  margin-left: 16px;\n  padding-right: 24px;\n  text-align: left;\n  border-left: 2px solid #0284c7;\n}",
  "hls-m3u8-master-gen": "base_url=https://cdn.elnemer-ai.com/vod/lesson1",
  "webrtc-ice-turn-cfg": "turn_host=turn.elnemer-ai.com:3478\nuser=webrtc",
  "ffmpeg-command-builder": "input=raw_recording.mov\ncrf=23\nwidth=1920",
  "exif-privacy-checklist": "89 50 4E 47 0D 0A 1A 0A",
  "http-problem-rfc9457": "status=429\ntitle=Rate Limit Exceeded\ndetail=Quota resets in 42 seconds\ninstance=/v1/chat",
  "json-rpc-batch-builder": "tools/list\nresources/list",
  "graphql-persisted-hash": "query GetViewer { viewer { id login } }",
  "webhook-retry-schedule": "base_sec=15\nattempts=6",
  "git-bisect-run-script": "good=v1.0.0\nbad=HEAD\ntest_cmd=pytest tests/test_auth.py",
  "github-issue-form-yml": "name=Bug Report\nlabel=bug",
  "security-txt-rfc9116": "email=info@elnemer-ai.com\ndomain=https://elnemer-ai.com\nexpires=2027-12-31T23:59:59Z",
  "ads-txt-app-ads-verif": "pub_id=pub-6374003238265902\nrel=DIRECT",
  "openapi-security-schemes": "bearer_jwt, api_key",
  "shell-strict-header": "script_name=deploy_release.sh",
  "system-capacity-backenv": "dau_millions=5\nactions_per_user=25\npayload_kb=4"
});

const _prevRun150 = window.runDevTool;
window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  const kv = txt => { const o = {}; txt.split(/\r?\n/).forEach(l => { const i = l.indexOf("="); if (i > 0) o[l.slice(0,i).trim()] = l.slice(i+1).trim(); }); return o; };
  try {
    switch (toolId) {
      case "saas-mrr-ltv-cac": {
        const d = kv(input), c = Number(d.customers || 100), arpu = Number(d.arpu_usd || 50), ch = Number(d.monthly_churn_pct || 3) / 100, cac = Number(d.cac_usd || 200);
        const mrr = c * arpu, ltv = arpu / Math.max(0.001, ch), ratio = ltv / Math.max(1, cac);
        return JSON.stringify({ mrr_usd: `$${mrr.toFixed(2)}`, arr_usd: `$${(mrr * 12).toFixed(2)}`, customer_ltv_usd: `$${ltv.toFixed(2)}`, ltv_to_cac_ratio: `${ratio.toFixed(2)}x`, payback_months: (cac / Math.max(1, arpu)).toFixed(1), health: ratio >= 3 ? "EXCELLENT (>=3x)" : "NEEDS_OPTIMIZATION" }, null, 2);
      }
      case "ab-test-significance": {
        const d = kv(input), na = Number(d.visitors_a || 1000), ca = Number(d.conv_a || 50), nb = Number(d.visitors_b || 1000), cb = Number(d.conv_b || 75);
        const pa = ca / na, pb = cb / nb, pool = (ca + cb) / (na + nb);
        const se = Math.sqrt(pool * (1 - pool) * (1 / na + 1 / nb)) || 1e-9;
        const z = (pb - pa) / se;
        return JSON.stringify({ control_rate: `${(pa * 100).toFixed(2)}%`, variant_rate: `${(pb * 100).toFixed(2)}%`, relative_lift: `${(((pb - pa) / Math.max(1e-9, pa)) * 100).toFixed(2)}%`, z_score: Number(z.toFixed(3)), significant_95pct: Math.abs(z) >= 1.96, significant_99pct: Math.abs(z) >= 2.576 }, null, 2);
      }
      case "cvss3-score-calc": {
        const m = Object.fromEntries(input.replace(/^CVSS:3\.\d\//i, "").split("/").map(p => p.split(":")));
        const av = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[m.AV || "N"], ac = { L: 0.77, H: 0.44 }[m.AC || "L"];
        const pr = { N: 0.85, L: 0.62, H: 0.27 }[m.PR || "N"], ui = { N: 0.85, R: 0.62 }[m.UI || "N"];
        const cia = { H: 0.56, L: 0.22, N: 0 };
        const iss = 1 - (1 - cia[m.C || "H"]) * (1 - cia[m.I || "H"]) * (1 - cia[m.A || "N"]);
        const impact = 6.42 * iss, exploit = 8.22 * av * ac * pr * ui;
        const score = iss <= 0 ? 0 : Math.min(10, Math.ceil((impact + exploit) * 10) / 10);
        const sev = score >= 9 ? "CRITICAL" : score >= 7 ? "HIGH" : score >= 4 ? "MEDIUM" : score > 0 ? "LOW" : "NONE";
        return JSON.stringify({ vector: input, base_score: score, severity: sev }, null, 2);
      }
      case "sarif-report-builder": {
        const d = kv(input);
        return JSON.stringify({ $schema: "https://json.schemastore.org/sarif-2.1.0.json", version: "2.1.0", runs: [{ tool: { driver: { name: d.tool || "elnemer-scanner", version: "1.0.0" } }, results: [{ ruleId: d.rule || "R01", level: "error", message: { text: d.msg || "Issue detected" }, locations: [{ physicalLocation: { artifactLocation: { uri: d.file || "app.py" }, region: { startLine: Number(d.line || 1) } } }] }] }] }, null, 2);
      }
      case "cyclonedx-sbom-gen": {
        const d = kv(input);
        const comps = (d.pkgs || "").split(",").filter(Boolean).map(purl => ({ type: "library", name: purl.split("/").pop().split("@")[0], purl: purl.trim() }));
        return JSON.stringify({ bomFormat: "CycloneDX", specVersion: "1.5", version: 1, metadata: { component: { type: "application", name: d.app || "app", version: d.version || "1.0.0" } }, components: comps }, null, 2);
      }
      case "iban-luhn-validator": {
        const s = input.replace(/\s+/g, "").toUpperCase();
        if (/^[A-Z]{2}\d{2}[A-Z0-9]{8,30}$/.test(s)) {
          const rearr = s.slice(4) + s.slice(0, 4);
          const numStr = Array.from(rearr).map(c => /[A-Z]/.test(c) ? String(c.charCodeAt(0) - 55) : c).join("");
          return JSON.stringify({ type: "IBAN", country: s.slice(0, 2), valid_mod97: BigInt(numStr) % 97n === 1n }, null, 2);
        }
        const digits = s.replace(/\D/g, "");
        let sum = 0, alt = false;
        for (let i = digits.length - 1; i >= 0; i--) { let n = Number(digits[i]); if (alt) { n *= 2; if (n > 9) n -= 9; } sum += n; alt = !alt; }
        return JSON.stringify({ type: "LUHN_NUMBER", valid_luhn: digits.length >= 12 && sum % 10 === 0 }, null, 2);
      }
      case "k8s-ingress-tls-gen": {
        const d = kv(input), h = d.host || "example.com";
        return `apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: ${d.name || "app-ing"}\n  annotations:\n    cert-manager.io/cluster-issuer: letsencrypt-prod\nspec:\n  ingressClassName: nginx\n  tls:\n    - hosts: [${h}]\n      secretName: ${h.replace(/\./g, "-")}-tls\n  rules:\n    - host: ${h}\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: ${d.service || "web"}\n                port:\n                  number: ${d.port || 80}`;
      }
      case "k8s-rbac-least-priv": {
        const d = kv(input), ns = d.namespace || "default", sa = d.sa || "app-sa";
        return `apiVersion: v1\nkind: ServiceAccount\nmetadata:\n  name: ${sa}\n  namespace: ${ns}\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: ${sa}-role\n  namespace: ${ns}\nrules:\n  - apiGroups: [""]\n    resources: [${(d.resources || "configmaps").split(",").map(x => `"${x.trim()}"`).join(", ")}]\n    verbs: [${(d.verbs || "get,list").split(",").map(x => `"${x.trim()}"`).join(", ")}]`;
      }
      case "k8s-cronjob-builder": {
        const d = kv(input);
        return `apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: ${d.name || "job"}\nspec:\n  schedule: "${d.schedule || "0 * * * *"}"\n  concurrencyPolicy: Forbid\n  successfulJobsHistoryLimit: 3\n  jobTemplate:\n    spec:\n      template:\n        spec:\n          restartPolicy: OnFailure\n          containers:\n            - name: job\n              image: ${d.image || "alpine:3.20"}`;
      }
      case "helm-values-scaffold": {
        const d = kv(input);
        return `# === Chart.yaml ===\napiVersion: v2\nname: ${d.chart || "service"}\nversion: ${d.version || "0.1.0"}\nappVersion: "${d.app_version || "1.0.0"}"\n\n# === values.yaml ===\nreplicaCount: 2\nresources:\n  limits:\n    cpu: 500m\n    memory: 512Mi`;
      }
      case "haproxy-lb-config": {
        const d = kv(input);
        const srvs = (d.servers || "127.0.0.1:8080").split(",").map((s, i) => `    server s${i + 1} ${s.trim()} check inter 3s fall 3 rise 2`).join("\n");
        return `frontend http_in\n    bind *:${d.bind_port || 80}\n    default_backend app_pool\n\nbackend app_pool\n    balance leastconn\n    option httpchk GET /health\n${srvs}`;
      }
      case "traefik-dynamic-yml": {
        const d = kv(input), r = d.router || "app";
        return `http:\n  routers:\n    ${r}:\n      rule: "Host(\`${d.host || "example.com"}\`)"\n      service: ${r}-svc\n      tls:\n        certResolver: le\n  services:\n    ${r}-svc:\n      loadBalancer:\n        servers:\n          - url: "${d.service_url || "http://127.0.0.1:8080"}"`;
      }
      case "cloudflare-wrangler-gen": {
        const d = kv(input);
        return JSON.stringify({ name: d.name || "worker", main: "src/index.ts", compatibility_date: "2026-12-01", d1_databases: [{ binding: "DB", database_name: d.d1_name || "app-db" }], r2_buckets: [{ binding: "ASSETS", bucket_name: d.r2_bucket || "assets" }] }, null, 2);
      }
      case "vercel-netlify-headers": {
        const d = kv(input);
        return JSON.stringify({ headers: [{ source: d.immutable_dir || "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }, { key: "X-Content-Type-Options", value: "nosniff" }] }] }, null, 2);
      }
      case "pg-partition-monthly": {
        const d = kv(input), tbl = d.table || "events", yr = Number(d.year || 2026);
        const parts = (d.months || "1,2").split(",").map(m => {
          const mm = String(Number(m)).padStart(2, "0"), nextM = Number(m) === 12 ? `${yr + 1}-01-01` : `${yr}-${String(Number(m) + 1).padStart(2, "0")}-01`;
          return `CREATE TABLE ${tbl}_${yr}_${mm} PARTITION OF ${tbl} FOR VALUES FROM ('${yr}-${mm}-01') TO ('${nextM}');`;
        });
        return `CREATE TABLE ${tbl} (id BIGSERIAL, created_at TIMESTAMPTZ NOT NULL) PARTITION BY RANGE (created_at);\n` + parts.join("\n");
      }
      case "pg-rls-policy-gen": {
        const d = kv(input), t = d.table || "items", col = d.tenant_col || "tenant_id";
        return `ALTER TABLE ${t} ENABLE ROW LEVEL SECURITY;\nALTER TABLE ${t} FORCE ROW LEVEL SECURITY;\nCREATE POLICY tenant_isolation ON ${t}\n  USING (${col} = current_setting('app.current_tenant')::uuid);`;
      }
      case "sqlite-pragma-tuner": {
        const d = kv(input);
        return `PRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\nPRAGMA foreign_keys = ON;\nPRAGMA cache_size = -${Number(d.cache_mb || 64) * 1024};\nPRAGMA mmap_size = ${Number(d.mmap_mb || 256) * 1048576};`;
      }
      case "elasticsearch-mapping": {
        const d = kv(input), props = {};
        (d.keyword_fields || "").split(",").filter(Boolean).forEach(k => props[k.trim()] = { type: "keyword" });
        (d.text_fields || "").split(",").filter(Boolean).forEach(k => props[k.trim()] = { type: "text" });
        return JSON.stringify({ mappings: { dynamic: "strict", properties: props } }, null, 2);
      }
      case "clickhouse-mergetree": {
        const d = kv(input);
        return `CREATE TABLE ${d.table || "events"} (\n  tenant_id LowCardinality(String),\n  event_ts DateTime,\n  payload String CODEC(ZSTD(3))\n) ENGINE = MergeTree()\nPARTITION BY toYYYYMM(event_ts)\nORDER BY (${d.order_by || "tenant_id, event_ts"})\nTTL event_ts + INTERVAL ${d.ttl_days || 90} DAY;`;
      }
      case "kafka-topic-retention": {
        const d = kv(input), mps = Number(d.msg_per_sec || 1000), kb = Number(d.msg_kb || 1), days = Number(d.retention_days || 7), rep = Number(d.replication || 3);
        const dailyGb = (mps * kb * 86400) / 1048576;
        return JSON.stringify({ daily_primary_gb: Number(dailyGb.toFixed(2)), cluster_total_tb_with_replicas: Number(((dailyGb * days * rep) / 1024).toFixed(3)), suggested_partitions: Math.max(6, Math.ceil(mps / 2000) * 3) }, null, 2);
      }
      case "rabbitmq-dlq-topology": {
        const d = kv(input);
        return JSON.stringify({ queues: [{ name: d.queue || "jobs", arguments: { "x-queue-type": "quorum", "x-dead-letter-exchange": d.dlx || "jobs.dlx", "x-delivery-limit": 5 } }] }, null, 2);
      }
      case "celery-systemd-worker": {
        const d = kv(input);
        return `celery -A ${d.app || "app"} worker --loglevel=INFO --concurrency=${d.concurrency || 4} -Q ${d.queue || "default"} --max-tasks-per-child=1000 --without-gossip`;
      }
      case "pytest-fixture-param": {
        const d = kv(input), cases = (d.cases || "('a', 1)").split("|").join(",\n    ");
        return `import pytest\n\n@pytest.mark.parametrize("raw,expected", [\n    ${cases},\n])\ndef test_${d.fn || "target"}(raw, expected):\n    assert ${d.fn || "target"}(raw) == expected`;
      }
      case "pydantic-settings-env": {
        const lines = input.split(/\r?\n/).filter(l => l.includes("="));
        const fields = lines.map(l => {
          const [k, v] = l.split("=");
          const sec = /SECRET|PASS|KEY|URL/i.test(k);
          const t = sec ? "SecretStr" : !isNaN(Number(v)) && v.trim() !== "" ? "int" : "str";
          return `    ${k.trim().toLowerCase()}: ${t}`;
        });
        return `from pydantic import SecretStr\nfrom pydantic_settings import BaseSettings, SettingsConfigDict\n\nclass Settings(BaseSettings):\n    model_config = SettingsConfigDict(env_file=".env")\n${fields.join("\n")}`;
      }
      case "cmake-modern-cpp20": {
        const d = kv(input), p = d.project || "app";
        return `cmake_minimum_required(VERSION 3.28)\nproject(${p} LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD ${d.cxx_std || 20})\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nadd_executable(${p} src/main.cpp)\ntarget_compile_options(${p} PRIVATE -Wall -Wextra -Wpedantic)`;
      }
      case "cargo-workspace-toml": {
        const d = kv(input), mem = (d.members || "crates/core").split(",").map(s => `"${s.trim()}"`).join(", ");
        return `[workspace]\nresolver = "2"\nmembers = [${mem}]\n\n[profile.release]\nlto = "thin"\ncodegen-units = 1\nstrip = "symbols"`;
      }
      case "go-goreleaser-yml": {
        const d = kv(input);
        return `version: 2\nbuilds:\n  - id: ${d.binary || "cli"}\n    main: ${d.main || "./cmd/cli"}\n    env: [CGO_ENABLED=0]\n    goos: [linux, darwin, windows]\n    goarch: [amd64, arm64]`;
      }
      case "zig-build-zon-gen": {
        const d = kv(input);
        return `const std = @import("std");\npub fn build(b: *std.Build) void {\n    const target = b.standardTargetOptions(.{});\n    const optimize = b.standardOptimizeOption(.{});\n    const exe = b.addExecutable(.{ .name = "${d.exe_name || "app"}", .root_source_file = b.path("src/main.zig"), .target = target, .optimize = optimize });\n    b.installArtifact(exe);\n}`;
      }
      case "flutter-theme-m3": {
        const d = kv(input);
        return `final lightTheme = ThemeData(\n  useMaterial3: true,\n  fontFamily: '${d.font || "Cairo"}',\n  colorScheme: ColorScheme.fromSeed(\n    seedColor: const Color(0xFF${(d.seed_hex || "0284C7").replace("#", "")}),\n    brightness: Brightness.light,\n  ),\n);`;
      }
      case "gradle-version-catalog": {
        const vers = ["[versions]"], libs = ["[libraries]"];
        input.split(/\r?\n/).filter(l => l.includes(":")).forEach(l => {
          const [g, a, v] = l.trim().split(":");
          const alias = a.replace(/[^a-zA-Z0-9]/g, "-");
          vers.push(`${alias} = "${v}"`);
          libs.push(`${alias} = { group = "${g}", name = "${a}", version.ref = "${alias}" }`);
        });
        return vers.join("\n") + "\n\n" + libs.join("\n");
      }
      case "swift-codable-struct": {
        const obj = JSON.parse(input);
        const fields = Object.entries(obj).map(([k, v]) => {
          const camel = k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
          const t = typeof v === "boolean" ? "Bool" : typeof v === "number" ? (Number.isInteger(v) ? "Int" : "Double") : "String";
          return `    public let ${camel}: ${t}`;
        });
        return `import Foundation\n\npublic struct GeneratedModel: Codable, Sendable, Equatable {\n${fields.join("\n")}\n}`;
      }
      case "arabic-abjad-hisab": {
        const ABJ = {"ا":1,"أ":1,"إ":1,"آ":1,"ء":1,"ب":2,"ج":3,"د":4,"ه":5,"ة":5,"و":6,"ؤ":6,"ز":7,"ح":8,"ط":9,"ي":10,"ى":10,"ئ":10,"ك":20,"ل":30,"م":40,"ن":50,"س":60,"ع":70,"ف":80,"ص":90,"ق":100,"ر":200,"ش":300,"ت":400,"ث":500,"خ":600,"ذ":700,"ض":800,"ظ":900,"غ":1000};
        const words = input.split(/\s+/).filter(Boolean).map(w => ({ word: w, value: Array.from(w).reduce((s, c) => s + (ABJ[c] || 0), 0) }));
        return JSON.stringify({ total_abjad_value: words.reduce((s, w) => s + w.value, 0), breakdown: words }, null, 2);
      }
      case "arabic-number-words": {
        const n = Math.max(0, Math.floor(Number(input) || 0));
        const ONES = ["صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة"];
        const TENS = ["","","عشرون","ثلاثون","أربعون","خمسون","ستون","سبعون","ثمانون","تسعون"];
        let parts = [];
        const th = Math.floor(n / 1000), rem1 = n % 1000, hu = Math.floor(rem1 / 100), rem2 = rem1 % 100;
        if (th === 1) parts.push("ألف"); else if (th === 2) parts.push("ألفان"); else if (th > 2) parts.push(`${th} آلاف`);
        if (hu === 1) parts.push("مائة"); else if (hu === 2) parts.push("مائتان"); else if (hu > 2) parts.push(`${ONES[hu]} مائة`);
        if (rem2 > 0) {
          if (rem2 <= 10) parts.push(ONES[rem2]);
          else if (rem2 < 20) parts.push(`${ONES[rem2 - 10]} عشر`);
          else { const u = rem2 % 10, t = Math.floor(rem2 / 10); parts.push(u ? `${ONES[u]} و${TENS[t]}` : TENS[t]); }
        }
        return `فقط ${parts.join(" و") || "صفر"} جنيهاً لا غير (${n})`;
      }
      case "hijri-gregorian-approx": {
        const d = new Date(input);
        const fmtAr = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { dateStyle: "full" }).format(d);
        const fmtEn = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d);
        return JSON.stringify({ gregorian_iso: d.toISOString().slice(0, 10), hijri_umm_al_qura_ar: fmtAr, hijri_umm_al_qura_en: fmtEn }, null, 2);
      }
      case "rtl-css-logical-conv": {
        return input
          .replace(/margin-left\s*:/g, "margin-inline-start:")
          .replace(/margin-right\s*:/g, "margin-inline-end:")
          .replace(/padding-left\s*:/g, "padding-inline-start:")
          .replace(/padding-right\s*:/g, "padding-inline-end:")
          .replace(/border-left\s*:/g, "border-inline-start:")
          .replace(/border-right\s*:/g, "border-inline-end:")
          .replace(/text-align\s*:\s*left/g, "text-align: start")
          .replace(/text-align\s*:\s*right/g, "text-align: end");
      }
      case "hls-m3u8-master-gen": {
        const b = kv(input).base_url || "https://cdn.example.com/v";
        return `#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360\n${b}/360p.m3u8\n#EXT-X-STREAM-INF:BANDWIDTH=2800000,RESOLUTION=1280x720\n${b}/720p.m3u8\n#EXT-X-STREAM-INF:BANDWIDTH=5000000,RESOLUTION=1920x1080\n${b}/1080p.m3u8`;
      }
      case "webrtc-ice-turn-cfg": {
        const d = kv(input);
        return JSON.stringify({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: `turn:${d.turn_host || "turn.example.com:3478"}`, username: d.user || "u", credential: "<TURN_HMAC_SECRET>" }], iceCandidatePoolSize: 4 }, null, 2);
      }
      case "ffmpeg-command-builder": {
        const d = kv(input);
        return `ffmpeg -i "${d.input || "in.mov"}" -vf "scale='min(${d.width || 1920},iw)':-2" -c:v libx264 -preset slow -crf ${d.crf || 23} -c:a aac -b:a 128k -movflags +faststart output.mp4`;
      }
      case "exif-privacy-checklist": {
        const hex = input.replace(/\s+/g, "").toUpperCase();
        const SIGS = [["89504E47", "image/png"], ["FFD8FF", "image/jpeg"], ["25504446", "application/pdf"], ["504B0304", "application/zip"], ["0061736D", "application/wasm"]];
        const hit = SIGS.find(([p]) => hex.startsWith(p));
        return JSON.stringify({ hex_prefix: hex.slice(0, 16), detected_mime: hit ? hit[1] : "unknown/binary" }, null, 2);
      }
      case "http-problem-rfc9457": {
        const d = kv(input);
        return JSON.stringify({ type: "https://elnemer-ai.com/problems/error", title: d.title || "Bad Request", status: Number(d.status || 400), detail: d.detail || "", instance: d.instance || "/" }, null, 2);
      }
      case "json-rpc-batch-builder": {
        return JSON.stringify(input.split(/\r?\n/).filter(Boolean).map((m, i) => ({ jsonrpc: "2.0", id: i + 1, method: m.trim(), params: {} })), null, 2);
      }
      case "graphql-persisted-hash": {
        const norm = input.replace(/\s+/g, " ").trim();
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(norm));
        const sha = Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
        return JSON.stringify({ normalized_query: norm, sha256Hash: sha, apq_extensions: { persistedQuery: { version: 1, sha256Hash: sha } } }, null, 2);
      }
      case "webhook-retry-schedule": {
        const d = kv(input), base = Number(d.base_sec || 15), n = Math.min(12, Number(d.attempts || 6));
        const schedule = Array.from({ length: n }, (_, i) => ({ attempt: i + 1, delay_seconds: base * Math.pow(2, i) }));
        return JSON.stringify({ schedule }, null, 2);
      }
      case "git-bisect-run-script": {
        const d = kv(input);
        return `git bisect start ${d.bad || "HEAD"} ${d.good || "v1.0.0"}\ngit bisect run ${d.test_cmd || "pytest"}\ngit bisect reset`;
      }
      case "github-issue-form-yml": {
        const d = kv(input);
        return `name: ${d.name || "Bug Report"}\ndescription: Report a reproducible bug\nlabels: ["${d.label || "bug"}"]\nbody:\n  - type: textarea\n    id: repro\n    attributes:\n      label: Minimal Reproduction Steps\n    validations:\n      required: true`;
      }
      case "security-txt-rfc9116": {
        const d = kv(input);
        return `Contact: mailto:${d.email || "security@example.com"}\nExpires: ${d.expires || "2027-12-31T23:59:59Z"}\nPreferred-Languages: en, ar\nCanonical: ${d.domain || "https://example.com"}/.well-known/security.txt`;
      }
      case "ads-txt-app-ads-verif": {
        const d = kv(input), pub = (d.pub_id || "pub-6374003238265902").replace(/^ca-/, "");
        return `google.com, ${pub}, ${d.rel || "DIRECT"}, f08c47fec0942fa0`;
      }
      case "openapi-security-schemes": {
        return JSON.stringify({ components: { securitySchemes: { BearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }, ApiKeyHeader: { type: "apiKey", in: "header", name: "X-API-Key" } } } }, null, 2);
      }
      case "shell-strict-header": {
        const d = kv(input);
        return `#!/usr/bin/env bash\n# ${d.script_name || "script.sh"}\nset -Eeuo pipefail\ntrap 'echo "[ERROR] Line $LINENO failed" >&2' ERR\n\nlog() { printf '[%s] %s\\n' "$(date -u +%FT%TZ)" "$*"; }\nlog "Starting execution..."`;
      }
      case "system-capacity-backenv": {
        const d = kv(input), dau = Number(d.dau_millions || 1) * 1e6, act = Number(d.actions_per_user || 20), kb = Number(d.payload_kb || 2);
        const avgQps = (dau * act) / 86400;
        const dailyGb = (dau * act * kb) / 1048576;
        return JSON.stringify({ average_qps: Math.round(avgQps), peak_3x_qps: Math.round(avgQps * 3), daily_ingress_gb: Number(dailyGb.toFixed(2)), five_year_storage_tb: Number(((dailyGb * 365 * 5) / 1024).toFixed(2)) }, null, 2);
      }
      default:
        return _prevRun150(toolId, rawInput);
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};

// === Extension Pack: Tools #201 to #250 ===
Object.assign(window.TOOL_SAMPLES, {
  "duckdb-parquet-sql": "path=s3://datalake/events/*.parquet\nfilter=status = 'paid'\ngroup=country",
  "spark-partition-sizer": "shuffle_gb=120\ntarget_part_mb=128\ncores_per_exec=4",
  "snowflake-warehouse-calc": "size=MEDIUM\nhours_per_day=6\ndays=22\ncredit_usd=3.0",
  "bigquery-scan-cost": "raw_table_tb=8\ndaily_queries=50\npartition_pruning_pct=92",
  "dbt-model-schema-yml": "model=fct_orders\ncols=order_id:pk,customer_id:not_null,amount:not_null",
  "airflow-dag-scaffold": "dag_id=daily_revenue_rollup\nschedule=0 3 * * *",
  "avro-schema-from-json": '{\n  "event_id": "evt_1",\n  "user_id": 42,\n  "amount": 99.5,\n  "verified": true\n}',
  "parquet-compression-est": "csv_gb=50",
  "csv-column-stats": "12, 18, 25, 22, 30, 45, 19, 28, 95, 24",
  "sql-cte-refactor": "source_table=orders\nfilter=status = 'completed'\nmetric=SUM(total)",
  "wp-config-hardener": "elnemer-wp-production",
  "woocommerce-webhook-verif": 'secret=wc_wh_demo_key\n---\n{"id":501,"status":"processing"}',
  "shopify-liquid-snippet": "name=ElNeMeR Pro SDK\nprice=49.00\ncurrency=USD\nrating=4.9\nreviews=128",
  "hreflang-matrix-gen": "base=https://tools.elnemer-ai.com/dev/\nlangs=ar,en",
  "schema-breadcrumb-ld": "Home>https://elnemer-ai.com\nDevTools>https://tools.elnemer-ai.com/dev/",
  "schema-article-jsonld": "headline=Zero-Dependency Architecture in 2026\nauthor=Eng. Mahmoud Bek ElNemer\ndate=2026-12-07",
  "google-utm-campaign-gen": "url=https://tools.elnemer-ai.com/dev/\nsource=github\nmedium=readme\ncampaign=devtools_250",
  "rss-atom-feed-gen": "title=ElNeMeR Engineering Blog\nlink=https://elnemer-ai.com",
  "adsense-rpm-revenue-calc": "daily_pageviews=25000\nctr_pct=2.2\ncpc_usd=0.45",
  "core-web-vitals-budget": "lcp_ms=1850\ninp_ms=120\ncls=0.03",
  "sysctl-network-tuner": "profile=high_throughput_bbr",
  "logrotate-conf-builder": "log_path=/var/log/elnemer/*.log\nkeep_days=14",
  "ufw-iptables-builder": "ssh_port=22\nextra_ports=80,443",
  "fail2ban-jail-gen": "maxretry=5\nbantime=1h",
  "rsync-backup-command": "src=/var/www/app/\ndest=backup@10.0.0.5:/snapshots/app/",
  "tar-zstd-archive-cmd": "dir=project_folder\nout=release_backup.tar.zst",
  "systemd-journalctl-gen": "unit=nginx.service\nsince=1 hour ago",
  "tcp-bdp-window-calc": "bandwidth_mbps=1000\nrtt_ms=80",
  "dns-ttl-propagation": "domain=elnemer-ai.com\nold_ttl=3600",
  "mtu-mss-overhead-calc": "wan_mtu=1500\ntunnel=wireguard",
  "glsl-hlsl-color-vec": "#0284C7",
  "bezier-easing-css": "snappy_out",
  "aabb-collision-check": "0,0,100,100\n50,50,100,100",
  "lerp-remap-clamp-calc": "value=75\nin_min=0\nin_max=100\nout_min=16\nout_max=64",
  "elo-mmr-rating-calc": "rating_a=1600\nrating_b=1720\noutcome_a=1",
  "dice-binomial-prob": "drop_rate_pct=2.0\nattempts=50",
  "golden-ratio-type-scale": "base_px=16\nratio=1.25",
  "audio-bpm-delay-ms": "128",
  "vector-2d-3d-math": "3, 4, 0\n0, 0, 5",
  "fps-refresh-tear-calc": "width=3840\nheight=2160\nhz=120\nbpc=10",
  "json-schema-strict-openai": '{\n  "type": "object",\n  "properties": {\n    "summary": {"type": "string"},\n    "score": {"type": "number"}\n  }\n}',
  "anthropic-tool-use-xml": '{\n  "name": "get_weather",\n  "description": "Fetch forecast",\n  "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}\n}',
  "gemini-safety-config": "model=gemini-2.5-flash\ntemperature=0.2",
  "mcp-resources-uri-gen": "scheme=repo\nname=Architecture Docs\nmime=text/markdown",
  "rag-rrf-fusion-sim": "docA=1,4\ndocB=3,1\ndocC=2,5",
  "bleu-jaccard-similarity": "zero dependency developer tools in browser\n---\ninstant zero dependency browser tools for developers",
  "bpe-byte-fallback-insp": "أدوات المبرمجين الفورية | Instant Developer Tools",
  "agent-retry-budget-calc": "agents=4\nmax_turns=8\navg_tokens_turn=3500\nprice_per_m=1.25",
  "jsonl-batch-request-gen": "Summarize microservice SLA best practices\nExplain PostgreSQL B-Tree index selectivity",
  "openapi-to-mcp-tools": '{\n  "paths": {\n    "/users": { "get": { "operationId": "list_users", "summary": "List active users" } },\n    "/orders": { "post": { "operationId": "create_order", "summary": "Create customer order" } }\n  }\n}'
});

const _prevRun200 = window.runDevTool;
window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  const kv = txt => { const o = {}; txt.split(/\r?\n/).forEach(l => { const i = l.indexOf("="); if (i > 0) o[l.slice(0,i).trim()] = l.slice(i+1).trim(); }); return o; };
  try {
    switch (toolId) {
      case "duckdb-parquet-sql": {
        const d = kv(input);
        return `SELECT ${d.group || "category"}, COUNT(*) AS rows_cnt\nFROM read_parquet('${d.path || "data/*.parquet"}')\nWHERE ${d.filter || "1=1"}\nGROUP BY ALL\nORDER BY rows_cnt DESC;`;
      }
      case "spark-partition-sizer": {
        const d = kv(input), gb = Number(d.shuffle_gb || 100), mb = Number(d.target_part_mb || 128);
        const parts = Math.max(8, Math.ceil((gb * 1024) / mb));
        return JSON.stringify({ recommended_shuffle_partitions: parts, conf: `spark.conf.set("spark.sql.shuffle.partitions", "${parts}")` }, null, 2);
      }
      case "snowflake-warehouse-calc": {
        const d = kv(input), mult = { XSMALL: 1, SMALL: 2, MEDIUM: 4, LARGE: 8, XLARGE: 16 }[(d.size || "MEDIUM").toUpperCase()] || 4;
        const credits = mult * Number(d.hours_per_day || 6) * Number(d.days || 22);
        return JSON.stringify({ credits_per_hour: mult, monthly_credits: credits, estimated_usd: `$${(credits * Number(d.credit_usd || 3)).toFixed(2)}` }, null, 2);
      }
      case "bigquery-scan-cost": {
        const d = kv(input), tb = Number(d.raw_table_tb || 5), q = Number(d.daily_queries || 20), prune = Number(d.partition_pruning_pct || 90) / 100;
        const unpruned = tb * q * 30 * 6.25, pruned = unpruned * (1 - prune);
        return JSON.stringify({ monthly_unpartitioned_usd: `$${unpruned.toFixed(2)}`, monthly_partitioned_usd: `$${pruned.toFixed(2)}`, monthly_savings_usd: `$${(unpruned - pruned).toFixed(2)}` }, null, 2);
      }
      case "dbt-model-schema-yml": {
        const d = kv(input);
        const cols = (d.cols || "id:pk").split(",").map(c => {
          const [n, rule] = c.trim().split(":");
          const tests = rule === "pk" ? ["unique", "not_null"] : ["not_null"];
          return `      - name: ${n}\n        data_tests: [${tests.join(", ")}]`;
        });
        return `version: 2\nmodels:\n  - name: ${d.model || "my_model"}\n    columns:\n${cols.join("\n")}`;
      }
      case "airflow-dag-scaffold": {
        const d = kv(input);
        return `from datetime import datetime\nfrom airflow.decorators import dag, task\n\n@dag(dag_id="${d.dag_id || "pipeline"}", schedule="${d.schedule || "@daily"}", start_date=datetime(2026, 1, 1), catchup=False)\ndef pipeline():\n    @task(retries=2)\n    def extract():\n        return {"rows": 100}\n    extract()\n\npipeline()`;
      }
      case "avro-schema-from-json": {
        const obj = JSON.parse(input);
        const fields = Object.entries(obj).map(([k, v]) => ({ name: k, type: typeof v === "boolean" ? "boolean" : typeof v === "number" ? (Number.isInteger(v) ? "long" : "double") : "string" }));
        return JSON.stringify({ type: "record", name: "EventRecord", namespace: "com.elnemer.events", fields }, null, 2);
      }
      case "parquet-compression-est": {
        const gb = Number(kv(input).csv_gb || 50);
        return JSON.stringify({ raw_csv_gb: gb, estimated_parquet_zstd_gb: Number((gb * 0.18).toFixed(2)), storage_reduction_pct: "82%" }, null, 2);
      }
      case "csv-column-stats": {
        const nums = input.split(/[\s,;]+/).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b);
        const sum = nums.reduce((a, b) => a + b, 0), mean = sum / Math.max(1, nums.length);
        const mid = nums[Math.floor(nums.length / 2)] || 0;
        return JSON.stringify({ count: nums.length, min: nums[0], max: nums[nums.length - 1], sum, mean: Number(mean.toFixed(3)), median: mid }, null, 2);
      }
      case "sql-cte-refactor": {
        const d = kv(input);
        return `WITH filtered_rows AS (\n  SELECT *\n  FROM ${d.source_table || "events"}\n  WHERE ${d.filter || "1=1"}\n)\nSELECT ${d.metric || "COUNT(*)"} AS metric_value\nFROM filtered_rows;`;
      }
      case "wp-config-hardener": {
        const keys = ["AUTH_KEY","SECURE_AUTH_KEY","LOGGED_IN_KEY","NONCE_KEY","AUTH_SALT","SECURE_AUTH_SALT","LOGGED_IN_SALT","NONCE_SALT"];
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+";
        const salts = keys.map(k => {
          const r = crypto.getRandomValues(new Uint8Array(48));
          const s = Array.from(r, b => chars[b % chars.length]).join("");
          return `define('${k}', '${s}');`;
        });
        return [...salts, "", "define('DISALLOW_FILE_EDIT', true);", "define('FORCE_SSL_ADMIN', true);"].join("\n");
      }
      case "woocommerce-webhook-verif": {
        const [sec, body = ""] = input.split(/\n---\n/);
        const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(sec.replace(/^secret=/, "").trim()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
        const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(body)));
        let bin = ""; sig.forEach(b => bin += String.fromCharCode(b));
        return JSON.stringify({ base64_hmac_sha256: btoa(bin) }, null, 2);
      }
      case "shopify-liquid-snippet": {
        const d = kv(input);
        return JSON.stringify({ "@context": "https://schema.org/", "@type": "Product", name: d.name || "Item", aggregateRating: { "@type": "AggregateRating", ratingValue: d.rating || "4.9", reviewCount: d.reviews || "50" }, offers: { "@type": "Offer", priceCurrency: d.currency || "USD", price: d.price || "29.00", availability: "https://schema.org/InStock" } }, null, 2);
      }
      case "hreflang-matrix-gen": {
        const d = kv(input), b = d.base || "https://example.com/";
        const tags = (d.langs || "ar,en").split(",").map(l => `<link rel="alternate" hreflang="${l.trim()}" href="${b}?lang=${l.trim()}" />`);
        tags.push(`<link rel="alternate" hreflang="x-default" href="${b}" />`);
        return tags.join("\n");
      }
      case "schema-breadcrumb-ld": {
        const items = input.split(/\r?\n/).filter(l => l.includes(">")).map((l, i) => {
          const [name, item] = l.split(">");
          return { "@type": "ListItem", position: i + 1, name: name.trim(), item: item.trim() };
        });
        return JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items }, null, 2);
      }
      case "schema-article-jsonld": {
        const d = kv(input);
        return JSON.stringify({ "@context": "https://schema.org", "@type": "TechArticle", headline: d.headline || "Title", datePublished: d.date || "2026-12-07", author: { "@type": "Person", name: d.author || "Eng. Mahmoud Bek ElNemer" } }, null, 2);
      }
      case "google-utm-campaign-gen": {
        const d = kv(input), u = new URL(d.url || "https://elnemer-ai.com");
        if (d.source) u.searchParams.set("utm_source", d.source);
        if (d.medium) u.searchParams.set("utm_medium", d.medium);
        if (d.campaign) u.searchParams.set("utm_campaign", d.campaign);
        return u.toString();
      }
      case "rss-atom-feed-gen": {
        const d = kv(input);
        return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${d.title || "Feed"}</title>\n    <link>${d.link || "https://example.com"}</link>\n    <description>Official Syndication Feed</description>\n  </channel>\n</rss>`;
      }
      case "adsense-rpm-revenue-calc": {
        const d = kv(input), pv = Number(d.daily_pageviews || 10000), ctr = Number(d.ctr_pct || 2) / 100, cpc = Number(d.cpc_usd || 0.4);
        const daily = pv * ctr * cpc, rpm = (daily / Math.max(1, pv)) * 1000;
        return JSON.stringify({ page_rpm_usd: `$${rpm.toFixed(2)}`, daily_revenue_usd: `$${daily.toFixed(2)}`, monthly_revenue_usd: `$${(daily * 30).toFixed(2)}`, annual_revenue_usd: `$${(daily * 365).toFixed(2)}` }, null, 2);
      }
      case "core-web-vitals-budget": {
        const d = kv(input), lcp = Number(d.lcp_ms || 2000), inp = Number(d.inp_ms || 150), cls = Number(d.cls || 0.05);
        return JSON.stringify({ LCP: lcp <= 2500 ? "GOOD" : "NEEDS_WORK", INP: inp <= 200 ? "GOOD" : "NEEDS_WORK", CLS: cls <= 0.1 ? "GOOD" : "NEEDS_WORK", overall_cwv_pass: lcp <= 2500 && inp <= 200 && cls <= 0.1 }, null, 2);
      }
      case "sysctl-network-tuner":
        return `net.core.default_qdisc = fq\nnet.ipv4.tcp_congestion_control = bbr\nnet.core.somaxconn = 16384\nnet.ipv4.ip_local_port_range = 10240 65535`;
      case "logrotate-conf-builder": {
        const d = kv(input);
        return `${d.log_path || "/var/log/app/*.log"} {\n    daily\n    rotate ${d.keep_days || 14}\n    compress\n    delaycompress\n    missingok\n    notifempty\n    copytruncate\n}`;
      }
      case "ufw-iptables-builder": {
        const d = kv(input);
        return `ufw default deny incoming\nufw default allow outgoing\nufw limit ${d.ssh_port || 22}/tcp\n` + (d.extra_ports || "80,443").split(",").map(p => `ufw allow ${p.trim()}/tcp`).join("\n") + `\nufw --force enable`;
      }
      case "fail2ban-jail-gen": {
        const d = kv(input);
        return `[DEFAULT]\nbantime = ${d.bantime || "1h"}\nfindtime = 10m\nmaxretry = ${d.maxretry || 5}\n\n[sshd]\nenabled = true`;
      }
      case "rsync-backup-command": {
        const d = kv(input);
        return `rsync -avzP --delete --exclude='.git' --exclude='node_modules' "${d.src || "./"}" "${d.dest || "user@host:/backup/"}"`;
      }
      case "tar-zstd-archive-cmd": {
        const d = kv(input);
        return `# Create multi-threaded Zstd archive:\ntar -I 'zstd -T0 -9' -cvf ${d.out || "backup.tar.zst"} ${d.dir || "folder"}\n\n# Extract:\ntar --zstd -xvf ${d.out || "backup.tar.zst"}`;
      }
      case "systemd-journalctl-gen": {
        const d = kv(input);
        return `journalctl -u ${d.unit || "app.service"} --since "${d.since || "1 hour ago"}" -p err..warning --no-pager`;
      }
      case "tcp-bdp-window-calc": {
        const d = kv(input), bdpBytes = Math.round((Number(d.bandwidth_mbps || 1000) * 1e6 / 8) * (Number(d.rtt_ms || 50) / 1000));
        return JSON.stringify({ bdp_bytes: bdpBytes, recommended_tcp_rmem_max_mb: Number((bdpBytes / 1048576 * 2).toFixed(2)) }, null, 2);
      }
      case "dns-ttl-propagation": {
        const d = kv(input);
        return `1. 24h before migration: Lower ${d.domain || "domain"} TTL from ${d.old_ttl || 3600}s -> 60s.\n2. Wait ${(Number(d.old_ttl || 3600)/60)} minutes for old caches to expire.\n3. Switch A/AAAA record IP.\n4. Verify traffic & restore TTL to 3600s.`;
      }
      case "mtu-mss-overhead-calc": {
        const wan = Number(kv(input).wan_mtu || 1500), wgMtu = wan - 80;
        return JSON.stringify({ wan_mtu: wan, recommended_wireguard_mtu: wgMtu, tcp_mss_clamp: wgMtu - 40 }, null, 2);
      }
      case "glsl-hlsl-color-vec": {
        const c = input.replace("#", "").padEnd(6, "0");
        const [r, g, b] = [0, 2, 4].map(i => (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(4));
        return `// GLSL\nvec4(${r}, ${g}, ${b}, 1.0)\n\n// Unity HLSL\nfloat4(${r}f, ${g}f, ${b}f, 1.0f)`;
      }
      case "bezier-easing-css":
        return `transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;\n\n@media (prefers-reduced-motion: reduce) {\n  * { transition-duration: 0.01ms !important; }\n}`;
      case "aabb-collision-check": {
        const [a, b] = input.split(/\r?\n/).map(l => l.split(",").map(Number));
        const ix = Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]));
        const iy = Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
        const inter = ix * iy;
        return JSON.stringify({ colliding: inter > 0, intersection_area: inter }, null, 2);
      }
      case "lerp-remap-clamp-calc": {
        const d = kv(input), v = Number(d.value || 50), a1 = Number(d.in_min || 0), a2 = Number(d.in_max || 100), b1 = Number(d.out_min || 0), b2 = Number(d.out_max || 1);
        const t = (v - a1) / (a2 - a1 || 1);
        return JSON.stringify({ normalized_t: Number(t.toFixed(4)), remapped_value: Number((b1 + t * (b2 - b1)).toFixed(4)) }, null, 2);
      }
      case "elo-mmr-rating-calc": {
        const d = kv(input), ra = Number(d.rating_a || 1500), rb = Number(d.rating_b || 1500), s = Number(d.outcome_a ?? 1);
        const ea = 1 / (1 + Math.pow(10, (rb - ra) / 400));
        const delta = Math.round(32 * (s - ea));
        return JSON.stringify({ win_probability_a: `${(ea * 100).toFixed(1)}%`, delta_a: delta, new_rating_a: ra + delta, new_rating_b: rb - delta }, null, 2);
      }
      case "dice-binomial-prob": {
        const d = kv(input), p = Number(d.drop_rate_pct || 1) / 100, n = Number(d.attempts || 50);
        const atLeastOne = 1 - Math.pow(1 - p, n);
        return JSON.stringify({ attempts: n, probability_at_least_one: `${(atLeastOne * 100).toFixed(2)}%`, attempts_for_90pct_confidence: Math.ceil(Math.log(0.1) / Math.log(1 - p)) }, null, 2);
      }
      case "golden-ratio-type-scale": {
        const d = kv(input), base = Number(d.base_px || 16), r = Number(d.ratio || 1.25);
        return [-1, 0, 1, 2, 3, 4].map((exp, i) => `--font-step-${i}: ${(base * Math.pow(r, exp)).toFixed(2)}px;`).join("\n");
      }
      case "audio-bpm-delay-ms": {
        const bpm = Math.max(1, Number(input) || 120), q = 60000 / bpm;
        return JSON.stringify({ bpm, quarter_ms: Number(q.toFixed(2)), eighth_ms: Number((q / 2).toFixed(2)), sixteenth_ms: Number((q / 4).toFixed(2)), lfo_hz: Number((bpm / 60).toFixed(3)) }, null, 2);
      }
      case "vector-2d-3d-math": {
        const [a, b] = input.split(/\r?\n/).map(l => l.split(",").map(Number));
        const dot = a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
        const cross = [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
        return JSON.stringify({ length_a: Math.hypot(...a), dot_product: dot, cross_product: cross }, null, 2);
      }
      case "fps-refresh-tear-calc": {
        const d = kv(input), w = Number(d.width || 1920), h = Number(d.height || 1080), hz = Number(d.hz || 60), bpc = Number(d.bpc || 8);
        const gbps = (w * h * hz * bpc * 3) / 1e9;
        return JSON.stringify({ frame_time_ms: Number((1000 / hz).toFixed(2)), raw_video_gbps: Number(gbps.toFixed(2)) }, null, 2);
      }
      case "json-schema-strict-openai": {
        const enforce = s => {
          if (!s || typeof s !== "object") return s;
          const out = { ...s };
          if (out.type === "object" && out.properties) {
            out.additionalProperties = false;
            out.required = Object.keys(out.properties);
            out.properties = Object.fromEntries(Object.entries(out.properties).map(([k, v]) => [k, enforce(v)]));
          }
          return out;
        };
        return JSON.stringify(enforce(JSON.parse(input)), null, 2);
      }
      case "anthropic-tool-use-xml": {
        const fn = JSON.parse(input);
        return JSON.stringify({ anthropic_tool: { name: fn.name, description: fn.description, input_schema: fn.parameters }, mcp_tool: { name: fn.name, description: fn.description, inputSchema: fn.parameters } }, null, 2);
      }
      case "gemini-safety-config": {
        const d = kv(input);
        return `from google import genai\nfrom google.genai import types\n\nclient = genai.Client()\nresp = client.models.generate_content(\n    model="${d.model || "gemini-2.5-flash"}",\n    contents="Prompt",\n    config=types.GenerateContentConfig(temperature=${d.temperature || 0.2}, response_mime_type="application/json"),\n)`;
      }
      case "mcp-resources-uri-gen": {
        const d = kv(input);
        return JSON.stringify({ resources: [{ uri: `${d.scheme || "repo"}:///overview`, name: d.name || "Resource", mimeType: d.mime || "text/markdown" }] }, null, 2);
      }
      case "rag-rrf-fusion-sim": {
        const docs = Object.entries(kv(input)).map(([doc, r]) => {
          const ranks = r.split(",").map(Number);
          return { doc, rrf_score: Number(ranks.reduce((s, rk) => s + 1 / (60 + rk), 0).toFixed(6)) };
        }).sort((a, b) => b.rrf_score - a.rrf_score);
        return JSON.stringify(docs, null, 2);
      }
      case "bleu-jaccard-similarity": {
        const [a = "", b = ""] = input.split(/\n---\n/);
        const sa = new Set(a.toLowerCase().split(/\s+/).filter(Boolean)), sb = new Set(b.toLowerCase().split(/\s+/).filter(Boolean));
        const inter = [...sa].filter(x => sb.has(x)).length, union = new Set([...sa, ...sb]).size || 1;
        return JSON.stringify({ jaccard_similarity: Number((inter / union).toFixed(4)), shared_tokens: inter }, null, 2);
      }
      case "bpe-byte-fallback-insp": {
        const utf8 = new TextEncoder().encode(input).length;
        return JSON.stringify({ characters: input.length, utf8_bytes: utf8, bytes_per_char: Number((utf8 / Math.max(1, input.length)).toFixed(2)) }, null, 2);
      }
      case "agent-retry-budget-calc": {
        const d = kv(input);
        const totalTok = Number(d.agents || 4) * Number(d.max_turns || 8) * Number(d.avg_tokens_turn || 3000);
        const maxUsd = (totalTok / 1e6) * Number(d.price_per_m || 1.25);
        return JSON.stringify({ worst_case_tokens: totalTok, hard_ceiling_usd: `$${maxUsd.toFixed(4)}` }, null, 2);
      }
      case "jsonl-batch-request-gen": {
        return input.split(/\r?\n/).filter(Boolean).map((p, i) => JSON.stringify({ custom_id: `req-${i + 1}`, method: "POST", url: "/v1/chat/completions", body: { model: "gpt-4o-mini", messages: [{ role: "user", content: p }] } })).join("\n");
      }
      case "openapi-to-mcp-tools": {
        const spec = JSON.parse(input), tools = [];
        for (const [route, ops] of Object.entries(spec.paths || {})) {
          for (const [m, meta] of Object.entries(ops || {})) {
            tools.push({ name: meta.operationId || `${m}_${route.replace(/\W+/g, "_")}`, description: meta.summary || `${m.toUpperCase()} ${route}`, inputSchema: { type: "object", properties: {} } });
          }
        }
        return JSON.stringify({ tools }, null, 2);
      }
      default:
        return _prevRun200(toolId, rawInput);
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};

// ==================== WAVE 10 (v9.0.0): TOOLS #251-#300 ====================
Object.assign(window.TOOL_SAMPLES, {
  "zatca-qr-tlv-encoder": "seller=شركة حلول النمر الرقمية\nvat=300000000000003\ntime=2026-12-07T18:00:00Z\ntotal=1150.00\ntax=150.00",
  "zatca-qr-tlv-decoder": "AQpFbE5lbWVyIEFJAg8zMDAwMDAwMDAwMDAwMDMDFDIwMjYtMTItMDdUMTg6MDA6MDBaBAcxMTUwLjAwBQUxNTAuMDA=",
  "mena-iban-mod97-validator": "SA03 8000 0000 6080 1016 7519",
  "luhn-card-checksum-auditor": "4532015112830366",
  "vat-invoice-minor-units": "subtotal=1000.00\nrate=15\ncurrency=SAR",
  "zakat-nisab-ledger-calc": "cash=250000\nreceivables=50000\nliabilities=20000\ngold_gram_price=320",
  "iso20022-pain001-xml-gen": "msg_id=NEMER-2026-001\ndebtor=ElNemer Digital\niban=SA0380000000608010167519\namount=5000.00\ncurrency=SAR",
  "webhook-hmac-replay-guard": "timestamp=1796660000\ntolerance_sec=300\npayload={\"event\":\"invoice.paid\",\"id\":\"evt_01\"}",
  "currency-minor-unit-scaler": "amount=149.95\ncurrency=KWD",
  "hijri-gregorian-iso-mapper": "2026-12-07",
  "arabic-diacritics-stripper": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — مَوْسُوعَةُ النَّمِرِ الْعَالَمِيَّةُ",
  "arabic-tatweel-normalizer": "إِنَّ الذَّكـــاءَ الاصْطِنَاعِيَّ فِي مِصْرَ وَالسُّعُودِيَّةِ يتطوّرُ سريعاً",
  "arabic-buckwalter-translit": "محمود النمر للحلول الرقمية",
  "arabic-numerals-converter": "طلب رقم ٢٠٢٦/٩٨٧ بقيمة ١٤٥٠.٧٥ ج.م",
  "rtl-bidi-isolate-wrapper": "تم دمج PR #486 في مستودع Hexagon/croner بنجاح",
  "gettext-po-to-json-i18n": "msgid \"welcome_title\"\nmsgstr \"مرحباً بك في استوديو النمر\"\n\nmsgid \"save_btn\"\nmsgstr \"حفظ التعديلات\"",
  "arb-flutter-l10n-validator": "{\"@@locale\":\"ar\",\"helloUser\":\"أهلاً {username}\",\"@helloUser\":{\"placeholders\":{\"username\":{\"type\":\"String\"}}}}",
  "arabic-seo-slug-generator": "أفضل 10 أدوات الذكاء الاصطناعي للمبرمجين 2026!",
  "oauth2-pkce-challenge-gen": "verifier_seed=elnemer-oauth2-pkce-demo-verifier-2026-secure-random",
  "webauthn-relying-party-cfg": "rp_id=elnemer-ai.com\nrp_name=ElNemer Digital\nchallenge=dGVzdC1jaGFsbGVuZ2UtMjAyNg",
  "jwks-rsa-keyset-linter": "{\"keys\":[{\"kty\":\"RSA\",\"kid\":\"2026-key-1\",\"use\":\"sig\",\"alg\":\"RS256\",\"n\":\"0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbISD08qNLyrdkt-bFTWhAI4vMQFh6WeZu0fM4lFd2NcRwr3XPksINHaQ-G_xBniIqbw0Ls1jF44-csFCur-kEgU8awapJzKnqDKgw\",\"e\":\"AQAB\"}]}",
  "totp-otpauth-uri-builder": "issuer=ElNeMeR Cloud\naccount=admin@elnemer-ai.com\nsecret=JBSWY3DPEHPK3PXP\ndigits=6\nperiod=30",
  "security-txt-rfc9116-gen": "contact=mailto:security@elnemer-ai.com\nexpires=2027-12-31T23:59:59Z\nlang=ar,en\ncanonical=https://elnemer-ai.com/.well-known/security.txt",
  "subresource-integrity-sri": "console.log('ElNeMeR Verified Script v9.0.0');",
  "cors-header-matrix-tester": "origin=https://app.elnemer-ai.com\nallow_origin=https://app.elnemer-ai.com\ncredentials=true\nmethod=POST",
  "cookie-security-flags-audit": "Set-Cookie: __Host-sid=abc123xyz; Path=/; Secure; HttpOnly; SameSite=Lax",
  "json-to-protobuf-proto3": "{\"id\":101,\"email\":\"eng@elnemer-ai.com\",\"is_verified\":true,\"tags\":[\"ai\",\"cloud\"]}",
  "json-to-graphql-sdl": "{\"id\":\"usr_1\",\"name\":\"Mahmoud\",\"points\":3000,\"active\":true}",
  "csv-to-markdown-table": "Tool,Stars,Language\nelnemer-devtools,120,Python\ncreate-elnemer-stack,85,Node.js",
  "csv-to-sql-insert-batch": "id,name,role\n1,Mahmoud,Architect\n2,Ahmed,Engineer",
  "ndjson-log-aggregator": "{\"level\":\"info\",\"ms\":24}\n{\"level\":\"error\",\"ms\":410}\n{\"level\":\"info\",\"ms\":31}",
  "toml-to-json-parser": "[package]\nname = \"elnemer-core\"\nversion = \"9.0.0\"\nedition = \"2021\"",
  "env-to-k8s-secret-manifest": "APP_ENV=production\nLOG_LEVEL=info\nAPI_TIMEOUT_MS=5000",
  "har-network-waterfall-sum": "{\"log\":{\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://api.example.com/users\"},\"time\":340,\"response\":{\"status\":200,\"bodySize\":18400}},{\"request\":{\"method\":\"POST\",\"url\":\"https://api.example.com/report\"},\"time\":920,\"response\":{\"status\":201,\"bodySize\":2100}}]}}",
  "k8s-networkpolicy-zero-trust": "namespace=production\napp=payments-api\nallow_from_app=api-gateway\nport=8080",
  "k8s-hpa-autoscaler-yaml": "name=web-api\nnamespace=prod\nmin=2\nmax=20\ncpu_pct=70",
  "helm-values-schema-gen": "replicaCount=3\nimageTag=v9.0.0\nenableMetrics=true",
  "systemd-timer-cron-builder": "name=elnemer-backup\ncmd=/usr/local/bin/backup.sh\ncalendar=*-*-* 03:00:00\nuser=www-data",
  "logrotate-conf-generator": "path=/var/log/myapp/*.log\nrotate=14\nsize=50M",
  "wireguard-peer-config-gen": "endpoint=vpn.example.com:51820\nsubnet=10.88.0.1/24\npeer_ip=10.88.0.2/32",
  "cloudflare-wrangler-toml-gen": "name=elnemer-edge-api\nd1_db=prod_db\nkv_ns=CACHE_KV",
  "github-dependabot-yml-gen": "ecosystems=npm,pip,docker,github-actions\nschedule=weekly",
  "rag-chunk-overlap-simulator": "ElNeMeR Global Cloud Encyclopedia spans 7,000,000 volumes across 78 languages with Dual SHA-256 and Merkle verification for open-access scientific knowledge.",
  "mcp-claude-desktop-cfg-gen": "name=elnemer-devtools\ncommand=npx\nargs=-y,elnemer-ai-rules",
  "llm-latency-ttft-tps-calc": "ttft_ms=320\ntps=85\noutput_tokens=600",
  "vector-hnsw-ram-estimator": "vectors=1000000\ndims=1536\nm_links=16\nquantization=fp16",
  "cosine-dot-product-calc": "[0.12, 0.85, -0.34, 0.41]\n[0.15, 0.81, -0.29, 0.44]",
  "jsonl-fine-tune-validator": "{\"messages\":[{\"role\":\"system\",\"content\":\"You are helpful.\"},{\"role\":\"user\",\"content\":\"Hi\"},{\"role\":\"assistant\",\"content\":\"Hello!\"}]}",
  "prompt-template-var-linter": "You are reviewing {{repo_name}} in {{language}}. Focus on {{focus_area}} and return JSON.",
  "agent-tool-schema-minifier": "{\"name\":\"search_docs\",\"description\":\"Search technical documentation\",\"parameters\":{\"type\":\"object\",\"properties\":{\"query\":{\"type\":\"string\",\"description\":\"The search query string to execute against the index\"}},\"required\":[\"query\"]}}"
});
const _prevRun250 = window.runDevTool;
window.runDevTool = async function(toolId, rawInput) {
  const input = String(rawInput || '').trim();
  const kv = (txt) => Object.fromEntries(txt.split(/\r?\n/).map(l => l.split('=')).filter(p => p.length >= 2).map(p => [p[0].trim(), p.slice(1).join('=').trim()]));
  const bytesToB64 = (u8) => {
    if (typeof Buffer !== 'undefined') return Buffer.from(u8).toString('base64');
    let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s);
  };
  const b64ToBytes = (b64) => {
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
    const bin = atob(b64); const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8;
  };
  try {
    switch (toolId) {
      case 'zatca-qr-tlv-encoder': {
        const d = kv(input);
        const fields = [[1, d.seller || 'ElNemer'], [2, d.vat || '300000000000003'], [3, d.time || '2026-12-07T18:00:00Z'], [4, d.total || '115.00'], [5, d.tax || '15.00']];
        const enc = new TextEncoder();
        const parts = [];
        let totalLen = 0;
        for (const [tag, val] of fields) {
          const vb = enc.encode(val);
          parts.push(new Uint8Array([tag, vb.length]), vb);
          totalLen += 2 + vb.length;
        }
        const merged = new Uint8Array(totalLen);
        let off = 0;
        for (const p of parts) { merged.set(p, off); off += p.length; }
        return JSON.stringify({ zatca_tlv_base64: bytesToB64(merged), byte_length: totalLen, fields: Object.fromEntries(fields) }, null, 2);
      }
      case 'zatca-qr-tlv-decoder': {
        const u8 = b64ToBytes(input);
        const dec = new TextDecoder();
        const names = { 1: 'seller_name', 2: 'vat_registration', 3: 'invoice_timestamp', 4: 'invoice_total', 5: 'vat_total' };
        const out = {};
        let i = 0;
        while (i + 2 <= u8.length) {
          const tag = u8[i], len = u8[i + 1]; i += 2;
          out[names[tag] || `tag_${tag}`] = dec.decode(u8.slice(i, i + len));
          i += len;
        }
        return JSON.stringify(out, null, 2);
      }
      case 'mena-iban-mod97-validator': {
        const clean = input.replace(/\s+/g, '').toUpperCase();
        const lens = { SA: 24, EG: 29, AE: 23, KW: 30, QA: 29, BH: 22, JO: 30, DE: 22, GB: 22, FR: 27 };
        const cc = clean.slice(0, 2);
        const rearr = clean.slice(4) + clean.slice(0, 4);
        let num = '';
        for (const c of rearr) { const k = c.charCodeAt(0); num += (k >= 65 && k <= 90) ? String(k - 55) : c; }
        let rem = 0n;
        for (let i = 0; i < num.length; i += 9) rem = BigInt(String(rem) + num.slice(i, i + 9)) % 97n;
        const lenOk = !lens[cc] || lens[cc] === clean.length;
        return JSON.stringify({ iban: clean.replace(/(.{4})/g, '$1 ').trim(), country: cc, length: clean.length, expected_length: lens[cc] || 'standard', mod97_valid: rem === 1n && lenOk }, null, 2);
      }
      case 'luhn-card-checksum-auditor': {
        const digits = input.replace(/\D/g, '');
        let sum = 0, alt = false;
        for (let i = digits.length - 1; i >= 0; i--) {
          let n = Number(digits[i]);
          if (alt) { n *= 2; if (n > 9) n -= 9; }
          sum += n; alt = !alt;
        }
        const net = digits.startsWith('4') ? 'Visa' : /^5[1-5]/.test(digits) ? 'Mastercard' : /^3[47]/.test(digits) ? 'Amex' : 'Card';
        return JSON.stringify({ network: net, length: digits.length, masked: digits.slice(0, 6) + '******' + digits.slice(-4), luhn_valid: digits.length >= 13 && sum % 10 === 0 }, null, 2);
      }
      case 'vat-invoice-minor-units': {
        const d = kv(input);
        const subMinor = Math.round(Number(d.subtotal || 100) * 100);
        const rateBp = Math.round(Number(d.rate || 15) * 100);
        const vatMinor = Math.round((subMinor * rateBp) / 10000);
        const totMinor = subMinor + vatMinor;
        return JSON.stringify({ currency: d.currency || 'SAR', subtotal_minor: subMinor, vat_minor: vatMinor, total_minor: totMinor, formatted_total: `${(totMinor / 100).toFixed(2)} ${d.currency || 'SAR'}` }, null, 2);
      }
      case 'zakat-nisab-ledger-calc': {
        const d = kv(input);
        const net = Number(d.cash || 0) + Number(d.receivables || 0) - Number(d.liabilities || 0);
        const nisab = 85 * Number(d.gold_gram_price || 300);
        const eligible = net >= nisab;
        return JSON.stringify({ net_zakatable_wealth: net, gold_85g_nisab: nisab, zakat_due_hijri_2_5pct: eligible ? Number((net * 0.025).toFixed(2)) : 0, zakat_due_gregorian_2_577pct: eligible ? Number((net * 0.02577).toFixed(2)) : 0 }, null, 2);
      }
      case 'iso20022-pain001-xml-gen': {
        const d = kv(input);
        return `<?xml version="1.0" encoding="UTF-8"?>\n<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.09">\n  <CstmrCdtTrfInitn>\n    <GrpHdr><MsgId>${d.msg_id || 'MSG-1'}</MsgId><NbOfTxs>1</NbOfTxs></GrpHdr>\n    <PmtInf><Dbtr><Nm>${d.debtor || 'Corp'}</Nm></Dbtr><DbtrAcct><Id><IBAN>${d.iban || ''}</IBAN></Id></DbtrAcct><Amt><InstdAmt Ccy="${d.currency || 'SAR'}">${d.amount || '100.00'}</InstdAmt></Amt></PmtInf>\n  </CstmrCdtTrfInitn>\n</Document>`;
      }
      case 'webhook-hmac-replay-guard': {
        const d = kv(input);
        const nowSec = Math.floor(Date.now() / 1000);
        const skew = Math.abs(nowSec - Number(d.timestamp || nowSec));
        const tol = Number(d.tolerance_sec || 300);
        return JSON.stringify({ timestamp: Number(d.timestamp), tolerance_sec: tol, clock_skew_sec: skew, replay_window_safe: skew <= tol, canonical_signing_input: `${d.timestamp}.${d.payload || '{}'}` }, null, 2);
      }
      case 'currency-minor-unit-scaler': {
        const d = kv(input);
        const expMap = { KWD: 3, BHD: 3, OMR: 3, JOD: 3, JPY: 0, SAR: 2, EGP: 2, AED: 2, USD: 2, EUR: 2 };
        const cur = (d.currency || 'USD').toUpperCase();
        const exp = expMap[cur] ?? 2;
        const minor = Math.round(Number(d.amount || 0) * (10 ** exp));
        return JSON.stringify({ currency: cur, decimals: exp, major_amount: Number(d.amount || 0), integer_minor_units: minor }, null, 2);
      }
      case 'hijri-gregorian-iso-mapper': {
        const dt = new Date(input || '2026-12-07');
        const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { dateStyle: 'full' }).format(dt);
        const hijriEn = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { year: 'numeric', month: 'long', day: 'numeric' }).format(dt);
        return JSON.stringify({ iso_gregorian: dt.toISOString().slice(0, 10), umm_al_qura_ar: hijri, umm_al_qura_en: hijriEn }, null, 2);
      }
      case 'arabic-diacritics-stripper':
        return input.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
      case 'arabic-tatweel-normalizer':
        return input.replace(/\u0640/g, '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[\u064B-\u065F]/g, '');
      case 'arabic-buckwalter-translit': {
        const map = {'ا':'a','أ':'a','إ':'i','آ':'aa','ب':'b','ت':'t','ث':'th','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','ة':'a','و':'w','ي':'y','ى':'a','ء':'','ئ':'y','ؤ':'w'};
        return [...input].map(c => map[c] !== undefined ? map[c] : c).join('');
      }
      case 'arabic-numerals-converter': {
        const e2w = input.replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
        const w2e = e2w.replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
        return JSON.stringify({ western_digits: e2w, eastern_arabic_digits: w2e }, null, 2);
      }
      case 'rtl-bidi-isolate-wrapper':
        return input.replace(/([A-Za-z0-9_./#:-]+[A-Za-z0-9])/g, '\u2066$1\u2069');
      case 'gettext-po-to-json-i18n': {
        const out = {};
        const rx = /msgid\s+"([^"]+)"\s+msgstr\s+"([^"]*)"/g;
        let m; while ((m = rx.exec(input)) !== null) out[m[1]] = m[2];
        return JSON.stringify(out, null, 2);
      }
      case 'arb-flutter-l10n-validator': {
        const obj = JSON.parse(input);
        const keys = Object.keys(obj).filter(k => !k.startsWith('@'));
        const report = keys.map(k => {
          const vars = [...String(obj[k]).matchAll(/\{(\w+)\}/g)].map(m => m[1]);
          const declared = Object.keys(obj[`@${k}`]?.placeholders || {});
          return { key: k, template_vars: vars, declared_placeholders: declared, synced: vars.every(v => declared.includes(v)) };
        });
        return JSON.stringify({ locale: obj['@@locale'] || 'unknown', entries: report }, null, 2);
      }
      case 'arabic-seo-slug-generator': {
        const arSlug = input.trim().toLowerCase().replace(/[^\u0621-\u064Aa-z0-9\s-]/g, '').replace(/\s+/g, '-');
        return JSON.stringify({ utf8_arabic_slug: arSlug, url_encoded: encodeURIComponent(arSlug) }, null, 2);
      }
      case 'oauth2-pkce-challenge-gen': {
        const seed = (kv(input).verifier_seed || input || 'elnemer-pkce-seed-2026').padEnd(43, 'x').slice(0, 64);
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(seed));
        const chal = bytesToB64(new Uint8Array(buf)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        return JSON.stringify({ code_challenge_method: 'S256', code_verifier: seed, code_challenge: chal }, null, 2);
      }
      case 'webauthn-relying-party-cfg': {
        const d = kv(input);
        return JSON.stringify({ publicKey: { rp: { id: d.rp_id || 'example.com', name: d.rp_name || 'App' }, challenge: d.challenge || 'Y2hhbGxlbmdl', pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], userVerification: 'preferred', timeout: 60000 } }, null, 2);
      }
      case 'jwks-rsa-keyset-linter': {
        const jwks = JSON.parse(input);
        const audits = (jwks.keys || []).map(k => ({ kid: k.kid || 'MISSING_KID', kty: k.kty, alg: k.alg || 'UNPINNED_ALG', has_private_leak: Boolean(k.d || k.p || k.q), status: (k.d ? 'CRITICAL_PRIVATE_KEY_LEAK' : 'PUBLIC_SAFE') }));
        return JSON.stringify({ key_count: audits.length, audits }, null, 2);
      }
      case 'totp-otpauth-uri-builder': {
        const d = kv(input);
        const iss = encodeURIComponent(d.issuer || 'ElNeMeR');
        const acc = encodeURIComponent(d.account || 'user@example.com');
        return `otpauth://totp/${iss}:${acc}?secret=${d.secret || 'JBSWY3DPEHPK3PXP'}&issuer=${iss}&algorithm=SHA1&digits=${d.digits || 6}&period=${d.period || 30}`;
      }
      case 'security-txt-rfc9116-gen': {
        const d = kv(input);
        return `Contact: ${d.contact || 'mailto:security@example.com'}\nExpires: ${d.expires || '2027-12-31T23:59:59Z'}\nPreferred-Languages: ${d.lang || 'en, ar'}\nCanonical: ${d.canonical || 'https://example.com/.well-known/security.txt'}`;
      }
      case 'subresource-integrity-sri': {
        const buf = await crypto.subtle.digest('SHA-384', new TextEncoder().encode(input));
        const h = `sha384-${bytesToB64(new Uint8Array(buf))}`;
        return JSON.stringify({ integrity: h, html_tag: `<script src="https://cdn.example.com/app.min.js" integrity="${h}" crossorigin="anonymous"></script>` }, null, 2);
      }
      case 'cors-header-matrix-tester': {
        const d = kv(input);
        const cred = d.credentials === 'true';
        const wild = d.allow_origin === '*';
        const valid = !(cred && wild) && (wild || d.origin === d.allow_origin);
        return JSON.stringify({ browser_allows_response: valid, warning: (cred && wild) ? 'Wildcard * forbidden when Access-Control-Allow-Credentials is true' : 'Clean CORS configuration' }, null, 2);
      }
      case 'cookie-security-flags-audit': {
        const low = input.toLowerCase();
        return JSON.stringify({ secure: low.includes('secure'), http_only: low.includes('httponly'), same_site: (low.match(/samesite=(\w+)/) || [null, 'missing'])[1], host_prefix_locked: input.includes('__Host-') }, null, 2);
      }
      case 'json-to-protobuf-proto3': {
        const obj = JSON.parse(input);
        const fields = Object.entries(obj).map(([k, v], i) => {
          const t = Array.isArray(v) ? 'repeated string' : typeof v === 'boolean' ? 'bool' : typeof v === 'number' ? (Number.isInteger(v) ? 'int64' : 'double') : 'string';
          return `  ${t} ${k} = ${i + 1};`;
        }).join('\n');
        return `syntax = "proto3";\npackage elnemer.v1;\n\nmessage GeneratedPayload {\n${fields}\n}`;
      }
      case 'json-to-graphql-sdl': {
        const obj = JSON.parse(input);
        const fields = Object.entries(obj).map(([k, v]) => `  ${k}: ${typeof v === 'boolean' ? 'Boolean!' : typeof v === 'number' ? (Number.isInteger(v) ? 'Int!' : 'Float!') : 'String!'}`).join('\n');
        return `type GeneratedEntity {\n${fields}\n}`;
      }
      case 'csv-to-markdown-table': {
        const rows = input.split(/\r?\n/).filter(Boolean).map(r => r.split(','));
        const hdr = `| ${rows[0].join(' | ')} |`;
        const sep = `| ${rows[0].map(() => '---').join(' | ')} |`;
        const body = rows.slice(1).map(r => `| ${r.join(' | ')} |`).join('\n');
        return [hdr, sep, body].join('\n');
      }
      case 'csv-to-sql-insert-batch': {
        const rows = input.split(/\r?\n/).filter(Boolean).map(r => r.split(','));
        const cols = rows[0].join(', ');
        const vals = rows.slice(1).map(r => `(${r.map(v => /^\d+$/.test(v.trim()) ? v.trim() : `'${v.trim().replace(/'/g, "''")}'`).join(', ')})`).join(',\n  ');
        return `INSERT INTO target_table (${cols})\nVALUES\n  ${vals};`;
      }
      case 'ndjson-log-aggregator': {
        const items = input.split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l));
        const counts = {}; let lat = 0;
        for (const it of items) { counts[it.level || 'unknown'] = (counts[it.level || 'unknown'] || 0) + 1; lat += Number(it.ms || 0); }
        return JSON.stringify({ total_events: items.length, levels: counts, avg_latency_ms: Number((lat / Math.max(1, items.length)).toFixed(2)) }, null, 2);
      }
      case 'toml-to-json-parser': {
        const out = {}; let sec = out;
        for (const line of input.split(/\r?\n/)) {
          const t = line.trim(); if (!t || t.startsWith('#')) continue;
          if (t.startsWith('[') && t.endsWith(']')) { const k = t.slice(1, -1); out[k] = {}; sec = out[k]; }
          else if (t.includes('=')) { const [k, ...r] = t.split('='); sec[k.trim()] = r.join('=').trim().replace(/^"|"$/g, ''); }
        }
        return JSON.stringify(out, null, 2);
      }
      case 'env-to-k8s-secret-manifest': {
        const d = kv(input);
        const dataLines = Object.entries(d).map(([k, v]) => `  ${k}: "${v}"`).join('\n');
        return `apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-env-config\ndata:\n${dataLines}`;
      }
      case 'har-network-waterfall-sum': {
        const har = JSON.parse(input);
        const entries = (har.log?.entries || []).map(e => ({ method: e.request.method, url: e.request.url, status: e.response.status, time_ms: e.time, bytes: e.response.bodySize })).sort((a, b) => b.time_ms - a.time_ms);
        return JSON.stringify({ slowest_requests: entries }, null, 2);
      }
      case 'k8s-networkpolicy-zero-trust': {
        const d = kv(input);
        return `apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: ${d.app || 'api'}-zero-trust\n  namespace: ${d.namespace || 'default'}\nspec:\n  podSelector:\n    matchLabels: { app: ${d.app || 'api'} }\n  policyTypes: [Ingress, Egress]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels: { app: ${d.allow_from_app || 'gateway'} }\n      ports:\n        - protocol: TCP\n          port: ${d.port || 8080}`;
      }
      case 'k8s-hpa-autoscaler-yaml': {
        const d = kv(input);
        return `apiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: ${d.name || 'app'}-hpa\n  namespace: ${d.namespace || 'prod'}\nspec:\n  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: ${d.name || 'app'} }\n  minReplicas: ${d.min || 2}\n  maxReplicas: ${d.max || 15}\n  metrics:\n    - type: Resource\n      resource: { name: cpu, target: { type: Utilization, averageUtilization: ${d.cpu_pct || 70} } }`;
      }
      case 'helm-values-schema-gen': {
        const d = kv(input);
        const props = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, { type: v === 'true' || v === 'false' ? 'boolean' : /^\d+$/.test(v) ? 'integer' : 'string' }]));
        return JSON.stringify({ $schema: 'https://json-schema.org/draft-07/schema#', type: 'object', properties: props, required: Object.keys(props) }, null, 2);
      }
      case 'systemd-timer-cron-builder': {
        const d = kv(input);
        return `# /etc/systemd/system/${d.name || 'job'}.service\n[Unit]\nDescription=${d.name || 'job'} task\n[Service]\nType=oneshot\nUser=${d.user || 'root'}\nExecStart=${d.cmd || '/bin/true'}\n\n# /etc/systemd/system/${d.name || 'job'}.timer\n[Timer]\nOnCalendar=${d.calendar || 'daily'}\nPersistent=true\n[Install]\nWantedBy=timers.target`;
      }
      case 'logrotate-conf-generator': {
        const d = kv(input);
        return `${d.path || '/var/log/app/*.log'} {\n  daily\n  rotate ${d.rotate || 14}\n  size ${d.size || '50M'}\n  compress\n  delaycompress\n  missingok\n  notifempty\n  copytruncate\n}`;
      }
      case 'wireguard-peer-config-gen': {
        const d = kv(input);
        return `[Interface]\nAddress = ${d.peer_ip || '10.88.0.2/32'}\nPrivateKey = <CLIENT_PRIVATE_KEY>\nDNS = 1.1.1.1\n\n[Peer]\nPublicKey = <SERVER_PUBLIC_KEY>\nEndpoint = ${d.endpoint || 'vpn.example.com:51820'}\nAllowedIPs = ${d.subnet || '10.88.0.0/24'}\nPersistentKeepalive = 25`;
      }
      case 'cloudflare-wrangler-toml-gen': {
        const d = kv(input);
        return `name = "${d.name || 'edge-worker'}"\nmain = "src/index.ts"\ncompatibility_date = "2026-12-01"\n\n[[kv_namespaces]]\nbinding = "${d.kv_ns || 'CACHE'}"\nid = "00000000000000000000000000000000"`;
      }
      case 'github-dependabot-yml-gen': {
        const d = kv(input);
        const ecos = (d.ecosystems || 'npm').split(',').map(e => `  - package-ecosystem: "${e.trim()}"\n    directory: "/"\n    schedule:\n      interval: "${d.schedule || 'weekly'}"`).join('\n');
        return `version: 2\nupdates:\n${ecos}`;
      }
      case 'rag-chunk-overlap-simulator': {
        const words = input.split(/\s+/).filter(Boolean);
        const size = 10, overlap = 3, chunks = [];
        for (let i = 0; i < words.length; i += (size - overlap)) {
          chunks.push(words.slice(i, i + size).join(' '));
          if (i + size >= words.length) break;
        }
        return JSON.stringify({ total_words: words.length, chunk_count: chunks.length, chunks }, null, 2);
      }
      case 'mcp-claude-desktop-cfg-gen': {
        const d = kv(input);
        return JSON.stringify({ mcpServers: { [d.name || 'elnemer']: { command: d.command || 'npx', args: (d.args || '').split(',').filter(Boolean) } } }, null, 2);
      }
      case 'llm-latency-ttft-tps-calc': {
        const d = kv(input);
        const ttft = Number(d.ttft_ms || 300), tps = Number(d.tps || 80), out = Number(d.output_tokens || 500);
        const totalMs = Math.round(ttft + (out / Math.max(1, tps)) * 1000);
        return JSON.stringify({ ttft_ms: ttft, generation_ms: totalMs - ttft, total_end_to_end_ms: totalMs, words_per_minute_equiv: Math.round(tps * 0.75 * 60) }, null, 2);
      }
      case 'vector-hnsw-ram-estimator': {
        const d = kv(input);
        const n = Number(d.vectors || 1e6), dims = Number(d.dims || 1536), m = Number(d.m_links || 16);
        const bPerDim = d.quantization === 'int8' ? 1 : d.quantization === 'fp16' ? 2 : 4;
        const vecGb = (n * dims * bPerDim) / (1024 ** 3);
        const graphGb = (n * m * 2 * 4) / (1024 ** 3);
        return JSON.stringify({ raw_vectors_gb: Number(vecGb.toFixed(2)), hnsw_graph_overhead_gb: Number(graphGb.toFixed(2)), recommended_ram_gb: Math.ceil((vecGb + graphGb) * 1.25) }, null, 2);
      }
      case 'cosine-dot-product-calc': {
        const [a, b] = input.split(/\r?\n/).map(l => JSON.parse(l));
        const dot = a.reduce((s, v, i) => s + v * b[i], 0);
        const na = Math.hypot(...a), nb = Math.hypot(...b);
        const l2 = Math.hypot(...a.map((v, i) => v - b[i]));
        return JSON.stringify({ dot_product: Number(dot.toFixed(6)), cosine_similarity: Number((dot / (na * nb)).toFixed(6)), euclidean_l2_distance: Number(l2.toFixed(6)) }, null, 2);
      }
      case 'jsonl-fine-tune-validator': {
        const rows = input.split(/\r?\n/).filter(Boolean).map((l, idx) => {
          const o = JSON.parse(l);
          const roles = (o.messages || []).map(m => m.role);
          return { line: idx + 1, turns: roles.length, has_assistant_target: roles.includes('assistant') };
        });
        return JSON.stringify({ valid_jsonl: rows.every(r => r.has_assistant_target), samples: rows }, null, 2);
      }
      case 'prompt-template-var-linter': {
        const vars = [...new Set([...input.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map(m => m[1]))];
        const openCnt = (input.match(/\{\{/g) || []).length, closeCnt = (input.match(/\}\}/g) || []).length;
        return JSON.stringify({ extracted_variables: vars, balanced_braces: openCnt === closeCnt }, null, 2);
      }
      case 'agent-tool-schema-minifier': {
        const s = JSON.parse(input);
        const compact = JSON.stringify(s);
        if (s.parameters?.properties) {
          for (const v of Object.values(s.parameters.properties)) {
            if (v.description && v.description.length > 36) v.description = v.description.slice(0, 34).trim();
          }
        }
        const min = JSON.stringify(s);
        return JSON.stringify({ before_chars: compact.length, after_chars: min.length, minified_schema: JSON.parse(min) }, null, 2);
      }
      default:
        return _prevRun250(toolId, rawInput);
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};
