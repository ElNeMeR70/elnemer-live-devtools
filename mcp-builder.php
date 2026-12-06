<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'باني سيرفرات الذكاء الاصطناعي MCP وملفات SKILL.md التفاعلي | م. محمود بك النمر' : 'Visual MCP Server & AI Agent SKILL.md Studio | ElNeMeR DevTools' ?></title>
  <meta name="description" content="<?= $isAr ? 'أنشئ سيرفر Model Context Protocol (MCP) كامل بـ Python أو TypeScript وملف mcp_config.json في ثوانٍ بدون اعتماديات.' : 'Generate production-ready Python & TypeScript Model Context Protocol (MCP) servers, Claude/Cursor mcp_config.json, and SKILL.md files in one click.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/mcp-builder.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🔌</div>
        <div>
          <h1><?= $isAr ? 'باني سيرفرات MCP ومهارات الوكلاء' : 'ElNeMeR Visual MCP Server Studio' ?></h1>
          <p><?= $isAr ? 'توليد فوري لسيرفر Python/Node MCP + إعدادات Claude & Cursor' : 'Zero-Dependency Python & Node MCP Generator' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="mcp-builder.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="readme-studio.php?lang=<?= $lang ?>" class="btn">🌟 <?= $isAr ? 'مصمم GitHub' : 'GitHub Studio' ?></a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ <?= $isAr ? 'الـ 200 أداة' : 'All 200 Tools' ?></a>
        <a href="https://github.com/ElNeMeR70/smart-quota-orchestrator" target="_blank" rel="noopener" class="btn btn-primary">⭐ Star SQO MCP</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero" style="padding:1.6rem;">
      <span class="pill">🤖 Model Context Protocol (MCP 2024-11-05)</span>
      <h2><?= $isAr ? 'ابنِ سيرفر MCP خاص بمشروعك في 15 ثانية بدون مكتبات معقدة' : 'Generate a Ready-to-Run MCP Server & Agent Config in 15 Seconds' ?></h2>
      <p style="margin-bottom:0.9rem;"><?= $isAr ? 'متوافق مباشرة مع Claude Code و Cursor و Antigravity — ادعم مشاريعنا المفتوحة بنجمة ⭐ على GitHub!' : 'Works out-of-the-box with Claude Code, Cursor, and Antigravity. Drop a ⭐ Star on GitHub!' ?></p>
      <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
        <a href="https://github.com/ElNeMeR70/smart-quota-orchestrator" target="_blank" rel="noopener" class="btn btn-primary">⭐ Star smart-quota-orchestrator</a>
        <a href="https://github.com/ElNeMeR70/elnemer-mcp-starter-kit" target="_blank" rel="noopener" class="btn">⭐ Star elnemer-mcp-starter-kit</a>
      </div>
    </section>

    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="workspace">
      <div class="pane">
        <div class="pane-header"><span>⚙️ <?= $isAr ? 'مواصفات سيرفر وأداة MCP' : 'MCP Server Specification' ?></span></div>
        <div style="display:grid; gap:0.75rem;">
          <input id="mServer" value="elnemer-analytics-mcp" oninput="genMcp()" placeholder="Server Slug" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="mTool" value="query_metrics" oninput="genMcp()" placeholder="Tool Name" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="mDesc" value="Query real-time service latency, error budgets, and SQL metrics" oninput="genMcp()" placeholder="Tool Description" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="mParam" value="service_name" oninput="genMcp()" placeholder="Primary String Argument" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
        </div>
        <div style="margin-top:1rem;">
          <div class="pane-header"><span>📋 mcp_config.json</span></div>
          <textarea id="cfgOut" class="code-area" style="min-height:165px;" readonly></textarea>
        </div>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>🐍 server.py (Zero-Dependency Python MCP)</span>
          <button class="btn btn-primary" onclick="copySrv(this)">📋 <?= $isAr ? 'نسخ الكود' : 'Copy Server' ?></button>
        </div>
        <textarea id="srvOut" class="code-area" style="min-height:380px;" readonly></textarea>
      </div>
    </div>

    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev</p></footer>

  <script>
    function genMcp() {
      const srv = document.getElementById('mServer').value.trim() || 'custom-mcp';
      const tool = document.getElementById('mTool').value.trim() || 'run_task';
      const desc = document.getElementById('mDesc').value.trim() || 'Execute MCP tool';
      const prm = document.getElementById('mParam').value.trim() || 'query';
      document.getElementById('cfgOut').value = JSON.stringify({ mcpServers: { [srv]: { command: "python3", args: ["/abs/path/to/server.py"] } } }, null, 2);
      document.getElementById('srvOut').value = `#!/usr/bin/env python3\n'''${srv} - Zero-Dependency Stdio MCP Server'''\nimport sys, json\n\nTOOLS = [{\n  "name": ${JSON.stringify(tool)},\n  "description": ${JSON.stringify(desc)},\n  "inputSchema": {\n    "type": "object",\n    "properties": { ${JSON.stringify(prm)}: { "type": "string" } },\n    "required": [${JSON.stringify(prm)}]\n  }\n}]\n\nfor raw in sys.stdin:\n    if not raw.strip(): continue\n    req = json.loads(raw)\n    rid, method = req.get("id"), req.get("method")\n    if method == "initialize":\n        res = {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": ${JSON.stringify(srv)}, "version": "1.0.0"}}\n    elif method == "tools/list":\n        res = {"tools": TOOLS}\n    elif method == "tools/call":\n        val = req.get("params", {}).get("arguments", {}).get(${JSON.stringify(prm)}, "")\n        res = {"content": [{"type": "text", "text": f"[${tool}] Executed on: {val}"}]}\n    else:\n        continue\n    sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": rid, "result": res}) + "\\n")\n    sys.stdout.flush()`;
    }
    function copySrv(btn) {
      navigator.clipboard.writeText(document.getElementById('srvOut').value).then(() => {
        const old = btn.textContent; btn.textContent = '✅ Copied!'; setTimeout(() => btn.textContent = old, 1400);
      });
    }
    document.addEventListener('DOMContentLoaded', genMcp);
  </script>
</body>
</html>
