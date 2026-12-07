<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'واجهة API المجانية للمطورين (UUIDv7, ZATCA QR, IBAN, CIDR, IP) | م. محمود بك النمر' : 'Free Zero-Auth CORS Developer REST API (UUIDv7, ZATCA TLV, IBAN, CIDR, IP) | ElNeMeR' ?></title>
  <meta name="description" content="<?= $isAr ? 'واجهة REST API مجانية وسريعة بدون مفتاح تسجيل تدعم CORS لتوليد UUIDv7، باركود الفاتورة الإلكترونية ZATCA، فحص IBAN، حساب الشبكات CIDR، وفحص IP.' : 'Free CORS-enabled JSON REST API for developers: RFC 9562 UUIDv7, Saudi ZATCA e-Invoicing TLV QR, IBAN Mod-97 validation, CIDR calculator, and IP echo.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/api-docs.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="api-docs.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">⚡</div>
        <div>
          <h1><?= $isAr ? 'واجهة النمر البرمجية المجانية للمطورين (Free REST API)' : 'ElNeMeR Free CORS Developer Micro-API' ?></h1>
          <p><?= $isAr ? 'استدعاء فوري بدون مفتاح تسجيل عبر cURL وFetch وPython' : 'Zero-Auth JSON Endpoints: UUIDv7 · ZATCA TLV · IBAN · CIDR · IP' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="api-docs.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="system-design.php?lang=<?= $lang ?>" class="btn">🏛️ System Design</a>
        <a href="errors.php?lang=<?= $lang ?>" class="btn">🩺 200 Error Fixes</a>
        <a href="https://github.com/ElNeMeR70/elnemer-zatca-fintech" target="_blank" rel="noopener" class="btn">💳 ZATCA SDK ↗</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 300 أداة' : 'All 300 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="tool-card" style="padding:1.5rem; margin:1.25rem 0;">
      <h2 style="margin-top:0;"><?= $isAr ? '🧪 مختبر تجربة الـ REST API الحي (Live Endpoint Playground)' : '🧪 Interactive Live REST API Playground' ?></h2>
      <div class="cat-bar" style="margin-bottom:1rem;">
        <button class="cat-chip active" onclick="callApi('api.php?action=uuidv7&count=5', this)">UUIDv7 Generator</button>
        <button class="cat-chip" onclick="callApi('api.php?action=zatca-tlv&seller=ElNemer+Digital&vat=300000000000003&total=1150.00&tax=150.00', this)">ZATCA QR TLV</button>
        <button class="cat-chip" onclick="callApi('api.php?action=iban&iban=SA0380000000608010167519', this)">IBAN Mod-97</button>
        <button class="cat-chip" onclick="callApi('api.php?action=cidr&cidr=10.20.0.0/22', this)">IPv4 CIDR</button>
        <button class="cat-chip" onclick="callApi('api.php?action=ip', this)">Client IP & TLS</button>
        <button class="cat-chip" onclick="callApi('api.php?action=hash&algo=sha256&text=ElNeMeR-2026', this)">SHA-256 Digest</button>
        <button class="cat-chip" onclick="callApi('api.php?action=headers', this)">Echo Headers</button>
      </div>
      <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-bottom:0.9rem;">
        <input type="text" id="apiUrl" readonly dir="ltr" style="flex:1; padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:'JetBrains Mono',monospace; background:#f8fafc;">
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText('curl -s \"' + document.getElementById('apiUrl').value + '\"')">📋 Copy cURL</button>
      </div>
      <pre id="apiResp" dir="ltr" style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:1.1rem; font-family:'JetBrains Mono',monospace; font-size:0.88rem; min-height:220px; overflow-x:auto;"></pre>
    </section>

    <div class="ad-box" style="margin-top:1.5rem;">
      <span class="ad-label"><?= $isAr ? 'مساحة إعلانية / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · Free CORS Developer REST Micro-API</p></footer>
  <script>
    async function callApi(rel, btn) {
      if (btn) {
        document.querySelectorAll('.cat-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      const full = 'https://tools.elnemer-ai.com/dev/' + rel;
      document.getElementById('apiUrl').value = full;
      document.getElementById('apiResp').textContent = 'Loading...';
      const r = await fetch(rel);
      document.getElementById('apiResp').textContent = await r.text();
    }
    callApi('api.php?action=uuidv7&count=5');
  </script>
</body>
</html>
