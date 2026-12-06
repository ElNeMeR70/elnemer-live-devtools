<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'مصمم بروفايل GitHub وبطاقات SVG الاحترافية مجاناً | م. محمود بك النمر' : 'Free GitHub Profile README & Custom SVG Card Generator | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'صمم واجهة حسابك الشخصي على GitHub (README.md) مع شارات المهارات وبطاقة SVG فورية قابلة للتحميل بضغطة واحدة.' : 'Design a standout GitHub Profile README.md with Shields.io tech stack badges and a custom downloadable SVG developer card in seconds.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/readme-studio.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🌟</div>
        <div>
          <h1><?= $isAr ? 'مصمم بروفايل GitHub وبطاقات SVG' : 'ElNeMeR GitHub Profile & SVG Architect' ?></h1>
          <p><?= $isAr ? 'ولّد واجهة README.md احترافية وبطاقة إحصائيات SVG في ثوانٍ' : 'Instant Markdown + Downloadable SVG Developer Card' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="readme-studio.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ <?= $isAr ? 'الـ 200 أداة' : 'All 200 Tools' ?></a>
        <a href="https://github.com/ElNeMeR70/elnemer-devtools" target="_blank" rel="noopener" class="btn btn-primary">⭐ <?= $isAr ? 'ادعمنا بنجمة على GitHub' : 'Star on GitHub' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero" style="padding:1.6rem;">
      <span class="pill">⭐ Open-Source Developer Branding Tool</span>
      <h2><?= $isAr ? 'اصنع واجهة GitHub تبهر الشركات والمطورين في 30 ثانية' : 'Build a Standout GitHub Profile README & SVG Card in 30 Seconds' ?></h2>
      <p style="margin-bottom:1rem;"><?= $isAr ? 'إذا أعجبتك الأداة، ادعم المشروع بنجمة ⭐ على GitHub لمساعدة المزيد من المطورين!' : 'Love this free studio? Drop a ⭐ Star on our GitHub repositories to support open-source tools!' ?></p>
      <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap;">
        <a href="https://github.com/ElNeMeR70/elnemer-devtools" target="_blank" rel="noopener" class="btn btn-primary">⭐ Star elnemer-devtools</a>
        <a href="https://github.com/ElNeMeR70/elnemer-readme-architect" target="_blank" rel="noopener" class="btn">⭐ Star elnemer-readme-architect</a>
      </div>
    </section>

    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="workspace">
      <div class="pane">
        <div class="pane-header"><span>🎨 <?= $isAr ? 'بيانات حسابك ومهاراتك' : 'Your Profile Details' ?></span></div>
        <div style="display:grid; gap:0.75rem;">
          <input id="pName" value="Eng. Mahmoud Bek ElNemer" oninput="renderStudio()" placeholder="Full Name" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="pUser" value="ElNeMeR70" oninput="renderStudio()" placeholder="GitHub Username" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="pRole" value="Systems & AI Architect · Full-Stack Engineer" oninput="renderStudio()" placeholder="Headline / Role" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="pSkills" value="Python,TypeScript,Rust,Go,Flutter,Docker,Kubernetes" oninput="renderStudio()" placeholder="Comma-separated skills" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
          <input id="pSite" value="https://elnemer-ai.com" oninput="renderStudio()" placeholder="Website / Portfolio URL" style="padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
        </div>
        <div style="margin-top:1rem;">
          <div class="pane-header">
            <span>🖼️ <?= $isAr ? 'معاينة بطاقة SVG الحية' : 'Live Custom SVG Card Preview' ?></span>
            <button class="btn btn-primary" onclick="downloadSvg()">⬇ <?= $isAr ? 'تحميل البطاقة (.svg)' : 'Download Card (.svg)' ?></button>
          </div>
          <div id="svgPreview" style="text-align:center; overflow-x:auto; background:#f8fafc; padding:0.75rem; border-radius:10px; border:1px solid #e2e8f0;"></div>
        </div>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>📄 <?= $isAr ? 'كود README.md الجاهز للنسخ' : 'Generated README.md Code' ?></span>
          <button class="btn btn-primary" onclick="copyMd(this)">📋 <?= $isAr ? 'نسخ الكود' : 'Copy Markdown' ?></button>
        </div>
        <textarea id="mdOut" class="code-area" style="min-height:390px;" readonly></textarea>
      </div>
    </div>

    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · <a href="https://github.com/ElNeMeR70/elnemer-readme-architect" style="color:#0284c7;">elnemer-readme-architect</a></p></footer>

  <script>
    function escXml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function buildSvg(name, user, role, skills) {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="175" viewBox="0 0 520 175">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs>
  <rect width="518" height="173" x="1" y="1" rx="16" fill="url(#g)" stroke="#7dd3fc" stroke-width="2"/>
  <text x="24" y="42" font-family="Segoe UI, sans-serif" font-size="20" font-weight="800" fill="#0f172a">${escXml(name)} (@${escXml(user)})</text>
  <text x="24" y="68" font-family="Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#0284c7">${escXml(role)}</text>
  <line x1="24" y1="84" x2="496" y2="84" stroke="#cbd5e1" stroke-width="1"/>
  <text x="24" y="114" font-family="Segoe UI, sans-serif" font-size="12.5" fill="#334155">🛠️ Stack: <tspan font-weight="700" fill="#0f172a">${escXml(skills.slice(0, 58))}</tspan></text>
  <text x="24" y="145" font-family="Segoe UI, sans-serif" font-size="12" fill="#0369a1" font-weight="700">⚡ Verified Open-Source Engineer · github.com/${escXml(user)}</text>
</svg>`;
    }
    function renderStudio() {
      const name = document.getElementById('pName').value.trim() || 'Developer';
      const user = document.getElementById('pUser').value.trim() || 'octocat';
      const role = document.getElementById('pRole').value.trim() || 'Software Engineer';
      const skillsRaw = document.getElementById('pSkills').value;
      const site = document.getElementById('pSite').value.trim();
      const skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);
      const badges = skills.map(s => `![${s}](https://img.shields.io/badge/${encodeURIComponent(s)}-0284C7?style=for-the-badge)`).join(' ');
      document.getElementById('svgPreview').innerHTML = buildSvg(name, user, role, skills.join(' · '));
      document.getElementById('mdOut').value = `<div align="center">\n\n# 👋 Hi, I'm ${name}\n### 🚀 ${role}\n\n${badges}\n\n</div>\n\n---\n\n## ⚡ Engineering Highlights\n- 🌐 Portfolio & Official Portal: [${site}](${site})\n- 🧰 Daily Developer Workbench: [100 Free Browser DevTools](https://tools.elnemer-ai.com/dev/)\n- 💻 GitHub: [@${user}](https://github.com/${user})\n\n<p align="center">\n  <img src="https://github-readme-streak-stats.herokuapp.com/?user=${encodeURIComponent(user)}&theme=default&hide_border=false" alt="${user} Streak" />\n</p>\n\n---\n<sub>Built with ⭐ <a href="https://github.com/ElNeMeR70/elnemer-readme-architect">ElNeMeR GitHub Profile Architect</a></sub>`;
    }
    function copyMd(btn) {
      navigator.clipboard.writeText(document.getElementById('mdOut').value).then(() => {
        const old = btn.textContent; btn.textContent = '✅ Copied!'; setTimeout(() => btn.textContent = old, 1400);
      });
    }
    function downloadSvg() {
      const blob = new Blob([document.getElementById('svgPreview').innerHTML], {type: 'image/svg+xml'});
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'github-profile-card.svg'; a.click();
    }
    document.addEventListener('DOMContentLoaded', renderStudio);
  </script>
</body>
</html>
