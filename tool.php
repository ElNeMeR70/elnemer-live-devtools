<?php
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$id = isset($_GET['id']) ? preg_replace('/[^a-z0-9\-]/', '', $_GET['id']) : 'json-to-types';
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');

$current = $tools[0];
foreach ($tools as $t) {
    if ($t['id'] === $id) { $current = $t; break; }
}
$title = $isAr ? $current['ar'] : $current['en'];
$desc = $isAr ? $current['desc_ar'] : $current['desc_en'];
$canon = "https://tools.elnemer-ai.com/dev/tool.php?id=" . urlencode($current['id']) . ($isAr ? "" : "&lang=en");
$kwList = [
    $current['en'],
    $current['ar'],
    str_replace('-', ' ', $current['id']) . ' online',
    'free ' . strtolower($current['cat']) . ' developer tool',
    $isAr ? 'أدوات المبرمجين أونلاين مجاناً' : 'client side browser devtools',
    $isAr ? 'فحص وتحويل الكود بدون سيرفر' : 'privacy first developer utility',
    'Eng. Mahmoud Bek ElNemer'
];
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($title) ?> — <?= $isAr ? 'أداة متصفح مجانية للمبرمجين | م. محمود بك النمر' : 'Free Online Developer Utility | Eng. Mahmoud Bek ElNemer' ?></title>
  <meta name="description" content="<?= htmlspecialchars($desc) ?>">
  <meta name="keywords" content="<?= htmlspecialchars(implode(', ', $kwList)) ?>">
  <link rel="canonical" href="<?= $canon ?>">
  <link rel="alternate" hreflang="ar" href="https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($current['id']) ?>&lang=ar">
  <link rel="alternate" hreflang="en" href="https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($current['id']) ?>&lang=en">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": <?= json_encode($title, JSON_UNESCAPED_UNICODE) ?>,
        "description": <?= json_encode($desc, JSON_UNESCAPED_UNICODE) ?>,
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "All Web Browsers",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "url": <?= json_encode($canon) ?>,
        "author": { "@type": "Person", "name": "Eng. Mahmoud Bek ElNemer", "url": "https://github.com/ElNeMeR70" }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": <?= json_encode($isAr ? "هل أداة {$title} آمنة ولا ترفع الكود لأي سيرفر؟" : "Is {$title} completely private and client-side?", JSON_UNESCAPED_UNICODE) ?>,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": <?= json_encode($isAr ? "نعم، تعمل الأداة بنسبة 100% محلياً داخل متصفحك عبر JavaScript و WebCrypto دون إرسال أي بيانات أو مفاتيح سرية لأي خادم خارجي." : "Yes, 100% of processing runs locally inside your browser via JavaScript and WebCrypto. Zero payloads leave your machine.", JSON_UNESCAPED_UNICODE) ?>
            }
          }
        ]
      }
    ]
  }
  </script>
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
        <div class="brand-icon"><?= $current['icon'] ?></div>
        <div>
          <h1><?= htmlspecialchars($title) ?></h1>
          <p><?= $isAr ? 'استوديو النمر لأدوات المبرمجين (250 أداة) · تنفيذ محلي فوري' : 'ElNeMeR 250-Tool Studio · Instant Local Execution' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="tool.php?id=<?= urlencode($current['id']) ?>&lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="readme-studio.php?lang=<?= $lang ?>" class="btn">🌟 <?= $isAr ? "مصمم بروفايل GitHub" : "GitHub README Studio" ?></a>
        <a href="category.php?cat=<?= urlencode($current['cat']) ?>&lang=<?= $lang ?>" class="btn">📁 <?= htmlspecialchars($current['cat']) ?></a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ <?= $isAr ? 'كل الأدوات (250)' : 'All DevTools (250)' ?></a>
        <a href="https://tools.elnemer-ai.com/" class="btn">🏠 <?= $isAr ? 'الرئيسية (2,805+)' : 'Main Hub' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Top Leaderboard Ad -->
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:1.5rem; margin-bottom:1.25rem; box-shadow: 0 4px 12px rgba(15,23,42,0.04);">
      <span class="pill"><?= htmlspecialchars($current['cat']) ?></span>
      <h2 style="font-size:1.65rem; font-weight:900; margin-bottom:0.4rem;"><?= htmlspecialchars($title) ?></h2>
      <p style="color:#475569;"><?= htmlspecialchars($desc) ?></p>
    </div>

    <!-- Interactive Workspace -->
    <div class="workspace">
      <div class="pane">
        <div class="pane-header">
          <span>📥 <?= $isAr ? 'المدخلات والكود (Input)' : 'Input Payload' ?></span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn" onclick="loadSample()"><?= $isAr ? 'مثال عملي' : 'Load Sample' ?></button>
            <button class="btn btn-primary" onclick="executeNow()">▶ <?= $isAr ? 'تشغيل وتحليل فوري' : 'Run / Convert' ?></button>
          </div>
        </div>
        <textarea id="inputArea" class="code-area" oninput="executeNow()"></textarea>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>📤 <?= $isAr ? 'النتيجة والمخرجات (Output)' : 'Generated Output' ?></span>
          <button class="btn" onclick="copyOut(this)">📋 <?= $isAr ? 'نسخ النتيجة' : 'Copy Output' ?></button>
        </div>
        <textarea id="outputArea" class="code-area" readonly></textarea>
      </div>
    </div>

    <!-- Mid Multiplex Ad -->
    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة للمطورين / Developer Recommendations' : 'Recommended Developer Ads' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <!-- Comprehensive Bilingual SEO Guide & Keywords -->
    <article class="seo-box">
      <h3><?= $isAr ? '📖 شرح الأداة وطريقة الاستخدام للمطورين' : '📖 Developer Guide, Architecture & Privacy Guarantee' ?></h3>
      <?php if ($isAr): ?>
        <p>تُعد أداة <strong><?= htmlspecialchars($title) ?></strong> ضمن قسم <strong><?= htmlspecialchars($current['cat']) ?></strong> في استوديو المهندس محمود بك النمر أداةً هندسية فورية صُممت لاختصار الوقت اليومي لمطوري الواجهات الخلفية والأمامية ومهندسي السحابة والأمن السيبراني.</p>
        <ul>
          <li><strong>خصوصية تامة 100% (Zero-Server Upload):</strong> تتم جميع عمليات المعالجة والتحويل والتشفير محلياً داخل متصفحك دون إرسال أي كود أو تذكرة دخول لأي خادم خارجي.</li>
          <li><strong>سرعة لحظية (Zero Latency):</strong> تتحدث النتيجة تلقائياً أثناء الكتابة مع إمكانية تجربة مثال جاهز ونسخ المخرجات بضغطة واحدة.</li>
          <li><strong>متكاملة مع حزمة الطرفية:</strong> يمكنك أيضاً استخدام حزمة الأوامر المفتوحة المصدر <code>pip install elnemer-devtools</code> لتشغيل الأدوات داخل بيئة الـ CI/CD.</li>
        </ul>
      <?php else: ?>
        <p>The <strong><?= htmlspecialchars($title) ?></strong> utility in the <strong><?= htmlspecialchars($current['cat']) ?></strong> suite by Eng. Mahmoud Bek ElNemer streamlines everyday backend, frontend, DevOps, and security engineering tasks directly in your browser.</p>
        <ul>
          <li><strong>100% Client-Side Privacy:</strong> Every parse, conversion, and WebCrypto digest runs strictly inside your browser tab — sensitive tokens, schemas, and configs never touch a remote server.</li>
          <li><strong>Zero-Latency Instant Output:</strong> Results update live as you type or paste, with one-click sample payloads and clipboard export.</li>
          <li><strong>CLI & CI/CD Ready:</strong> Pair this browser workbench with our open-source CLI and GitHub Actions on <code>github.com/ElNeMeR70</code>.</li>
        </ul>
      <?php endif; ?>
      <div class="kw-wrap">
        <?php foreach ($kwList as $kw): ?>
          <span class="kw-tag"># <?= htmlspecialchars($kw) ?></span>
        <?php endforeach; ?>
      </div>
    </article>

    <!-- Related & Internal SEO Links -->
    <section style="margin-top:2rem;">
      <h3 style="font-size:1.25rem; font-weight:800; margin-bottom:1rem;"><?= $isAr ? '🔗 أدوات برمجية تفاعلية أخرى من الـ 250 أداة' : '🔗 Explore All 250 Live Interactive Developer Tools' ?></h3>
      <div class="grid">
        <?php foreach ($tools as $other): if ($other['id'] === $current['id']) continue; ?>
          <a class="card" href="tool.php?id=<?= urlencode($other['id']) ?>&lang=<?= $lang ?>" style="padding:1rem;">
            <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.4rem;">
              <span><?= $other['icon'] ?></span>
              <strong style="font-size:0.93rem;"><?= htmlspecialchars($isAr ? $other['ar'] : $other['en']) ?></strong>
            </div>
            <span style="font-size:0.79rem; color:#0284c7; font-weight:700;"><?= htmlspecialchars($other['cat']) ?> · <?= $isAr ? 'فتح الأداة ←' : 'Open Tool →' ?></span>
          </a>
        <?php endforeach; ?>
      </div>
    </section>

    <!-- Bottom AdSense Unit -->
    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer">
    <p>© 2026 Eng. Mahmoud Bek ElNemer (المهندس محمود بك النمر) · <a href="https://tools.elnemer-ai.com/dev/" style="color:#0284c7;">tools.elnemer-ai.com/dev</a></p>
  </footer>

  <script src="engine.js"></script>
  <script>
    const TOOL_ID = <?= json_encode($current['id']) ?>;
    function loadSample() {
      document.getElementById('inputArea').value = window.TOOL_SAMPLES[TOOL_ID] || '';
      executeNow();
    }
    async function executeNow() {
      const val = document.getElementById('inputArea').value;
      document.getElementById('outputArea').value = await window.runDevTool(TOOL_ID, val);
    }
    function copyOut(btn) {
      navigator.clipboard.writeText(document.getElementById('outputArea').value).then(() => {
        const old = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => btn.textContent = old, 1400);
      });
    }
    document.addEventListener('DOMContentLoaded', loadSample);
  </script>
</body>
</html>
