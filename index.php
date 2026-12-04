<?php
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'استوديو أدوات المبرمجين التفاعلية الحية — م. محمود بك النمر | tools.elnemer-ai.com' : 'Live Interactive Programmer DevTools Studio — Eng. Mahmoud Bek ElNemer' ?></title>
  <meta name="description" content="<?= $isAr ? '20 أداة برمجية وهندسية فورية تعمل مباشرة في المتصفح بدون تثبيت: محول JSON إلى TypeScript وPydantic، فاحص JWT، مترجم cURL، مستشار SQL، وحاسبة تكلفة التوكنز.' : '20 instant client-side developer tools in your browser: JSON to TypeScript/Pydantic/Zod, offline JWT debugger, cURL converter, SQL index advisor, UUIDv7 & LLM token calculator.' ?>">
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
          <h1><?= $isAr ? 'استوديو أدوات المبرمجين الحية' : 'ElNeMeR Live DevTools Studio' ?></h1>
          <p><?= $isAr ? 'المهندس محمود بك النمر · يعمل 100% داخل المتصفح' : 'Eng. Mahmoud Bek ElNemer · 100% Client-Side Execution' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="https://tools.elnemer-ai.com/" class="btn"><?= $isAr ? '🏠 كل الأدوات (2,805+)' : '🏠 All Tools (2,805+)' ?></a>
        <a href="https://elnemer-ai.com/megahub/" class="btn"><?= $isAr ? '📦 فهرس الـ 7,521 مستودع' : '📦 7,521+ GitHub Repos' ?></a>
        <a href="https://github.com/ElNeMeR70" target="_blank" rel="noopener" class="btn btn-primary">GitHub (@ElNeMeR70) ↗</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <span class="pill"><?= $isAr ? '🚀 تنفيذ فوري بدون رفع بياناتك لأي سيرفر (Zero-Latency Client-Side)' : '🚀 Zero-Latency 100% Private In-Browser Execution' ?></span>
      <h2><?= $isAr ? 'أدوات المطورين والمهندسين الفورية في المتصفح' : 'Instant Everyday Utilities for Software Engineers' ?></h2>
      <p><?= $isAr ? 'صُممت خصيصاً لتوفير وقت المبرمجين اليومي: تحويل النماذج، فحص التوكنز والأمان، تحليل استعلامات قواعد البيانات، وحساب ميزانيات الذكاء الاصطناعي بنقرة واحدة.' : 'Built for daily software engineering workflows: type generation, JWT & header security auditing, SQL index recommendations, and LLM token FinOps.' ?></p>
      <div class="search-bar">
        <input type="text" id="q" placeholder="<?= $isAr ? 'ابحث عن أداة (مثال: JSON, JWT, SQL, cURL, UUID, Cron, Token)...' : 'Filter tools (e.g., JSON, JWT, SQL, cURL, UUID, Cron, Token)...' ?>" oninput="filterCards(this.value)">
      </div>
    </section>

    <!-- Top AdSense Banner -->
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="grid" id="toolsGrid">
      <?php foreach ($tools as $idx => $t): ?>
        <a class="card" href="tool.php?id=<?= urlencode($t['id']) ?>&lang=<?= $lang ?>" data-search="<?= strtolower(htmlspecialchars($t['id'] . ' ' . $t['en'] . ' ' . $t['ar'] . ' ' . $t['cat'])) ?>">
          <div class="card-top">
            <div class="card-icon"><?= $t['icon'] ?></div>
            <span class="card-cat"><?= htmlspecialchars($t['cat']) ?></span>
          </div>
          <h3><?= htmlspecialchars($isAr ? $t['ar'] : $t['en']) ?></h3>
          <p><?= htmlspecialchars($isAr ? $t['desc_ar'] : $t['desc_en']) ?></p>
          <span class="btn btn-primary" style="justify-content:center; width:100%;"><?= $isAr ? 'تشغيل الأداة الآن ←' : 'Launch Live Tool →' ?></span>
        </a>
        <?php if (($idx + 1) === 8): ?>
          <div class="ad-box" style="grid-column: 1 / -1;">
            <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة للمطورين / Developer Ads' : 'Recommended Developer Ads' ?></span>
            <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
            <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
          </div>
        <?php endif; ?>
      <?php endforeach; ?>
    </div>

    <!-- Bottom Multiplex AdSense -->
    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer">
    <p>© 2026 <?= $isAr ? 'المهندس محمود بك النمر (Eng. Mahmoud Bek ElNemer) · حلول النمر الرقمية' : 'Eng. Mahmoud Bek ElNemer · Nemer Digital Solutions' ?></p>
  </footer>

  <script>
    function filterCards(q) {
      const s = q.trim().toLowerCase();
      document.querySelectorAll('#toolsGrid .card').forEach(el => {
        el.style.display = (!s || el.dataset.search.includes(s)) ? 'flex' : 'none';
      });
    }
  </script>
</body>
</html>
