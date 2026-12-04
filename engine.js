// ElNeMeR Live In-Browser Developer Tools Engine (Zero Server Latency, 100% Client-Side)
const SAMPLES = {
  "json-to-types": '{\n  "user_id": 1042,\n  "username": "elnemer",\n  "is_verified": true,\n  "balance": 249.75,\n  "roles": ["architect", "admin"]\n}',
  "jwt-debugger": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTAwMSIsIm5hbWUiOiJFbmcuIE1haG1vdWQgRWxOZW1lciIsInJvbGUiOiJhZG1pbiIsImV4cCI6MTk5OTk5OTk5OX0.signature_demo",
  "curl-translator": 'curl -X POST https://api.elnemer-ai.com/v1/agents -H "Authorization: Bearer sk_test_99" -H "Content-Type: application/json" -d \'{"model":"nemer-pro","stream":false}\'',
  "sql-advisor": "SELECT * FROM transactions WHERE account_id = 402 AND status = 'settled' ORDER BY created_at DESC",
  "uuid-ulid-gen": "10",
  "llm-token-calc": "You are an autonomous software architect. Analyze the following distributed microservice architecture and propose deterministic caching, rate-limiting, and SQL indexing optimizations.",
  "env-doctor": "PORT=8080\nNODE_ENV=production\nDATABASE_URL=postgres://app:superSecretPass@db.internal:5432/prod\nAPI_SECRET_KEY=demo_live_token_example_998877",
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
  "graphql-guard": "query GetFeed {\n  viewer {\n    repositories {\n      nodes {\n        issues {\n          nodes { title }\n        }\n      }\n    }\n  }\n}"
};

function b64UrlDecode(str) {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return decodeURIComponent(escape(atob(s)));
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
  let t = Date.now();
  let timeChars = "";
  for (let i = 0; i < 10; i++) { timeChars = B32[t % 32] + timeChars; t = Math.floor(t / 32); }
  const rnd = new Uint8Array(16);
  crypto.getRandomValues(rnd);
  let rndChars = "";
  for (let i = 0; i < 16; i++) rndChars += B32[rnd[i] & 31];
  return timeChars + rndChars;
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
}

