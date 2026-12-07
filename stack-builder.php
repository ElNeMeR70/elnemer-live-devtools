<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'مصنع Docker Compose وDevContainer وGitHub Actions الفوري | م. محمود بك النمر' : 'Visual Docker Compose, DevContainer & GitHub Actions Stack Bootstrapper | ElNeMeR' ?></title>
  <meta name="description" content="<?= $isAr ? 'اختر تقنية مشروعك (Next.js, Laravel, FastAPI, Go, Rust, Flutter) وولّد ملفات Dockerfile وdocker-compose.yml وdevcontainer.json وGitHub Actions CI بنقرة واحدة.' : 'Interactive infrastructure bootstrapper for 12 modern stacks: generate Dockerfile, docker-compose.yml with healthchecks, VS Code DevContainer, and GitHub Actions CI or scaffold via npx create-elnemer-stack.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/stack-builder.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="stack-builder.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🏗️</div>
        <div>
          <h1><?= $isAr ? 'مصنع البنية التحتية الجاهزة (12 Stacks + npx CLI)' : 'ElNeMeR Production Stack & DevContainer Studio' ?></h1>
          <p><?= $isAr ? 'توليد فوري لـ Docker Compose + Dockerfile + DevContainer + CI' : 'Dockerfile · Compose Healthchecks · Codespaces · GitHub Actions' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="stack-builder.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="errors.php?lang=<?= $lang ?>" class="btn">🩺 200 Error Fixes</a>
        <a href="finops.php?lang=<?= $lang ?>" class="btn">💰 FinOps</a>
        <a href="https://github.com/ElNeMeR70/create-elnemer-stack" target="_blank" rel="noopener" class="btn">📦 GitHub CLI ↗</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 250 أداة' : 'All 250 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box" style="margin:1.25rem 0;">
      <span class="ad-label"><?= $isAr ? 'مساحة إعلانية / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <section class="tool-card" style="padding:1.5rem; margin-bottom:1.5rem;">
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.25rem; align-items:end;">
        <div>
          <label style="font-weight:700; display:block; margin-bottom:0.4rem;"><?= $isAr ? '1️⃣ اختر الإطار البرمجي الأساسي (12 Production Stacks):' : '1️⃣ Select Application Runtime Stack:' ?></label>
          <select id="stackSel" onchange="renderStack()" style="width:100%; padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; font-size:0.95rem;"></select>
        </div>
        <div>
          <label style="font-weight:700; display:block; margin-bottom:0.4rem;"><?= $isAr ? '2️⃣ الخدمات الملحقة الإضافية (Add-on Containers):' : '2️⃣ Attach Extra Infrastructure Services:' ?></label>
          <div style="display:flex; gap:0.8rem; flex-wrap:wrap; padding:0.45rem 0;">
            <label><input type="checkbox" id="chkPg" onchange="renderStack()"> PostgreSQL 16 (pgvector)</label>
            <label><input type="checkbox" id="chkRedis" onchange="renderStack()"> Redis 7</label>
            <label><input type="checkbox" id="chkMinio" checked onchange="renderStack()"> MinIO S3</label>
            <label><input type="checkbox" id="chkMail" checked onchange="renderStack()"> Mailpit SMTP</label>
          </div>
        </div>
      </div>

      <div style="margin-top:1.1rem; background:#f0f9ff; border:1px solid #bae6fd; border-radius:10px; padding:0.85rem 1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <code id="npxCmd" dir="ltr" style="font-family:'JetBrains Mono',monospace; font-weight:700; color:#0369a1; font-size:0.92rem;"></code>
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('npxCmd').innerText)">📋 Copy npx Command</button>
      </div>
    </section>

    <section class="tool-card" style="padding:1.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <div class="cat-bar" id="fileTabs" style="margin:0;"></div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn" onclick="copyActiveFile()">📋 <?= $isAr ? 'نسخ الملف' : 'Copy File' ?></button>
          <button class="btn btn-primary" onclick="downloadActiveFile()">⬇️ <?= $isAr ? 'تنزيل الملف' : 'Download File' ?></button>
        </div>
      </div>
      <pre id="fileOut" dir="ltr" style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:1.15rem; font-family:'JetBrains Mono',monospace; font-size:0.88rem; overflow-x:auto; min-height:280px; color:#0f172a;"></pre>
    </section>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · Powered by create-elnemer-stack v1.0.0</p></footer>
  <script>
    const STACKS = <?= file_get_contents(__DIR__ . '/stacks_data.json') ?>;
    let curTab = 'docker-compose.yml';
    let generated = {};

    const sel = document.getElementById('stackSel');
    sel.innerHTML = STACKS.map(s => `<option value="${s.id}">${s.name}</option>`).join('');

    function renderStack() {
      const st = STACKS.find(s => s.id === sel.value) || STACKS[0];
      const svcs = new Set();
      if (st.db !== 'none') svcs.add(st.db);
      if (st.redis) svcs.add('redis');
      if (document.getElementById('chkPg').checked) svcs.add('postgres');
      if (document.getElementById('chkRedis').checked) svcs.add('redis');
      if (document.getElementById('chkMinio').checked) svcs.add('minio');
      if (document.getElementById('chkMail').checked) svcs.add('mailpit');

      const extraFlags = ['minio', 'mailpit'].filter(x => svcs.has(x));
      document.getElementById('npxCmd').textContent = `npx create-elnemer-stack init ${st.id} --dir ./my-app` + (extraFlags.length ? ` --services ${extraFlags.join(',')}` : '');

      const lines = [
        `# Generated via https://tools.elnemer-ai.com/dev/stack-builder.php`,
        `services:`,
        `  app:`,
        `    build: .`,
        `    ports:`,
        `      - "${st.port}:${st.port}"`,
        `    env_file: [.env.example]`,
        `    restart: unless-stopped`
      ];
      if (svcs.has('postgres')) {
        lines.push(`  postgres:`, `    image: pgvector/pgvector:pg16`, `    environment:`, `      POSTGRES_USER: app_user`, `      POSTGRES_PASSWORD: change_me_local_only`, `      POSTGRES_DB: app_db`, `    ports: ["5432:5432"]`);
      }
      if (svcs.has('mysql')) {
        lines.push(`  mysql:`, `    image: mysql:8.4`, `    environment:`, `      MYSQL_DATABASE: app_db`, `      MYSQL_USER: app_user`, `      MYSQL_PASSWORD: change_me_local_only`, `      MYSQL_ROOT_PASSWORD: root_local_only`, `    ports: ["3306:3306"]`);
      }
      if (svcs.has('redis')) lines.push(`  redis:`, `    image: redis:7-alpine`, `    ports: ["6379:6379"]`);
      if (svcs.has('minio')) lines.push(`  minio:`, `    image: minio/minio:latest`, `    command: server /data --console-address ":9001"`, `    ports: ["9000:9000", "9001:9001"]`);
      if (svcs.has('mailpit')) lines.push(`  mailpit:`, `    image: axllent/mailpit:latest`, `    ports: ["1025:1025", "8025:8025"]`);

      generated = {
        'docker-compose.yml': lines.join('\n') + '\n',
        'Dockerfile': st.dockerfile,
        '.devcontainer/devcontainer.json': JSON.stringify({
          name: `ElNeMeR DevContainer — ${st.name}`,
          dockerComposeFile: ['../docker-compose.yml'],
          service: 'app',
          workspaceFolder: '/app',
          forwardPorts: [st.port],
          customizations: { vscode: { extensions: st.vscode_exts } }
        }, null, 2),
        '.github/workflows/ci.yml': `name: CI Verification\non: [push, pull_request]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: ${st.ci_cmd}\n      - run: docker build -t smoke-check:local .\n`,
        '.env.example': `APP_ENV=development\nPORT=${st.port}\n` + (svcs.has('postgres') ? `DATABASE_URL=postgresql://app_user:change_me_local_only@postgres:5432/app_db\n` : '') + (svcs.has('redis') ? `REDIS_URL=redis://redis:6379/0\n` : '')
      };
      renderTabs();
    }

    function renderTabs() {
      const keys = Object.keys(generated);
      document.getElementById('fileTabs').innerHTML = keys.map(k => `<button class="cat-chip ${k===curTab?'active':''}" onclick="curTab='${k}';renderTabs()">${k}</button>`).join('');
      document.getElementById('fileOut').textContent = generated[curTab] || '';
    }
    function copyActiveFile() { navigator.clipboard.writeText(generated[curTab] || ''); }
    function downloadActiveFile() {
      const blob = new Blob([generated[curTab] || ''], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = curTab.split('/').pop();
      a.click();
    }
    renderStack();
  </script>
</body>
</html>
