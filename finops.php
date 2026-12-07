<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'حاسبة ومحاكي تكاليف الذكاء الاصطناعي والسحابة للشركات (LLM & Cloud FinOps 2026) | م. محمود بك النمر' : 'Enterprise LLM API & Cloud Compute FinOps Cost Simulator 2026 | ElNeMeR' ?></title>
  <meta name="description" content="<?= $isAr ? 'قارن تكلفة التوكنز الشهرية والـ Prompt Caching بين Gemini 2.5 وGPT-4.1 وo3 وClaude 4 وDeepSeek، وتكاليف السيرفرات Cloudflare Workers وAWS Lambda وCloud Run.' : 'Interactive FinOps cost calculator comparing monthly LLM API pricing & KV-cache savings (Gemini 2.5, GPT-4.1, o3, Claude 4, DeepSeek) and serverless cloud compute.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/finops.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="finops.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">💰</div>
        <div>
          <h1><?= $isAr ? 'محاكي تكاليف السحابة والذكاء الاصطناعي (FinOps 2026)' : 'Enterprise Cloud & LLM FinOps Simulator' ?></h1>
          <p><?= $isAr ? 'مقارنة دقيقة لتكلفة التوكنز، التخزين المؤقت، والاستضافة السحابية' : 'Real-Time Token, KV-Cache & Serverless Compute ROI Calculator' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="finops.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="errors.php?lang=<?= $lang ?>" class="btn">🩺 200 Error Fixes</a>
        <a href="stack-builder.php?lang=<?= $lang ?>" class="btn">🏗️ Stack Builder</a>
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
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <h2 style="margin:0; font-size:1.3rem; color:#0f172a;"><?= $isAr ? '⚙️ معاملات حجم التشغيل الشهري للشركة أو التطبيق' : '⚙️ Monthly Workload & Architecture Parameters' ?></h2>
        <button class="btn btn-primary" onclick="exportFinOpsReport()">📄 <?= $isAr ? 'تصدير تقرير الميزانية (Markdown)' : 'Export CFO Budget Report (MD)' ?></button>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:1rem;">
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'الطلبات اليومية (LLM Requests/Day)' : 'Daily AI Requests' ?></label>
          <input type="number" id="reqDay" value="25000" min="100" step="1000" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'متوسط توكنز الإدخال (Input Tokens)' : 'Avg Input Tokens / Req' ?></label>
          <input type="number" id="inTok" value="4000" min="50" step="250" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'متوسط توكنز الإخراج (Output Tokens)' : 'Avg Output Tokens / Req' ?></label>
          <input type="number" id="outTok" value="800" min="20" step="100" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'نسبة نجاح Prompt Cache (%)' : 'Prompt KV-Cache Hit %' ?></label>
          <input type="number" id="cachePct" value="65" min="0" max="95" step="5" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'طلبات API السحابية شهرياً (بالمليون)' : 'Monthly Cloud HTTP Reqs (Millions)' ?></label>
          <input type="number" id="cloudReqM" value="30" min="1" step="5" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
        <div>
          <label style="font-weight:700; font-size:0.88rem;"><?= $isAr ? 'متوسط زمن المعالجة (ms @ 512MB)' : 'Avg Compute Duration (ms @ 512MB)' ?></label>
          <input type="number" id="cpuMs" value="120" min="10" step="10" oninput="recalc()" style="width:100%; padding:0.6rem; border:1px solid #cbd5e1; border-radius:8px; margin-top:0.3rem;">
        </div>
      </div>
    </section>

    <section class="tool-card" style="padding:1.5rem; margin-bottom:1.5rem; overflow-x:auto;">
      <h3 style="margin-top:0; color:#0284c7;"><?= $isAr ? '🤖 جدول مقارنة تكلفة نماذج الذكاء الاصطناعي الشهرية (شاملاً وفر الـ Context Caching)' : '🤖 Monthly Enterprise LLM API Cost & Cache-Savings Ranking' ?></h3>
      <table style="width:100%; border-collapse:collapse; font-size:0.92rem;">
        <thead>
          <tr style="background:#f1f5f9; text-align:<?= $isAr ? 'right' : 'left' ?>;">
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Model</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Input / 1M</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Cached / 1M</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Output / 1M</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;"><?= $isAr ? 'بدون كاش شهرياً' : 'No-Cache / Mo' ?></th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;"><?= $isAr ? 'التكلفة الفعلية شهرياً' : 'With Cache / Mo' ?></th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;"><?= $isAr ? 'الوفر السنوي' : 'Annual Cache Savings' ?></th>
          </tr>
        </thead>
        <tbody id="llmBody"></tbody>
      </table>
    </section>

    <section class="tool-card" style="padding:1.5rem; margin-bottom:1.5rem; overflow-x:auto;">
      <h3 style="margin-top:0; color:#059669;"><?= $isAr ? '☁️ مقارنة تكلفة الاستضافة والحوسبة السحابية الشهرية (Serverless vs Dedicated VPS)' : '☁️ Serverless vs Dedicated Cloud Compute Monthly TCO' ?></h3>
      <table style="width:100%; border-collapse:collapse; font-size:0.92rem;">
        <thead>
          <tr style="background:#f1f5f9; text-align:<?= $isAr ? 'right' : 'left' ?>;">
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Cloud Platform</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;">Architecture Tier</th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;"><?= $isAr ? 'التكلفة الشهرية التقديرية' : 'Estimated Monthly USD' ?></th>
            <th style="padding:0.75rem; border-bottom:2px solid #cbd5e1;"><?= $isAr ? 'التوصية المعمارية' : 'Architectural Verdict' ?></th>
          </tr>
        </thead>
        <tbody id="cloudBody"></tbody>
      </table>
    </section>

    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · Enterprise Cloud & AI FinOps Observatory</p></footer>
  <script>
    const MODELS = [
      { name: 'Google Gemini 2.5 Flash', inP: 0.15, cacheP: 0.0375, outP: 0.60 },
      { name: 'DeepSeek V3 / R1 API', inP: 0.27, cacheP: 0.07, outP: 1.10 },
      { name: 'OpenAI GPT-4.1 mini', inP: 0.40, cacheP: 0.10, outP: 1.60 },
      { name: 'Google Gemini 2.5 Pro', inP: 1.25, cacheP: 0.31, outP: 10.00 },
      { name: 'OpenAI GPT-4.1', inP: 2.00, cacheP: 0.50, outP: 8.00 },
      { name: 'Anthropic Claude 4 Sonnet', inP: 3.00, cacheP: 0.30, outP: 15.00 },
      { name: 'OpenAI o3 Reasoning', inP: 10.00, cacheP: 2.50, outP: 40.00 },
      { name: 'Anthropic Claude 4 Opus', inP: 15.00, cacheP: 1.50, outP: 75.00 }
    ];
    let latestReportMd = '';

    function fmt(n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

    function recalc() {
      const reqMo = (Number(document.getElementById('reqDay').value) || 0) * 30;
      const inM = (reqMo * (Number(document.getElementById('inTok').value) || 0)) / 1e6;
      const outM = (reqMo * (Number(document.getElementById('outTok').value) || 0)) / 1e6;
      const hit = Math.min(95, Math.max(0, Number(document.getElementById('cachePct').value) || 0)) / 100;

      const rows = MODELS.map(m => {
        const rawMo = (inM * m.inP) + (outM * m.outP);
        const cachedMo = (inM * (1 - hit) * m.inP) + (inM * hit * m.cacheP) + (outM * m.outP);
        const saveYr = (rawMo - cachedMo) * 12;
        return { ...m, rawMo, cachedMo, saveYr };
      }).sort((a, b) => a.cachedMo - b.cachedMo);

      document.getElementById('llmBody').innerHTML = rows.map((r, i) => `
        <tr style="border-bottom:1px solid #e2e8f0; ${i===0?'background:#f0fdf4;font-weight:700;':''}">
          <td style="padding:0.7rem;">${i===0?'🏆 ':''}${r.name}</td>
          <td style="padding:0.7rem;">$${r.inP.toFixed(2)}</td>
          <td style="padding:0.7rem;">$${r.cacheP.toFixed(4)}</td>
          <td style="padding:0.7rem;">$${r.outP.toFixed(2)}</td>
          <td style="padding:0.7rem; color:#64748b;">${fmt(r.rawMo)}</td>
          <td style="padding:0.7rem; color:#0284c7; font-weight:700;">${fmt(r.cachedMo)}</td>
          <td style="padding:0.7rem; color:#059669; font-weight:700;">+${fmt(r.saveYr)}/yr</td>
        </tr>`).join('');

      const reqCloudM = Number(document.getElementById('cloudReqM').value) || 1;
      const durSec = (Number(document.getElementById('cpuMs').value) || 50) / 1000;
      const gbSec = reqCloudM * 1e6 * durSec * 0.5;

      const clouds = [
        { name: 'Hostinger KVM 4 Dedicated VPS (4 vCPU / 16GB)', tier: 'Fixed Bare-Metal / Container Cluster', cost: Math.max(19.99, Math.ceil(reqCloudM / 45) * 19.99), note: 'Predictable zero-egress flat monthly cap' },
        { name: 'Cloudflare Workers Paid Plan', tier: 'Global V8 Isolates (Zero Cold Start)', cost: 5 + Math.max(0, reqCloudM - 10) * 0.30 + Math.max(0, (reqCloudM * 18) - 30) * 0.02, note: 'Lowest edge latency & zero idle billing' },
        { name: 'AWS Lambda (ARM64 Graviton2)', tier: 'Event-Driven Micro-VMs', cost: (reqCloudM * 0.20) + (gbSec * 0.0000133334), note: 'Ideal for bursty async queues & VPC workloads' },
        { name: 'Google Cloud Run (Gen2 CPU Allocated)', tier: 'Serverless Containers', cost: (reqCloudM * 0.40) + (gbSec * 0.000018), note: 'Full Docker container portability & autoscaling' },
        { name: 'Vercel Pro Serverless Functions', tier: 'Managed Frontend + Edge Functions', cost: 20 + (reqCloudM * 0.60) + (gbSec * 0.000028), note: 'Fastest DX for Next.js preview workflows' }
      ].sort((a, b) => a.cost - b.cost);

      document.getElementById('cloudBody').innerHTML = clouds.map((c, i) => `
        <tr style="border-bottom:1px solid #e2e8f0; ${i===0?'background:#eff6ff;font-weight:700;':''}">
          <td style="padding:0.7rem;">${i===0?'⚡ ':''}${c.name}</td>
          <td style="padding:0.7rem;">${c.tier}</td>
          <td style="padding:0.7rem; color:#0284c7; font-weight:700;">${fmt(c.cost)}</td>
          <td style="padding:0.7rem; color:#475569;">${c.note}</td>
        </tr>`).join('');

      latestReportMd = `# Enterprise AI & Cloud FinOps Estimate (2026)\nGenerated via https://tools.elnemer-ai.com/dev/finops.php\n\n` +
        `- Monthly AI Requests: ${reqMo.toLocaleString()} (${inM.toFixed(1)}M Input / ${outM.toFixed(1)}M Output Tokens @ ${(hit*100).toFixed(0)}% Cache Hit)\n` +
        `- Top Cost-Efficient LLM: **${rows[0].name}** at **${fmt(rows[0].cachedMo)}/mo** (saves ${fmt(rows[0].saveYr)}/yr via Prompt Caching)\n` +
        `- Top Cloud Compute Option: **${clouds[0].name}** at **${fmt(clouds[0].cost)}/mo**\n`;
    }

    function exportFinOpsReport() {
      navigator.clipboard.writeText(latestReportMd);
      alert('Copied CFO Markdown FinOps Report to clipboard!');
    }
    recalc();
  </script>
</body>
</html>
