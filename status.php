<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'راصد حالة وأعطال خدمات السحابة والذكاء الاصطناعي الحي | م. محمود بك النمر' : 'Global Cloud, Package Registry & AI Status Pulse | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'لوحة فحص حية لحالة وزمن استجابة GitHub و OpenAI و Anthropic Claude و Cloudflare و npm و Vercel في مكان واحد.' : 'Real-time operational status and latency monitor for GitHub, OpenAI, Claude, Cloudflare, npm, Vercel, and DigitalOcean.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/status.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="status.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">📡</div>
        <div><h1><?= $isAr ? 'راصد حالة السحابة والذكاء الاصطناعي العالمي' : 'ElNeMeR Global Cloud & AI Status Pulse' ?></h1><p><?= $isAr ? 'مراقبة فورية لأشهر منصات المبرمجين في شاشة واحدة' : 'Live Statuspage.io & Edge Latency Monitor' ?></p></div>
      </a>
      <div class="nav-btns">
        <a href="status.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <button class="btn btn-primary" onclick="refreshAll()">🔄 <?= $isAr ? 'تحديث الآن' : 'Refresh Live' ?></button>
        <a href="radar.php?lang=<?= $lang ?>" class="btn">🛡️ Radar</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ 250 Tools</a>
      </div>
    </div>
  </header>
  <main class="container">
    <div class="ad-box">
      <span class="ad-label">Sponsored</span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="grid" id="statusGrid"></div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label">Sponsored</span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev/status.php</p></footer>

  <script>
    const PROVIDERS = [
      { name: "GitHub", api: "https://www.githubstatus.com/api/v2/status.json", page: "https://www.githubstatus.com" },
      { name: "Cloudflare", api: "https://www.cloudflarestatus.com/api/v2/status.json", page: "https://www.cloudflarestatus.com" },
      { name: "OpenAI API", api: "https://status.openai.com/api/v2/status.json", page: "https://status.openai.com" },
      { name: "Anthropic Claude", api: "https://status.anthropic.com/api/v2/status.json", page: "https://status.anthropic.com" },
      { name: "npm Registry", api: "https://status.npmjs.org/api/v2/status.json", page: "https://status.npmjs.org" },
      { name: "Vercel Edge", api: "https://www.vercel-status.com/api/v2/status.json", page: "https://www.vercel-status.com" },
      { name: "DigitalOcean", api: "https://status.digitalocean.com/api/v2/status.json", page: "https://status.digitalocean.com" },
      { name: "Atlassian / Bitbucket", api: "https://bitbucket.status.atlassian.com/api/v2/status.json", page: "https://bitbucket.status.atlassian.com" }
    ];
    async function refreshAll() {
      const grid = document.getElementById('statusGrid');
      grid.innerHTML = PROVIDERS.map((p, i) => `<div class="card" id="st-${i}"><h3>⏳ ${p.name}</h3><p>Checking live endpoint...</p></div>`).join('');
      PROVIDERS.forEach(async (p, i) => {
        const t0 = performance.now();
        const el = document.getElementById('st-' + i);
        try {
          const r = await fetch(p.api, { cache: 'no-store' });
          const d = await r.json();
          const ms = Math.round(performance.now() - t0);
          const ind = d.status?.indicator || 'none';
          const ok = ind === 'none';
          el.innerHTML = `<div class="card-top"><div class="card-icon">${ok ? '🟢' : '🟠'}</div><span class="card-cat">${ms} ms</span></div><h3>${p.name}</h3><p>${d.status?.description || 'Operational'}</p><a href="${p.page}" target="_blank" rel="noopener" class="btn">Official Status ↗</a>`;
        } catch {
          el.innerHTML = `<div class="card-top"><div class="card-icon">🔵</div><span class="card-cat">External</span></div><h3>${p.name}</h3><p>Check official status portal directly</p><a href="${p.page}" target="_blank" rel="noopener" class="btn">Open Status ↗</a>`;
        }
      });
    }
    document.addEventListener('DOMContentLoaded', refreshAll);
  </script>
</body>
</html>
