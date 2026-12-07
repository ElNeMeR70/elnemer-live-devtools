<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
header('Content-Type: application/json; charset=utf-8');

$action = isset($_GET['action']) ? trim(strtolower($_GET['action'])) : 'info';

function genUuidV7(): string {
    $ms = (int) round(microtime(true) * 1000);
    $timeHex = str_pad(dechex($ms), 12, '0', STR_PAD_LEFT);
    $rand = random_bytes(10);
    $rand[0] = chr((ord($rand[0]) & 0x0f) | 0x70);
    $rand[2] = chr((ord($rand[2]) & 0x3f) | 0x80);
    $hex = $timeHex . bin2hex($rand);
    return sprintf('%s-%s-%s-%s-%s', substr($hex, 0, 8), substr($hex, 8, 4), substr($hex, 12, 4), substr($hex, 16, 4), substr($hex, 20, 12));
}

switch ($action) {
    case 'uuidv7':
        $count = isset($_GET['count']) ? max(1, min(50, (int) $_GET['count'])) : 5;
        $list = [];
        for ($i = 0; $i < $count; $i++) { $list[] = genUuidV7(); }
        echo json_encode(['ok' => true, 'spec' => 'RFC 9562 UUIDv7', 'count' => $count, 'uuids' => $list], JSON_PRETTY_PRINT);
        break;

    case 'ip':
        $ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
        $ip = trim(explode(',', $ip)[0]);
        echo json_encode([
            'ok' => true,
            'ip' => $ip,
            'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
            'accept_language' => $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '',
            'https' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
            'utc_iso' => gmdate('Y-m-d\TH:i:s\Z'),
            'unix' => time(),
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        break;

    case 'hash':
        $text = isset($_GET['text']) ? (string) $_GET['text'] : 'ElNeMeR-2026';
        $algo = isset($_GET['algo']) ? strtolower(trim($_GET['algo'])) : 'sha256';
        $allowed = ['sha256', 'sha384', 'sha512', 'sha1', 'md5'];
        if (!in_array($algo, $allowed, true)) { $algo = 'sha256'; }
        echo json_encode([
            'ok' => true,
            'algorithm' => $algo,
            'byte_length' => strlen($text),
            'hex' => hash($algo, $text),
            'base64' => base64_encode(hash($algo, $text, true)),
        ], JSON_PRETTY_PRINT);
        break;

    case 'cidr':
        $cidr = isset($_GET['cidr']) ? trim($_GET['cidr']) : '10.20.0.0/22';
        if (!preg_match('#^(\d{1,3}(?:\.\d{1,3}){3})/(\d{1,2})$#', $cidr, $m) || (int)$m[2] > 32 || ip2long($m[1]) === false) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Invalid IPv4 CIDR (example: 10.20.0.0/22)']);
            break;
        }
        $ipLong = ip2long($m[1]);
        $prefix = (int) $m[2];
        $mask = $prefix === 0 ? 0 : ((-1 << (32 - $prefix)) & 0xFFFFFFFF);
        $net = $ipLong & $mask;
        $bcast = $net | (~$mask & 0xFFFFFFFF);
        $hosts = $prefix >= 31 ? ($prefix === 32 ? 1 : 2) : max(0, ($bcast - $net - 1));
        echo json_encode([
            'ok' => true,
            'cidr' => $cidr,
            'network' => long2ip($net),
            'netmask' => long2ip($mask),
            'broadcast' => long2ip($bcast),
            'first_host' => long2ip($prefix >= 31 ? $net : $net + 1),
            'last_host' => long2ip($prefix >= 31 ? $bcast : $bcast - 1),
            'usable_hosts' => $hosts,
        ], JSON_PRETTY_PRINT);
        break;

    case 'zatca-tlv':
        $fields = [
            1 => isset($_GET['seller']) ? (string) $_GET['seller'] : 'El-Nemer Digital Solutions',
            2 => isset($_GET['vat']) ? (string) $_GET['vat'] : '300000000000003',
            3 => isset($_GET['time']) ? (string) $_GET['time'] : gmdate('Y-m-d\TH:i:s\Z'),
            4 => isset($_GET['total']) ? (string) $_GET['total'] : '1150.00',
            5 => isset($_GET['tax']) ? (string) $_GET['tax'] : '150.00',
        ];
        $bin = '';
        foreach ($fields as $tag => $val) {
            $len = strlen($val);
            if ($len > 255) { $val = substr($val, 0, 255); $len = 255; }
            $bin .= chr($tag) . chr($len) . $val;
        }
        echo json_encode([
            'ok' => true,
            'standard' => 'ZATCA e-Invoicing TLV QR Base64',
            'tlv_base64' => base64_encode($bin),
            'fields' => $fields,
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
        break;

    case 'iban':
        $raw = strtoupper(preg_replace('/\s+/', '', $_GET['iban'] ?? 'SA0380000000608010167519'));
        if (!preg_match('/^[A-Z]{2}[0-9]{2}[A-Z0-9]{10,30}$/', $raw)) {
            echo json_encode(['ok' => true, 'iban' => $raw, 'valid' => false]);
            break;
        }
        $rearr = substr($raw, 4) . substr($raw, 0, 4);
        $num = '';
        for ($i = 0, $n = strlen($rearr); $i < $n; $i++) {
            $c = ord($rearr[$i]);
            $num .= ($c >= 65 && $c <= 90) ? (string)($c - 55) : $rearr[$i];
        }
        $rem = 0;
        for ($i = 0, $n = strlen($num); $i < $n; $i++) {
            $rem = ($rem * 10 + (int)$num[$i]) % 97;
        }
        echo json_encode([
            'ok' => true,
            'iban' => trim(chunk_split($raw, 4, ' ')),
            'country' => substr($raw, 0, 2),
            'length' => strlen($raw),
            'valid' => ($rem === 1),
        ], JSON_PRETTY_PRINT);
        break;

    case 'headers':
        $hdrs = [];
        foreach ($_SERVER as $k => $v) {
            if (strpos($k, 'HTTP_') === 0) {
                $name = str_replace(' ', '-', ucwords(strtolower(str_replace('_', ' ', substr($k, 5)))));
                if (strtolower($name) !== 'cookie') { $hdrs[$name] = $v; }
            }
        }
        echo json_encode(['ok' => true, 'headers' => $hdrs], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        break;

    default:
        echo json_encode([
            'ok' => true,
            'service' => 'ElNeMeR Free CORS Developer Micro-API v9.0.0',
            'docs' => 'https://tools.elnemer-ai.com/dev/api-docs.php',
            'endpoints' => ['uuidv7', 'ip', 'hash', 'cidr', 'zatca-tlv', 'iban', 'headers'],
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
}
