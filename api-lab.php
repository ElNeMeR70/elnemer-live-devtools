<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'مختبر فحص الـ API ومولد أكواد الطلبات بـ 7 لغات برمجة | م. محمود بك النمر' : 'Online API Request Tester & 7-Language Code Generator | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'اختبر طلبات REST API مباشرة في المتصفح وولّد كود الاستدعاء بـ Python و JavaScript و Go و Rust و Flutter Dart و PHP و cURL فوراً.' : 'Compose HTTP/REST requests, test CORS endpoints live in your browser, and export ready-to-run snippets in cURL, Python httpx, JS Fetch, Go, Rust, Dart, and PHP.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/api-lab.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🚀</div>
        <div>
          <h1><?= $isAr ? 'مختبر الـ API ومولد الأكواد بـ 7 لغات' : 'ElNeMeR Polyglot API Lab (7 Languages)' ?></h1>
          <p><?= $isAr ? 'استوديو الـ 200 أداة للمبرمجين · تنفيذ وتوليد لحظي' : '200-Tool Developer Workbench · Instant SDK Snippets' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="api-lab.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="mcp-builder.php?lang=<?= $lang ?>" class="btn">🔌 MCP Studio</a>
        <a href="readme-studio.php?lang=<?= $lang ?>" class="btn">🌟 GitHub Studio</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 200 أداة' : 'All 200 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="workspace">
      <div class="pane">
        <div class="pane-header"><span>📡 <?= $isAr ? 'إعدادات طلب الـ HTTP' : 'HTTP Request Builder' ?></span></div>
        <div style="display:flex; gap:0.5rem; margin-bottom:0.7rem;">
          <select id="reqMethod" onchange="renderSnippets()" style="padding:0.65rem; border-radius:8px; border:1px solid #cbd5e1; font-weight:800;">
            <option>GET</option><option selected>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
          </select>
          <input id="reqUrl" value="https://api.github.com/repos/ElNeMeR70/elnemer-devtools" oninput="renderSnippets()" style="flex:1; padding:0.65rem; border-radius:8px; border:1px solid #cbd5e1; direction:ltr;">
        </div>
        <textarea id="reqBody" class="code-area" style="min-height:130px; margin-bottom:0.75rem;" oninput="renderSnippets()">{"query": "elnemer", "limit": 10}</textarea>
        <button class="btn btn-primary" onclick="sendLiveRequest()" style="width:100%; justify-content:center;">▶ <?= $isAr ? 'إرسال طلب حي من المتصفح (CORS Test)' : 'Send Live Browser Request' ?></button>
        <textarea id="liveResp" class="code-area" style="min-height:130px; margin-top:0.75rem;" readonly placeholder="Live HTTP status & response preview..."></textarea>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>💻 <?= $isAr ? 'الأكواد المولدة بـ 7 لغات برمجة' : 'Generated Polyglot Code (7 Languages)' ?></span>
          <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('polyOut').value)">📋 Copy</button>
        </div>
        <textarea id="polyOut" class="code-area" style="min-height:390px;" readonly></textarea>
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
    function renderSnippets() {
      const m = document.getElementById('reqMethod').value;
      const u = document.getElementById('reqUrl').value.trim();
      const b = document.getElementById('reqBody').value.trim();
      const hasB = m !== 'GET' && b.length > 0;
      document.getElementById('polyOut').value = [
        `# === 1. cURL ===\ncurl -X ${m} "${u}" -H "Content-Type: application/json"${hasB ? ` -d '${b}'` : ''}`,
        `# === 2. Python (httpx) ===\nimport httpx\nr = httpx.request("${m}", "${u}"${hasB ? `, content=${JSON.stringify(b)}` : ''})\nprint(r.status_code, r.json())`,
        `// === 3. JavaScript / TypeScript (fetch) ===\nconst res = await fetch("${u}", { method: "${m}", headers: { "Content-Type": "application/json" }${hasB ? `, body: ${JSON.stringify(b)}` : ''} });`,
        `// === 4. Flutter / Dart (package:http) ===\nfinal res = await http.${m.toLowerCase()}(Uri.parse('${u}'));`,
        `// === 5. Go (net/http) ===\nreq, _ := http.NewRequest("${m}", "${u}", nil)\nresp, err := http.DefaultClient.Do(req)`,
        `// === 6. Rust (reqwest) ===\nlet res = reqwest::Client::new().request(reqwest::Method::${m}, "${u}").send().await?;`,
        `// === 7. PHP 8.3 (Guzzle) ===\n$res = (new \\GuzzleHttp\\Client())->request('${m}', '${u}');`
      ].join('\n\n');
    }
    async function sendLiveRequest() {
      const m = document.getElementById('reqMethod').value;
      const u = document.getElementById('reqUrl').value.trim();
      const out = document.getElementById('liveResp');
      out.value = 'Sending request...';
      const t0 = performance.now();
      try {
        const r = await fetch(u, { method: m === 'POST' && u.includes('api.github.com/repos/') ? 'GET' : m });
        const txt = await r.text();
        out.value = `HTTP ${r.status} (${Math.round(performance.now() - t0)} ms)\n\n` + txt.slice(0, 1500);
      } catch (e) { out.value = 'CORS / Network Error: ' + e.message; }
    }
    document.addEventListener('DOMContentLoaded', renderSnippets);
  </script>
</body>
</html>
