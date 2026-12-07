<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'مولد بطاقات مشاريع GitHub الديناميكية (SVG Repo Cards) | م. محمود بك النمر' : 'Dynamic GitHub Repository SVG Card Generator | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'أنشئ بطاقة SVG تفاعلية حية لأي مستودع على GitHub لتضمينها في README.md بـ 4 ثيمات نهارية أنيقة وسرعة استجابة فائقة.' : 'Generate fast, cached light-theme SVG cards for any GitHub repository to embed in your README.md or documentation.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/card-studio.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="card-studio.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🪪</div>
        <div>
          <h1><?= $isAr ? 'استوديو بطاقات GitHub الديناميكية (SVG Cards)' : 'ElNeMeR Dynamic GitHub SVG Card Studio' ?></h1>
          <p><?= $isAr ? 'بطاقات فورية للمستودعات جاهزة للتضمين في ملفات README.md' : 'Instant Cached SVG Repository Cards for GitHub READMEs' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="card-studio.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="errors.php?lang=<?= $lang ?>" class="btn">🩺 200 Error Fixes</a>
        <a href="radar.php?lang=<?= $lang ?>" class="btn">🛡️ Security Radar</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 250 أداة' : 'All 250 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="tool-card" style="padding:1.6rem; margin:1.5rem 0;">
      <h2 style="margin-top:0;"><?= $isAr ? '🎨 صمّم بطاقة مستودعك في ثانية واحدة' : '🎨 Customize Your Live GitHub Repository SVG Card' ?></h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:1rem; margin-bottom:1.25rem;">
        <div>
          <label style="font-weight:700;">GitHub Repository (owner/name)</label>
          <input type="text" id="repoIn" value="ElNeMeR70/elnemer-devtools" oninput="updCard()" style="width:100%; padding:0.65rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;" dir="ltr">
        </div>
        <div>
          <label style="font-weight:700;">Accent Theme</label>
          <select id="themeIn" onchange="updCard()" style="width:100%; padding:0.65rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
            <option value="sky">Sky Corporate (#0284c7)</option>
            <option value="emerald">Emerald Verified (#059669)</option>
            <option value="indigo">Indigo Architect (#4f46e5)</option>
            <option value="amber">Amber Gold (#d97706)</option>
          </select>
        </div>
      </div>

      <div style="background:#f8fafc; border:1px dashed #cbd5e1; border-radius:12px; padding:1.5rem; text-align:center; margin-bottom:1.25rem;">
        <img id="cardImg" src="card.php?repo=ElNeMeR70/elnemer-devtools&theme=sky" alt="GitHub Repo SVG Card" style="max-width:100%; height:auto;">
      </div>

      <label style="font-weight:700; display:block; margin-bottom:0.4rem;">Markdown Embed Snippet (Copy into README.md):</label>
      <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
        <input type="text" id="mdOut" readonly dir="ltr" style="flex:1; padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:'JetBrains Mono',monospace; font-size:0.86rem; background:#f8fafc;">
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('mdOut').value)">📋 Copy Markdown</button>
      </div>
    </section>

    <div class="ad-box" style="margin-top:1.5rem;">
      <span class="ad-label"><?= $isAr ? 'مساحة إعلانية / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · Dynamic GitHub SVG Card Engine</p></footer>
  <script>
    function updCard() {
      const repo = document.getElementById('repoIn').value.trim() || 'ElNeMeR70/elnemer-devtools';
      const theme = document.getElementById('themeIn').value;
      const url = `https://tools.elnemer-ai.com/dev/card.php?repo=${encodeURIComponent(repo)}&theme=${theme}`;
      document.getElementById('cardImg').src = `card.php?repo=${encodeURIComponent(repo)}&theme=${theme}`;
      document.getElementById('mdOut').value = `[![${repo}](${url})](https://github.com/${repo})`;
    }
    updCard();
  </script>
</body>
</html>
