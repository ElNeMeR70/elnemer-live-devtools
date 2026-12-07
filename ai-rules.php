<?php
$rules = json_decode(file_get_contents(__DIR__ . '/ai_rules_data.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$selSlug = isset($_GET['slug']) ? preg_replace('/[^a-z0-9\-]/', '', $_GET['slug']) : '';
$selected = null;
foreach ($rules as $r) { if ($r['slug'] === $selSlug) { $selected = $r; break; } }
$cats = array_values(array_unique(array_map(function($r){ return $r['cat']; }, $rules)));
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $selected ? htmlspecialchars($selected['title'] . ' (.cursorrules & CLAUDE.md) | ElNeMeR AI Rules Hub') : ($isAr ? 'دليل ومكتبة قواعد وكلاء الذكاء الاصطناعي (80 ملف .cursorrules & CLAUDE.md جاهز) | م. محمود بك النمر' : '80 Production .cursorrules, CLAUDE.md & AGENTS.md Templates | ElNeMeR AI Rules Directory') ?></title>
  <meta name="description" content="<?= $selected ? htmlspecialchars($selected['focus']) : ($isAr ? '80 ملف قواعد هندسية جاهز للنسخ لـ Cursor و Claude Code و Antigravity في Flutter و Next.js و Laravel و Python و Rust والأمن السيبراني.' : 'Copy-paste or npx-install 80 battle-tested .cursorrules, CLAUDE.md, and AGENTS.md templates for Next.js, Flutter, Python, Rust, Go, Laravel, and DevSecOps.') ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/ai-rules.php<?= $selected ? '?slug='.urlencode($selected['slug']).($isAr?'':'&lang=en') : ($isAr?'':'?lang=en') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="ai-rules.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🤖</div>
        <div>
          <h1><?= $isAr ? 'مكتبة قواعد وكلاء الذكاء الاصطناعي (80 تخصص)' : 'ElNeMeR AI Rules Directory (80 Stacks)' ?></h1>
          <p>Cursor (<code>.cursorrules</code>) · Claude Code (<code>CLAUDE.md</code>) · Antigravity (<code>AGENTS.md</code>)</p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="ai-rules.php?lang=<?= $isAr ? 'en' : 'ar' ?><?= $selected ? '&slug='.urlencode($selected['slug']) : '' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="radar.php?lang=<?= $lang ?>" class="btn">🛡️ Security Radar</a>
        <a href="arena.php?lang=<?= $lang ?>" class="btn">🎮 Cyber Arena</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ 250 Tools</a>
        <a href="https://github.com/ElNeMeR70/elnemer-ai-rules" target="_blank" rel="noopener" class="btn btn-primary">⭐ Star on GitHub</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero" style="padding:1.7rem;">
      <span class="pill">⚡ 1-Command CLI: <code>npx github:ElNeMeR70/elnemer-ai-rules add flutter-dart-3-clean</code></span>
      <h2><?= $selected ? htmlspecialchars($selected['title']) : ($isAr ? '80 ملف قواعد هندسية جاهز لوكلاء الذكاء الاصطناعي' : '80 Battle-Tested Rulesets for AI Coding Agents') ?></h2>
      <p><?= $selected ? htmlspecialchars($selected['focus']) : ($isAr ? 'انسخ ملف القواعد مباشرة إلى مشروعك لمنع الأخطاء وتقليل حرق التوكنز بنسبة 80% — وادعم المستودع بنجمة ⭐ على GitHub!' : 'Drop straight into `.cursorrules`, `CLAUDE.md`, or `AGENTS.md` for surgical, bug-free AI code generation.') ?></p>
      <?php if (!$selected): ?>
        <div class="search-bar"><input id="rq" placeholder="<?= $isAr ? 'ابحث عن لغة أو إطار عمل (Flutter, Next.js, Laravel, Python, Rust)...' : 'Search 80 stacks (Flutter, Next.js, Laravel, Python, Rust, MCP)...' ?>" oninput="filterRules(this.value)"></div>
      <?php endif; ?>
    </section>

    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <?php if ($selected): ?>
      <div class="pane" style="margin-bottom:1.5rem;">
        <div class="pane-header">
          <span>📄 <code>.cursorrules</code> / <code>CLAUDE.md</code> / <code>AGENTS.md</code></span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('ruleTxt').value)">📋 <?= $isAr ? 'نسخ ملف القواعد' : 'Copy Ruleset' ?></button>
            <a href="ai-rules.php?lang=<?= $lang ?>" class="btn">← <?= $isAr ? 'كل الـ 80 تخصص' : 'All 80 Rulesets' ?></a>
          </div>
        </div>
        <p style="margin-bottom:0.65rem; font-size:0.88rem; color:#0284c7; font-weight:700;">💻 Terminal Install: <code>npx github:ElNeMeR70/elnemer-ai-rules add <?= htmlspecialchars($selected['slug']) ?></code></p>
        <textarea id="ruleTxt" class="code-area" style="min-height:320px;" readonly><?= htmlspecialchars($selected['content']) ?></textarea>
      </div>
    <?php endif; ?>

    <div class="grid" id="rulesGrid">
      <?php foreach ($rules as $r): ?>
        <a class="card" href="ai-rules.php?slug=<?= urlencode($r['slug']) ?>&lang=<?= $lang ?>" data-s="<?= strtolower(htmlspecialchars($r['slug'].' '.$r['title'].' '.$r['cat'].' '.$r['focus'])) ?>">
          <div class="card-top">
            <div class="card-icon">🤖</div>
            <span class="card-cat"><?= htmlspecialchars($r['cat']) ?></span>
          </div>
          <h3><?= htmlspecialchars($r['title']) ?></h3>
          <p><?= htmlspecialchars($r['focus']) ?></p>
          <span class="btn btn-primary" style="justify-content:center; width:100%;"><?= $isAr ? 'عرض ونسخ القواعد ←' : 'View & Copy Rules →' ?></span>
        </a>
      <?php endforeach; ?>
    </div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · <a href="https://github.com/ElNeMeR70/elnemer-ai-rules" style="color:#0284c7;">github.com/ElNeMeR70/elnemer-ai-rules</a></p></footer>
  <script>
    function filterRules(q) {
      const s = q.trim().toLowerCase();
      document.querySelectorAll('#rulesGrid .card').forEach(el => {
        el.style.display = (!s || el.dataset.s.includes(s)) ? 'flex' : 'none';
      });
    }
  </script>
</body>
</html>