window.runDevTool = async function(toolId, rawInput) {
  const input = (rawInput || "").trim();
  try {
    switch (toolId) {
      case "json-to-types": {
        const obj = JSON.parse(input);
        const entries = Object.entries(typeof obj === 'object' && obj && !Array.isArray(obj) ? obj : { items: obj });
        const ts = ["export interface RootPayload {"];
        const zod = ["import { z } from 'zod';\n\nexport const RootPayloadSchema = z.object({"];
        const py = ["from pydantic import BaseModel\nfrom typing import Any\n\nclass RootPayload(BaseModel):"];
        const go = ["type RootPayload struct {"];
        for (const [k, v] of entries) {
          const goK = k.replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase());
          let [tTs, tZod, tPy, tGo] = ["unknown", "z.unknown()", "Any", "any"];
          if (typeof v === "boolean") [tTs, tZod, tPy, tGo] = ["boolean", "z.boolean()", "bool", "bool"];
          else if (typeof v === "number") [tTs, tZod, tPy, tGo] = ["number", Number.isInteger(v) ? "z.number().int()" : "z.number()", Number.isInteger(v) ? "int" : "float", Number.isInteger(v) ? "int64" : "float64"];
          else if (typeof v === "string") [tTs, tZod, tPy, tGo] = ["string", "z.string()", "str", "string"];
          else if (Array.isArray(v)) [tTs, tZod, tPy, tGo] = ["unknown[]", "z.array(z.unknown())", "list[Any]", "[]any"];
          else if (v && typeof v === "object") [tTs, tZod, tPy, tGo] = ["Record<string, unknown>", "z.record(z.unknown())", "dict[str, Any]", "map[string]any"];
          ts.push(`  ${k}: ${tTs};`);
          zod.push(`  ${k}: ${tZod},`);
          py.push(`    ${k}: ${tPy}`);
          go.push(`  ${goK} ${tGo} \`json:"${k}"\``);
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
        const urlMatch = input.match(/https?:\/\/[^\s'"]+/);
        const url = urlMatch ? urlMatch[0] : "https://example.com";
        const methodMatch = input.match(/(?:-X|--request)\s+([A-Z]+)/i);
        const bodyMatch = input.match(/(?:-d|--data|--data-raw)\s+['"]([^'"]+)['"]/);
        const method = methodMatch ? methodMatch[1].toUpperCase() : (bodyMatch ? "POST" : "GET");
        const headers = {};
        const hRe = /(?:-H|--header)\s+['"]([^:'"]+):\s*([^'"]+)['"]/g;
        let m;
        while ((m = hRe.exec(input)) !== null) headers[m[1].trim()] = m[2].trim();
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
        const cols = [...input.matchAll(/(?:WHERE|AND|ORDER\s+BY)\s+([a-zA-Z_][a-zA-Z0-9_]*)/gi)].map(x => x[1]);
        const uniq = [...new Set(cols)];
        const idxSql = uniq.length ? `CREATE INDEX CONCURRENTLY idx_${tbl}_${uniq.join("_")} ON ${tbl} (${uniq.join(", ")});` : "-- No filter columns detected";
        return JSON.stringify({ table: tbl, indexed_columns: uniq, issues, recommended_migration: idxSql }, null, 2);
      }
      case "uuid-ulid-gen": {
        const n = Math.min(50, Math.max(1, parseInt(input, 10) || 10));
        const rows = [];
        for (let i = 0; i < n; i++) rows.push({ uuidv7: makeUuidV7(), ulid: makeUlid(), uuidv4: crypto.randomUUID() });
        return JSON.stringify(rows, null, 2);
      }
      case "llm-token-calc": {
        const chars = input.length;
        const words = input.split(/\s+/).filter(Boolean).length;
        const tokens = Math.max(1, Math.ceil(chars / 3.8));
        const models = {
          "Gemini Flash ($0.15 / 1M)": `$${((tokens / 1e6) * 0.15).toFixed(6)}`,
          "Gemini Pro ($1.25 / 1M)": `$${((tokens / 1e6) * 1.25).toFixed(6)}`,
          "GPT-4o mini ($0.15 / 1M)": `$${((tokens / 1e6) * 0.15).toFixed(6)}`,
          "Claude Sonnet ($3.00 / 1M)": `$${((tokens / 1e6) * 3.00).toFixed(6)}`
        };
        return JSON.stringify({ characters: chars, words, estimated_tokens: tokens, cost_per_1_call: models, cost_per_10k_calls: Object.fromEntries(Object.entries(models).map(([k, v]) => [k, "$" + (parseFloat(v.slice(1)) * 10000).toFixed(2)])) }, null, 2);
      }
      case "env-doctor": {
        const lines = input.split(/\r?\n/).filter(l => l.trim() && !l.trim().startsWith("#") && l.includes("="));
        const example = [];
        const k8s = ["apiVersion: v1", "kind: ConfigMap", "metadata:", "  name: app-env-config", "data:"];
        const leaks = [];
        for (const l of lines) {
          const idx = l.indexOf("=");
          const k = l.slice(0, idx).trim();
          const v = l.slice(idx + 1).trim();
          const sensitive = /(SECRET|TOKEN|PASS|KEY|DATABASE_URL)/i.test(k);
          if (sensitive && v.length > 8) leaks.push(k);
          example.push(`${k}=${sensitive ? "" : v}`);
          k8s.push(`  ${k}: ${JSON.stringify(sensitive ? "<REDACTED_USE_K8S_SECRET>" : v)}`);
        }
        return `# Sensitive Keys Detected (${leaks.length}): ${leaks.join(", ") || "None"}\n\n# === Safe .env.example ===\n${example.join("\n")}\n\n# === Kubernetes ConfigMap ===\n${k8s.join("\n")}`;
      }
      case "cron-explainer": {
        const f = input.split(/\s+/);
        if (f.length !== 5) return "Expected 5 fields: <minute> <hour> <day-of-month> <month> <day-of-week>";
        return JSON.stringify({
          expression: input,
          fields: { minute: f[0], hour: f[1], day_of_month: f[2], month: f[3], day_of_week: f[4] },
          summary: `Runs at minute '${f[0]}', hour '${f[1]}', dom '${f[2]}', month '${f[3]}', dow '${f[4]}'`
        }, null, 2);
      }
      case "regex-tester": {
        const [pat, sample = ""] = input.split(/\n---\n/);
        const redos = /\([^)]*[+*][^)]*\)\s*[+{]/.test(pat);
        const rx = new RegExp(pat.trim(), "gm");
        const matches = [...sample.matchAll(rx)].map(m => ({ match: m[0], groups: m.slice(1), index: m.index }));
        return JSON.stringify({ pattern: pat.trim(), redos_risk: redos ? "HIGH (Nested quantifiers detected!)" : "LOW (Safe)", match_count: matches.length, matches }, null, 2);
      }
      case "hash-codec": {
        const sha = await sha256Hex(input);
        const b64 = btoa(unescape(encodeURIComponent(input)));
        const b64url = b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        return JSON.stringify({ sha256: sha, base64: b64, base64url: b64url, url_encoded: encodeURIComponent(input) }, null, 2);
      }
      case "dockerfile-linter": {
        const findings = [];
        if (/FROM\s+\S+:latest/i.test(input) || (/FROM\s+([^\s:]+)\s*$/im.test(input))) findings.push("HIGH [DL3007]: Avoid unpinned ':latest' base image tags.");
        if (!/^USER\s+(?!root|0)\S+/im.test(input)) findings.push("HIGH [DL3002]: Missing non-root USER directive.");
        if (/^ADD\s+/im.test(input)) findings.push("MEDIUM [DL3020]: Prefer COPY over ADD for local files.");
        if (/apt-get\s+install/i.test(input) && !/--no-install-recommends/.test(input)) findings.push("MEDIUM [DL3015]: Pass --no-install-recommends to apt-get install.");
        const score = Math.max(0, 100 - findings.length * 20);
        return JSON.stringify({ hygiene_score: `${score}/100`, findings }, null, 2);
      }
      case "semver-checker": {
        const [range, list = ""] = input.split(/\n---\n/);
        const pv = v => v.trim().replace(/^v/, "").split(".").map(Number);
        const r = range.trim();
        const versions = list.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        const results = versions.map(v => {
          const [M, m, p] = pv(v);
          let ok = false;
          if (r.startsWith("^")) { const [bM, bm, bp] = pv(r.slice(1)); ok = M === bM && (m > bm || (m === bm && p >= bp)); }
          else if (r.startsWith("~")) { const [bM, bm, bp] = pv(r.slice(1)); ok = M === bM && m === bm && p >= bp; }
          else ok = v === r;
          return { version: v, satisfies: ok };
        });
        return JSON.stringify({ constraint: r, evaluations: results }, null, 2);
      }
      case "diff-analyzer": {
        const [oldTxt = "", newTxt = ""] = input.split(/\n---\n/);
        const oldLines = new Set(oldTxt.split(/\r?\n/));
        const newLines = new Set(newTxt.split(/\r?\n/));
        const added = [...newLines].filter(x => !oldLines.has(x));
        const removed = [...oldLines].filter(x => !newLines.has(x));
        return [
          `Summary: +${added.length} additions, -${removed.length} deletions`,
          "",
          ...removed.map(l => `- ${l}`),
          ...added.map(l => `+ ${l}`)
        ].join("\n");
      }
      case "cidr-calculator": {
        const [ip, prefStr = "24"] = input.split("/");
        const prefix = parseInt(prefStr, 10);
        const octs = ip.trim().split(".").map(Number);
        const ipInt = ((octs[0] << 24) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0;
        const mask = prefix === 0 ? 0 : (~((1 << (32 - prefix)) - 1)) >>> 0;
        const net = (ipInt & mask) >>> 0;
        const bcast = (net | (~mask >>> 0)) >>> 0;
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
        const grade = score >= 95 ? "A+" : score >= 80 ? "A" : score >= 65 ? "B" : score >= 50 ? "C" : "F";
        return JSON.stringify({ grade, score, missing_headers: missing }, null, 2);
      }
      case "epoch-converter": {
        let n = Number(input);
        if (n < 1e11) n *= 1000;
        const d = new Date(n);
        return JSON.stringify({ epoch_seconds: Math.floor(n / 1000), epoch_ms: n, iso_8601_utc: d.toISOString(), utc_string: d.toUTCString(), local_string: d.toString() }, null, 2);
      }
      case "markdown-slug-toc": {
        const lines = input.split(/\r?\n/);
        const toc = [];
        for (const l of lines) {
          const m = l.match(/^(#{1,6})\s+(.+)$/);
          if (m) {
            const indent = "  ".repeat(m[1].length - 1);
            const slug = m[2].toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
            toc.push(`${indent}- [${m[2].trim()}](#${slug})`);
          }
        }
        return toc.join("\n") || "No Markdown headings found.";
      }
      case "graphql-guard": {
        let depth = 0, maxDepth = 0;
        for (const ch of input) { if (ch === "{") { depth++; if (depth > maxDepth) maxDepth = depth; } else if (ch === "}") depth = Math.max(0, depth - 1); }
        const aliases = (input.match(/\b[A-Za-z_]\w*\s*:\s*[A-Za-z_]/g) || []).length;
        return JSON.stringify({ max_nesting_depth: maxDepth, alias_count: aliases, introspection_detected: /__schema|__type/.test(input), status: maxDepth > 6 ? "BLOCK_RECOMMENDED" : "SAFE" }, null, 2);
      }
      default:
        return input;
    }
  } catch (err) {
    return `Execution / Parse Error:\n${err.message}`;
  }
};
window.TOOL_SAMPLES = SAMPLES;
