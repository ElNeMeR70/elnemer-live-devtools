<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$rawDomain = isset($_GET['domain']) ? trim(strtolower($_GET['domain'])) : '';
$rawDomain = preg_replace('#^https?://#', '', $rawDomain);
$rawDomain = explode('/', $rawDomain)[0];
$rawDomain = explode(':', $rawDomain)[0];

$report = null;
$errorMsg = '';

if ($rawDomain !== '') {
    if (!preg_match('/^[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?)+$/', $rawDomain)) {
        $errorMsg = $isAr ? 'يرجى إدخال اسم نطاق عام صحيح (مثال: elnemer-ai.com).' : 'Please enter a valid public domain name (e.g., elnemer-ai.com).';
    } else {
        $resolvedIp = @gethostbyname($rawDomain);
        if ($resolvedIp === $rawDomain || !filter_var($resolvedIp, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            $errorMsg = $isAr ? 'تعذر فحص النطاق أو أنه يشير إلى عنوان خاص محظور أمنياً.' : 'Unable to resolve public IPv4 or blocked private/reserved range.';
        } else {
            $t0 = microtime(true);
            $ch = curl_init('https://' . $rawDomain . '/');
            $respHeaders = [];
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_FOLLOWLOCATION => true,
                CURLOPT_MAXREDIRS => 3,
                CURLOPT_TIMEOUT => 6,
                CURLOPT_CONNECTTIMEOUT => 4,
                CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; ElNeMeR-Security-Radar/1.0; +https://tools.elnemer-ai.com/dev/radar.php)',
                CURLOPT_SSL_VERIFYPEER => true,
                CURLOPT_RANGE => '0-32767',
                CURLOPT_HEADERFUNCTION => function($curl, $hline) use (&$respHeaders) {
                    $len = strlen($hline);
                    $parts = explode(':', $hline, 2);
                    if (count($parts) === 2) {
                        $respHeaders[strtolower(trim($parts[0]))] = trim($parts[1]);
                    }
                    return $len;
                }
            ]);
            $htmlBody = @curl_exec($ch);
            $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $ttfbMs = (int) round(curl_getinfo($ch, CURLINFO_STARTTRANSFER_TIME) * 1000);
            if ($ttfbMs <= 0) { $ttfbMs = (int) round((microtime(true) - $t0) * 1000); }
            curl_close($ch);

            $secChecks = [
                'strict-transport-security' => ['label' => 'HSTS (HTTPS Enforcement)', 'pts' => 20],
                'content-security-policy'   => ['label' => 'Content-Security-Policy (XSS Guard)', 'pts' => 20],
                'x-content-type-options'    => ['label' => 'X-Content-Type-Options (nosniff)', 'pts' => 12],
                'x-frame-options'           => ['label' => 'X-Frame-Options (Clickjacking)', 'pts' => 12],
                'referrer-policy'           => ['label' => 'Referrer-Policy', 'pts' => 8],
                'permissions-policy'        => ['label' => 'Permissions-Policy', 'pts' => 8],
            ];
            $score = ($httpCode >= 200 && $httpCode < 400) ? 10 : 0;
            $headerResults = [];
            foreach ($secChecks as $hk => $meta) {
                $present = isset($respHeaders[$hk]);
                if ($present) { $score += $meta['pts']; }
                $headerResults[] = ['header' => $hk, 'label' => $meta['label'], 'present' => $present, 'val' => $present ? substr($respHeaders[$hk], 0, 90) : 'Missing'];
            }

            // DNS SPF & DMARC checks
            $txtRecords = @dns_get_record($rawDomain, DNS_TXT) ?: [];
            $dmarcRecords = @dns_get_record('_dmarc.' . $rawDomain, DNS_TXT) ?: [];
            $hasSpf = false; $hasDmarc = false;
            foreach ($txtRecords as $r) { if (isset($r['txt']) && stripos($r['txt'], 'v=spf1') !== false) $hasSpf = true; }
            foreach ($dmarcRecords as $r) { if (isset($r['txt']) && stripos($r['txt'], 'v=DMARC1') !== false) $hasDmarc = true; }
            if ($hasSpf) $score += 5;
            if ($hasDmarc) $score += 5;
            $score = min(100, $score);

            $grade = $score >= 90 ? 'A+' : ($score >= 78 ? 'A' : ($score >= 62 ? 'B' : ($score >= 45 ? 'C' : ($score >= 30 ? 'D' : 'F'))));

            $pageTitle = ''; $metaDesc = '';
            if (is_string($htmlBody) && $htmlBody !== '') {
                if (preg_match('/<title[^>]*>(.*?)<\/title>/is', $htmlBody, $m)) $pageTitle = trim(strip_tags($m[1]));
                if (preg_match('/<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']/i', $htmlBody, $m)) $metaDesc = trim($m[1]);
            }

            $report = [
                'domain' => $rawDomain,
                'ip' => $resolvedIp,
                'http_code' => $httpCode,
                'ttfb_ms' => $ttfbMs,
                'score' => $score,
                'grade' => $grade,
                'headers' => $headerResults,
                'has_spf' => $hasSpf,
                'has_dmarc' => $hasDmarc,
                'title' => $pageTitle,
                'desc' => $metaDesc,
                'server' => isset($respHeaders['server']) ? $respHeaders['server'] : 'Hidden / Edge',
            ];
        }
    }
}
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $rawDomain ? htmlspecialchars("Security & SEO Audit for {$rawDomain} — ElNeMeR Radar") : ($isAr ? 'رادار فحص أمان وسرعة وسيو المواقع الحي + شارة التوثيق | م. محمود بك النمر' : 'Live Website Security, DNS & SEO Audit Radar | ElNeMeR Studio') ?></title>
  <meta name="description" content="<?= $isAr ? 'افحص أي موقع في 3 ثوانٍ: ترويسات الأمان HSTS/CSP، سرعة السيرفر TTFB، سجلات البريد SPF/DMARC، وفحص السيو مع شارة توثيق رسمية مجانية لموقعك.' : 'Instant live website security headers, TTFB latency, SPF/DMARC DNS, and SEO scanner with an embeddable verification SVG badge.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/radar.php<?= $isAr ? '' : '?lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="radar.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🛡️</div>
        <div>
          <h1><?= $isAr ? 'رادار النمر لفحص أمان وسرعة المواقع' : 'ElNeMeR Live Security & SEO Radar' ?></h1>
          <p><?= $isAr ? 'فحص فوري للترويسات وDNS والسرعة + شارة توثيق لموقعك' : 'Live HTTP Headers, TTFB, SPF/DMARC & Verified Badge' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="radar.php?lang=<?= $isAr ? 'en' : 'ar' ?><?= $rawDomain ? '&domain='.urlencode($rawDomain) : '' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="ai-rules.php?lang=<?= $lang ?>" class="btn">🤖 AI Rules</a>
        <a href="arena.php?lang=<?= $lang ?>" class="btn">🎮 Cyber Arena</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 250 أداة' : 'All 250 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <span class="pill">🛡️ Live Real-Time Domain Security, DNS & SEO Scanner</span>
      <h2><?= $isAr ? 'افحص أمان وسرعة موقعك في 3 ثوانٍ واحصل على شارة التوثيق' : 'Scan Any Domain in 3 Seconds & Claim Your Security Badge' ?></h2>
      <form method="GET" action="radar.php" style="max-width:680px; margin:1.25rem auto 0; display:flex; gap:0.6rem; flex-wrap:wrap;">
        <input type="hidden" name="lang" value="<?= $lang ?>">
        <input type="text" name="domain" value="<?= htmlspecialchars($rawDomain ?: 'elnemer-ai.com') ?>" placeholder="example.com" style="flex:1; min-width:220px; padding:0.9rem 1.15rem; border-radius:12px; border:1px solid #cbd5e1; font-size:1rem; direction:ltr;">
        <button type="submit" class="btn btn-primary" style="padding:0.9rem 1.5rem; font-size:0.96rem;">🔍 <?= $isAr ? 'افحص الموقع الآن' : 'Run Live Audit' ?></button>
      </form>
    </section>

    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <?php if ($errorMsg): ?>
      <div class="seo-box" style="border-color:#fca5a5; background:#fef2f2; color:#991b1b; font-weight:700;">⚠️ <?= htmlspecialchars($errorMsg) ?></div>
    <?php endif; ?>

    <?php if ($report):
      $badgeImg = "https://tools.elnemer-ai.com/dev/badge.php?domain=" . urlencode($report['domain']) . "&grade=" . urlencode($report['grade']);
      $auditLink = "https://tools.elnemer-ai.com/dev/radar.php?domain=" . urlencode($report['domain']);
      $mdBadge = "[![ElNeMeR Security Radar]({$badgeImg})]({$auditLink})";
      $htmlBadge = '<a href="' . $auditLink . '" target="_blank" rel="noopener"><img src="' . $badgeImg . '" alt="Verified by ElNeMeR Security Radar"></a>';
    ?>
      <div class="workspace">
        <div class="pane">
          <div class="pane-header">
            <span>🏆 <?= htmlspecialchars($report['domain']) ?> (<?= htmlspecialchars($report['ip']) ?>)</span>
            <span class="pill" style="font-size:1.1rem; margin:0;"><?= htmlspecialchars($report['grade']) ?> · <?= $report['score'] ?>/100</span>
          </div>
          <p style="margin-bottom:0.6rem;"><strong>⚡ HTTP Status:</strong> <code><?= $report['http_code'] ?></code> · <strong>TTFB:</strong> <code><?= $report['ttfb_ms'] ?> ms</code> · <strong>Server:</strong> <code><?= htmlspecialchars($report['server']) ?></code></p>
          <p style="margin-bottom:0.6rem;"><strong>📧 Email DNS:</strong> SPF: <?= $report['has_spf'] ? '✅ Present' : '❌ Missing' ?> · DMARC: <?= $report['has_dmarc'] ? '✅ Present' : '❌ Missing' ?></p>
          <p style="margin-bottom:0.9rem;"><strong>🔎 SEO Title:</strong> <?= htmlspecialchars($report['title'] ?: 'N/A') ?></p>
          <div style="display:grid; gap:0.45rem;">
            <?php foreach ($report['headers'] as $hr): ?>
              <div style="padding:0.55rem 0.75rem; border-radius:8px; background:<?= $hr['present'] ? '#f0fdf4' : '#fff7ed' ?>; border:1px solid <?= $hr['present'] ? '#bbf7d0' : '#fed7aa' ?>; font-size:0.86rem;">
                <?= $hr['present'] ? '✅' : '⚠️' ?> <strong><?= htmlspecialchars($hr['label']) ?>:</strong> <code><?= htmlspecialchars($hr['val']) ?></code>
              </div>
            <?php endforeach; ?>
          </div>
        </div>

        <div class="pane">
          <div class="pane-header"><span>🎖️ <?= $isAr ? 'شارة التوثيق الرسمية لموقعك أو مستودعك' : 'Official Verification Badge for Your Site / README' ?></span></div>
          <div style="padding:1rem; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; text-align:center; margin-bottom:1rem;">
            <img src="<?= htmlspecialchars($badgeImg) ?>" alt="Security Badge">
          </div>
          <p style="font-size:0.85rem; font-weight:700; margin-bottom:0.35rem;">Markdown (GitHub README.md):</p>
          <textarea class="code-area" style="min-height:70px; margin-bottom:0.75rem;" readonly onclick="this.select()"><?= htmlspecialchars($mdBadge) ?></textarea>
          <p style="font-size:0.85rem; font-weight:700; margin-bottom:0.35rem;">HTML Website Footer Embed:</p>
          <textarea class="code-area" style="min-height:85px;" readonly onclick="this.select()"><?= htmlspecialchars($htmlBadge) ?></textarea>
        </div>
      </div>
    <?php endif; ?>

    <div class="ad-box" style="margin-top:1.8rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev/radar.php</p></footer>
</body>
</html>
