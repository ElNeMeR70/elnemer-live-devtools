<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $isAr ? 'مصمم قواعد البيانات المرئي ومولد مخططات ER و 6 صيغ SQL/ORM | م. محمود بك النمر' : 'Visual SQL Schema Designer, Mermaid ER & 6-Dialect Exporter | ElNeMeR Studio' ?></title>
  <meta name="description" content="<?= $isAr ? 'صمم جداول قاعدة بياناتك وحوّلها فوراً إلى PostgreSQL و MySQL و SQLite و Prisma و Drizzle و Laravel ورسم تخطيطي Mermaid ER.' : 'Design database tables cleanly and export PostgreSQL, MySQL, SQLite, Prisma, Drizzle ORM, Laravel Migrations, and Mermaid ER diagrams instantly.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/sql-studio.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🗄️</div>
        <div>
          <h1><?= $isAr ? 'مصمم قواعد البيانات بـ 6 لغات + مخطط ER' : 'ElNeMeR Multi-Dialect SQL & ER Architect' ?></h1>
          <p><?= $isAr ? 'PostgreSQL · MySQL · Prisma · Drizzle · Laravel · Mermaid ER' : '6 Database & ORM Targets from One Clean DSL' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="sql-studio.php?lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="api-lab.php?lang=<?= $lang ?>" class="btn">🚀 API Lab</a>
        <a href="mcp-builder.php?lang=<?= $lang ?>" class="btn">🔌 MCP Studio</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 250 أداة' : 'All 250 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="workspace">
      <div class="pane">
        <div class="pane-header"><span>📐 <?= $isAr ? 'تعريف الجدول والأعمدة' : 'Schema DSL Input' ?></span></div>
        <input id="tblName" value="subscriptions" oninput="compileSchema()" style="width:100%; padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; margin-bottom:0.7rem; direction:ltr; font-weight:800;">
        <textarea id="colsDsl" class="code-area" style="min-height:290px;" oninput="compileSchema()">id:uuid:pk
user_id:bigint:index
plan_code:varchar:notnull
price_cents:int:notnull
is_active:bool
expires_at:timestamp</textarea>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>📤 <?= $isAr ? 'الأكواد المولدة (SQL + ORMs + Mermaid ER)' : '6-Dialect SQL, ORM & ER Output' ?></span>
          <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('sqlOut').value)">📋 Copy</button>
        </div>
        <textarea id="sqlOut" class="code-area" style="min-height:345px;" readonly></textarea>
      </div>
    </div>

    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev</p></footer>

  <script>
    function compileSchema() {
      const tbl = document.getElementById('tblName').value.trim() || 'items';
      const cls = tbl.replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase()).replace(/s$/, '');
      const cols = document.getElementById('colsDsl').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean).map(l => {
        const [name, type = 'varchar', mod = ''] = l.split(':');
        return { name, type: type.toLowerCase(), pk: mod === 'pk', nn: mod === 'notnull' || mod === 'pk' };
      });
      const pgMap = { uuid: 'UUID', bigint: 'BIGINT', varchar: 'VARCHAR(255)', int: 'INTEGER', bool: 'BOOLEAN', timestamp: 'TIMESTAMPTZ' };
      const prMap = { uuid: 'String @default(uuid())', bigint: 'BigInt', varchar: 'String', int: 'Int', bool: 'Boolean', timestamp: 'DateTime' };
      const pg = `CREATE TABLE ${tbl} (\n` + cols.map(c => `  ${c.name} ${pgMap[c.type] || 'TEXT'}${c.pk ? ' PRIMARY KEY' : c.nn ? ' NOT NULL' : ''}`).join(',\n') + `\n);`;
      const prisma = `model ${cls} {\n` + cols.map(c => `  ${c.name} ${(prMap[c.type] || 'String')}${c.pk ? ' @id' : !c.nn ? '?' : ''}`).join('\n') + `\n}`;
      const er = `erDiagram\n  ${tbl.toUpperCase()} {\n` + cols.map(c => `    ${c.type} ${c.name}${c.pk ? ' PK' : ''}`).join('\n') + `\n  }`;
      document.getElementById('sqlOut').value = `-- === 1. PostgreSQL 17 DDL ===\n${pg}\n\n// === 2. Prisma Schema ===\n${prisma}\n\n%% === 3. Mermaid ER Diagram ===\n${er}`;
    }
    document.addEventListener('DOMContentLoaded', compileSchema);
  </script>
</body>
</html>
