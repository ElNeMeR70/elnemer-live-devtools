<?php
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$cats = array_values(array_unique(array_map(function($t) { return $t['cat']; }, $tools)));
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? '300 أداة متصفح فورية للمبرمجين والمهندسين — م. محمود بك النمر | tools.elnemer-ai.com' : '300 Instant Online Developer Tools Studio — Eng. Mahmoud Bek ElNemer' ?></title>
  <meta name="description" content="<?= $isAr ? 'استوديو يضم 300 أداة برمجية تفاعلية تعمل فوراً داخل المتصفح بخصوصية 100%: محول JSON وSQL وPrisma، فاحص JWT وCORS وDockerfile، مولد Nginx وKubernetes، وحاسبة التوكنز.' : '60 zero-latency client-side developer tools in your browser: JSON/SQL/Prisma codegen, offline JWT & HMAC auditor, Nginx & K8s generators, cURL converter, and LLM token calculator.' ?>">
  <meta name="keywords" content="developer tools, online json to typescript, jwt decoder offline, sql to prisma, nginx config generator, docker compose generator, أدوات المبرمجين, محمود بك النمر">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/<?= $isAr ? '' : '?lang=en' ?>">
  <link rel="alternate" hreflang="ar" href="https://tools.elnemer-ai.com/dev/?lang=ar">
  <link rel="alternate" hreflang="en" href="https://tools.elnemer-ai.com/dev/?lang=en">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">⚡</div>
        <div>
          <h1><?= $isAr ? 'استوديو النمر لأدوات المبرمجين (300 أداة حية)' : 'ElNeMeR Live DevTools Studio (300 Tools)' ?></h1>
          <p><?= $isAr ? 'المهندس محمود بك النمر · يعمل 100% داخل المتصفح بخصوصية تامة' : 'Eng. Mahmoud Bek ElNemer · 100% Private Client-Side Execution' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="system-design.php?lang=<?= $lang ?>" class="btn btn-primary">🏛️ <?= $isAr ? "تصميم الأنظمة (50)" : "System Design (50)" ?></a>
        <a href="api-docs.php?lang=<?= $lang ?>" class="btn">⚡ Free API</a>
        <a href="radar.php?lang=<?= $lang ?>" class="btn btn-primary">🛡️ <?= $isAr ? "رادار المواقع" : "Site Radar" ?></a>
        <a href="ai-rules.php?lang=<?= $lang ?>" class="btn">🤖 AI Rules</a>
        <a href="arena.php?lang=<?= $lang ?>" class="btn">🎮 Arena</a>
        <a href="status.php?lang=<?= $lang ?>" class="btn">📡 Status</a>
        <a href="sql-studio.php?lang=<?= $lang ?>" class="btn btn-primary">🗄️ <?= $isAr ? "مصمم SQL" : "SQL Studio" ?></a>
        <a href="api-lab.php?lang=<?= $lang ?>" class="btn btn-primary">🚀 <?= $isAr ? "مختبر API" : "API Lab" ?></a>
        <a href="mcp-builder.php?lang=<?= $lang ?>" class="btn btn-primary">🔌 <?= $isAr ? "باني MCP" : "MCP Studio" ?></a>
        <a href="readme-studio.php?lang=<?= $lang ?>" class="btn btn-primary">🌟 <?= $isAr ? "مصمم بروفايل GitHub" : "GitHub Profile Studio" ?></a>
        <a href="https://tools.elnemer-ai.com/" class="btn"><?= $isAr ? '🏠 البوابة الرئيسية (2,805+ أداة)' : '🏠 Main Hub (2,805+ Tools)' ?></a>
        <a href="https://elnemer-ai.com/megahub/" class="btn"><?= $isAr ? '📦 فهرس الـ 7,580+ مستودع' : '📦 7,580+ GitHub Repos' ?></a>
        <a href="https://github.com/ElNeMeR70" target="_blank" rel="noopener" class="btn btn-primary">GitHub (@ElNeMeR70) ↗</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <span class="pill"><?= $isAr ? '🚀 300 أداة هندسية فورية بدون رفع بياناتك لأي سيرفر' : '🚀 300 Zero-Latency 100% Client-Side Engineering Utilities' ?></span>
      <h2><?= $isAr ? 'ترسانة المبرمجين اليومية الشاملة في المتصفح' : 'Complete Everyday Browser Workbench for Software Engineers' ?></h2>
      <p><?= $isAr ? 'حوّل الجداول والنماذج، افحص التوكنز والترويسات الأمنية، ولّد ملفات Nginx وDocker وKubernetes، واحسب ميزانيات السحابة والذكاء الاصطناعي بنقرة واحدة.' : 'Generate TypeScript/Prisma/Go schemas, audit JWTs & CSP headers, build Nginx/Docker/Kubernetes configs, and calculate cloud & LLM budgets instantly.' ?></p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:0.9rem; margin:1.1rem 0;">
      <a href="errors.php?lang=<?= $lang ?>" class="tool-card" style="text-decoration:none; color:inherit; border-left:4px solid #ef4444; padding:1rem;">
        <strong>🩺 <?= $isAr ? 'موسوعة إصلاح 200 خطأ برمجي' : '200 Error Decoder & Fixer' ?></strong>
        <p style="font-size:0.84rem; color:#475569; margin:0.3rem 0 0;"><?= $isAr ? 'تشخيص فوري لـ Nginx وDocker وPrisma وNext.js' : 'Paste any stack trace for instant production fixes' ?></p>
      </a>
      <a href="finops.php?lang=<?= $lang ?>" class="tool-card" style="text-decoration:none; color:inherit; border-left:4px solid #059669; padding:1rem;">
        <strong>💰 <?= $isAr ? 'حاسبة تكاليف السحابة والـ AI' : 'LLM & Cloud FinOps 2026' ?></strong>
        <p style="font-size:0.84rem; color:#475569; margin:0.3rem 0 0;"><?= $isAr ? 'مقارنة Gemini 2.5 وGPT-4.1 وClaude 4 وWorkers' : 'Compare monthly token, KV-cache & serverless ROI' ?></p>
      </a>
      <a href="stack-builder.php?lang=<?= $lang ?>" class="tool-card" style="text-decoration:none; color:inherit; border-left:4px solid #0284c7; padding:1rem;">
        <strong>🏗️ <?= $isAr ? 'مصنع Docker وDevContainer' : '12-Stack Infrastructure Studio' ?></strong>
        <p style="font-size:0.84rem; color:#475569; margin:0.3rem 0 0;"><?= $isAr ? 'توليد Compose وCI + أداة npx create-elnemer-stack' : 'Generate Compose, Codespaces & GitHub Actions' ?></p>
      </a>
      <a href="card-studio.php?lang=<?= $lang ?>" class="tool-card" style="text-decoration:none; color:inherit; border-left:4px solid #4f46e5; padding:1rem;">
        <strong>🪪 <?= $isAr ? 'بطاقات مشاريع GitHub الحية' : 'Dynamic GitHub SVG Cards' ?></strong>
        <p style="font-size:0.84rem; color:#475569; margin:0.3rem 0 0;"><?= $isAr ? 'بطاقات SVG سريعة لتضمينها في ملفات README' : 'Embeddable live SVG repository cards for READMEs' ?></p>
      </a>
    </div>
      <div class="search-bar">
        <input type="text" id="q" placeholder="<?= $isAr ? 'ابحث في 300 أداة (مثال: JSON, SQL, Prisma, Nginx, Docker, JWT, CORS, SVG)...' : 'Search 300 tools (e.g., JSON, SQL, Prisma, Nginx, Docker, JWT, CORS, SVG)...' ?>" oninput="applyFilters()">
      </div>
      <div class="cat-bar" id="catBar">
        <button class="cat-chip active" data-cat="ALL" onclick="selectCat(this)"><?= $isAr ? 'الكل (300)' : 'All (300)' ?></button>
        <?php foreach ($cats as $c): ?>
          <button class="cat-chip" data-cat="<?= htmlspecialchars($c) ?>" onclick="selectCat(this)"><?= htmlspecialchars($c) ?></button>
        <?php endforeach; ?>
      </div>
    </section>

    
    <div class="grid" style="margin-bottom:1.5rem;">
      <a class="card" href="radar.php?lang=<?= $lang ?>" style="border-color:#7dd3fc; background:linear-gradient(135deg,#fff,#f0f9ff);">
        <div class="card-top"><div class="card-icon">🛡️</div><span class="card-cat">NEW · Live Scanner</span></div>
        <h3><?= $isAr ? 'رادار فحص أمان وسرعة المواقع + شارة التوثيق' : 'Live Website Security & SEO Radar + Badge' ?></h3>
        <p><?= $isAr ? 'افحص أي دومين في 3 ثوانٍ واحصل على شارة رسمية لموقعك.' : 'Scan HTTP headers, TTFB, SPF/DMARC & get a verified SVG badge.' ?></p>
      </a>
      <a class="card" href="ai-rules.php?lang=<?= $lang ?>" style="border-color:#7dd3fc; background:linear-gradient(135deg,#fff,#f0f9ff);">
        <div class="card-top"><div class="card-icon">🤖</div><span class="card-cat">NEW · 80 Stacks</span></div>
        <h3><?= $isAr ? 'مكتبة قواعد وكلاء الذكاء الاصطناعي (.cursorrules)' : '80 AI Coding Rulesets (Cursor & Claude)' ?></h3>
        <p><?= $isAr ? '80 ملف قواعد هندسية جاهز للنسخ أو التثبيت بـ npx.' : 'Copy-paste or npx-install surgical rules for 80 tech stacks.' ?></p>
      </a>
      <a class="card" href="arena.php?lang=<?= $lang ?>" style="border-color:#7dd3fc; background:linear-gradient(135deg,#fff,#f0f9ff);">
        <div class="card-top"><div class="card-icon">🎮</div><span class="card-cat">NEW · 30 Levels</span></div>
        <h3><?= $isAr ? 'ساحة تحديات SQL و Regex والأمن + شهادة SVG' : '30-Level SQL, Regex & Cyber Arena' ?></h3>
        <p><?= $isAr ? 'حل 30 تحدياً عملياً بالمتصفح واكسب شهادة إنجاز باسمك.' : 'Solve hands-on security & SQL challenges and download your certificate.' ?></p>
      </a>
      <a class="card" href="cheatsheets.php?lang=<?= $lang ?>">
        <div class="card-top"><div class="card-icon">📚</div><span class="card-cat">50 Guides</span></div>
        <h3><?= $isAr ? '50 ورقة غش برمجية + 50 مقارنة معمارية' : '50 Cheat Sheets & 50 X-vs-Y Guides' ?></h3>
        <p><?= $isAr ? 'أهم الأوامر والمقارنات الهندسية المهيأة للسيو والنسخ السريع.' : '100 quick-reference sheets & production trade-off matrices.' ?></p>
      </a>
    </div>

    <!-- Top AdSense Banner -->
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="grid" id="toolsGrid">
      <?php foreach ($tools as $idx => $t): ?>
        <a class="card" href="tool.php?id=<?= urlencode($t['id']) ?>&lang=<?= $lang ?>" data-cat="<?= htmlspecialchars($t['cat']) ?>" data-search="<?= strtolower(htmlspecialchars($t['id'] . ' ' . $t['en'] . ' ' . $t['ar'] . ' ' . $t['cat'] . ' ' . $t['desc_en'])) ?>">
          <div class="card-top">
            <div class="card-icon"><?= $t['icon'] ?></div>
            <span class="card-cat"><?= htmlspecialchars($t['cat']) ?></span>
          </div>
          <h3><?= htmlspecialchars($isAr ? $t['ar'] : $t['en']) ?></h3>
          <p><?= htmlspecialchars($isAr ? $t['desc_ar'] : $t['desc_en']) ?></p>
          <span class="btn btn-primary" style="justify-content:center; width:100%;"><?= $isAr ? 'تشغيل الأداة الآن ←' : 'Launch Live Tool →' ?></span>
        </a>
        <?php if (in_array($idx + 1, [12, 40, 72, 104, 136, 168, 200, 232])): ?>
          <div class="ad-box ad-in-grid" style="grid-column: 1 / -1;">
            <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة للمطورين / Developer Ads' : 'Recommended Developer Ads' ?></span>
            <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
            <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
          </div>
        <?php endif; ?>
      <?php endforeach; ?>
    </div>

    
    <section class="seo-box" style="margin-top:2rem;">
      <h3><?= $isAr ? '📂 تصفح الـ 300 أداة حسب القسم الهندسي (صفحات SEO متخصصة)' : '📂 Browse All 300 Developer Tools by Engineering Category' ?></h3>
      <div class="kw-wrap">
        <?php foreach ($cats as $c): ?>
          <a class="btn" href="category.php?cat=<?= urlencode($c) ?>&lang=<?= $lang ?>">📁 <?= htmlspecialchars($c) ?></a>
        <?php endforeach; ?>
      </div>
    </section>

    <!-- Bottom Multiplex AdSense -->
    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer">
    <p>© 2026 <?= $isAr ? 'المهندس محمود بك النمر (Eng. Mahmoud Bek ElNemer) · جميع الأدوات تعمل محلياً 100% لحماية خصوصية الكود' : 'Eng. Mahmoud Bek ElNemer · 100% Client-Side Privacy-First Engineering Tools' ?></p>
  </footer>

  <script>
    let activeCat = 'ALL';
    function selectCat(btn) {
      document.querySelectorAll('#catBar .cat-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      applyFilters();
    }
    function applyFilters() {
      const s = document.getElementById('q').value.trim().toLowerCase();
      document.querySelectorAll('#toolsGrid .card').forEach(el => {
        const matchCat = (activeCat === 'ALL' || el.dataset.cat === activeCat);
        const matchText = (!s || el.dataset.search.includes(s));
        el.style.display = (matchCat && matchText) ? 'flex' : 'none';
      });
    }
  </script>
</body>
</html>
