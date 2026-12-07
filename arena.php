<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'ساحة تحديات البرمجة والأمن السيبراني التفاعلية (30 مستوى + شهادة) | م. محمود بك النمر' : '30-Level SQL, Regex & Cyber Security CTF Arena | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'اختبر مهاراتك عملياً في 30 تحدياً برمجياً وأمنياً داخل المتصفح (SQL, Regex, OWASP) واجمع نقاط XP واحصل على شهادة إنجاز باسمك.' : 'Solve 30 hands-on SQL optimization, Regex golf, and OWASP vulnerability-patching challenges in your browser and claim your SVG certificate.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/arena.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="arena.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🎮</div>
        <div>
          <h1><?= $isAr ? 'ساحة تحديات النمر البرمجية والأمنية (30 مستوى)' : 'ElNeMeR SQL, Regex & Cyber Arena (30 Levels)' ?></h1>
          <p><span id="xpBadge" style="color:#0284c7; font-weight:800;">🏆 0 / 3000 XP</span> · <?= $isAr ? 'شهادة إنجاز فورية باسمك' : 'Instant SVG Completion Certificate' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="arena.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="radar.php?lang=<?= $lang ?>" class="btn">🛡️ Radar</a>
        <a href="ai-rules.php?lang=<?= $lang ?>" class="btn">🤖 AI Rules</a>
        <a href="cheatsheets.php?lang=<?= $lang ?>" class="btn">📚 Cheat Sheets</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ 250 Tools</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="cat-bar" id="lvlBar" style="margin-bottom:1.25rem; max-width:100%;"></div>

    <div class="workspace">
      <div class="pane">
        <div class="pane-header">
          <span id="lvlTitle" style="font-size:1.1rem;">Level 1</span>
          <span id="lvlTrack" class="pill" style="margin:0;">SQL</span>
        </div>
        <p id="lvlTask" style="color:#334155; margin-bottom:1rem; font-weight:600;"></p>
        <textarea id="codeAns" class="code-area" style="min-height:190px;"></textarea>
        <div style="display:flex; gap:0.6rem; margin-top:0.85rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="verifyLevel()">✅ <?= $isAr ? 'تحقق من الحل واكسب +100 XP' : 'Submit & Verify (+100 XP)' ?></button>
          <button class="btn" onclick="nextLevel()">⏭ <?= $isAr ? 'التحدي التالي' : 'Next Challenge' ?></button>
        </div>
        <div id="verdictBox" style="margin-top:0.85rem; padding:0.75rem; border-radius:10px; display:none; font-weight:800;"></div>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>🎓 <?= $isAr ? 'شهادة الإنجاز الهندسية القابلة للتحميل' : 'Personalized Engineering Achievement Certificate' ?></span>
          <button class="btn btn-primary" onclick="downloadCert()">⬇ SVG</button>
        </div>
        <input id="certName" value="Software Engineer" oninput="renderCert()" placeholder="<?= $isAr ? 'اكتب اسمك الثلاثي للشهادة...' : 'Enter your name for the certificate...' ?>" style="width:100%; padding:0.65rem; border:1px solid #cbd5e1; border-radius:8px; margin-bottom:0.8rem; font-family:inherit;">
        <div id="certBox" style="text-align:center; overflow-x:auto; background:#f8fafc; padding:0.75rem; border-radius:10px; border:1px solid #e2e8f0;"></div>
      </div>
    </div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · Interactive Engineering Arena</p></footer>

  <script>
    const IS_AR = <?= $isAr ? 'true' : 'false' ?>;
    const LEVELS = <?= file_get_contents(__DIR__ . '/arena_levels.json') ?>;
    let curIdx = 0;
    let solved = JSON.parse(localStorage.getItem('elnemer_arena_solved') || '[]');

    function renderNav() {
      document.getElementById('xpBadge').textContent = `🏆 ${solved.length * 100} / 3000 XP (${solved.length}/30)`;
      const bar = document.getElementById('lvlBar');
      bar.innerHTML = LEVELS.map((lv, i) => `<button class="cat-chip ${i===curIdx?'active':''}" onclick="selectLvl(${i})">${solved.includes(lv.id)?'✅ ':''}#${lv.id} ${lv.track}</button>`).join('');
    }
    function selectLvl(i) {
      curIdx = i;
      const lv = LEVELS[i];
      document.getElementById('lvlTitle').textContent = `#${lv.id} — ${IS_AR ? lv.ar : lv.en}`;
      document.getElementById('lvlTrack').textContent = `${lv.track} · ${lv.xp} XP`;
      document.getElementById('lvlTask').textContent = IS_AR ? lv.task_ar : lv.task_en;
      document.getElementById('codeAns').value = lv.starter;
      document.getElementById('verdictBox').style.display = 'none';
      renderNav(); renderCert();
    }
    function verifyLevel() {
      const lv = LEVELS[curIdx];
      const raw = document.getElementById('codeAns').value.trim();
      let pass = false, reason = '';
      if (lv.test_match) {
        try {
          const rx = new RegExp(raw);
          const allMatch = lv.test_match.every(s => rx.test(s));
          const noneBad = lv.test_reject.every(s => !rx.test(s));
          pass = allMatch && noneBad;
          if (!pass) reason = IS_AR ? 'التعبير لم يطابق جميع الحالات الصحيحة أو قبل مدخلات خاطئة.' : 'Pattern missed valid samples or matched invalid test cases.';
        } catch (e) { reason = e.message; }
      } else {
        const norm = raw.toLowerCase().replace(/\s+/g, ' ');
        const okMust = lv.must.every(m => norm.includes(m));
        const okForb = lv.forbid.every(f => !norm.includes(f));
        pass = okMust && okForb;
        if (!pass) reason = IS_AR ? 'تأكد من تضمين الصيغة المطلوبة وإزالة الجزء غير الآمن.' : 'Check required clauses and ensure unsafe patterns are removed.';
      }
      const box = document.getElementById('verdictBox');
      box.style.display = 'block';
      if (pass) {
        if (!solved.includes(lv.id)) { solved.push(lv.id); localStorage.setItem('elnemer_arena_solved', JSON.stringify(solved)); }
        box.style.background = '#dcfce7'; box.style.color = '#166534';
        box.textContent = IS_AR ? '🎉 إجابة صحيحة! +100 نقطة خبرة تمت إضافتها لشهادتك!' : '🎉 Challenge Passed! +100 XP added to your certificate!';
        renderNav(); renderCert();
      } else {
        box.style.background = '#fee2e2'; box.style.color = '#991b1b';
        box.textContent = '❌ ' + reason;
      }
    }
    function nextLevel() { selectLvl((curIdx + 1) % LEVELS.length); }
    function renderCert() {
      const name = (document.getElementById('certName').value || 'Engineer').replace(/[<>&"]/g, '');
      const xp = solved.length * 100;
      const rank = solved.length >= 25 ? 'Grandmaster Architect' : solved.length >= 12 ? 'Senior Security Engineer' : 'Verified Challenger';
      document.getElementById('certBox').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="230" viewBox="0 0 500 230">
  <rect width="496" height="226" x="2" y="2" rx="16" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
  <rect width="480" height="210" x="10" y="10" rx="12" fill="none" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="250" y="44" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="12" font-weight="800" fill="#0284c7">ELNEMER SOFTWARE &amp; CYBERSECURITY ARENA</text>
  <text x="250" y="76" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="22" font-weight="900" fill="#0f172a">${name}</text>
  <text x="250" y="104" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#059669">Rank: ${rank}</text>
  <line x1="60" y1="122" x2="440" y2="122" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="250" y="152" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="14" font-weight="800" fill="#334155">Solved: ${solved.length} / 30 Challenges · Score: ${xp} XP</text>
  <text x="250" y="192" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11.5" fill="#64748b">Issued by Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev/arena.php</text>
</svg>`;
    }
    function downloadCert() {
      const b = new Blob([document.getElementById('certBox').innerHTML], {type:'image/svg+xml'});
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'elnemer-arena-certificate.svg'; a.click();
    }
    document.addEventListener('DOMContentLoaded', () => selectLvl(0));
  </script>
</body>
</html>
