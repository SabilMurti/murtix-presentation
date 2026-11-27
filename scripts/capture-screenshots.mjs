import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'screenshots');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/mnt/c/Program Files/Google/Chrome/Application/chrome.exe',
  '/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
].filter(Boolean);

function resolveChrome() {
  for (const bin of CHROME_CANDIDATES) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error('Tidak ditemukan browser Chromium/Chrome/Edge untuk menangkap screenshot.');
}

function toBrowserPath(filePath) {
  const isWindowsBin = process.platform === 'linux' && resolveChrome().startsWith('/mnt/');
  if (!isWindowsBin) return filePath;
  return execFileSync('wslpath', ['-w', filePath], { encoding: 'utf8' }).trim();
}

function captureUrl(chromeBin, targetUrl, outputPng, width, height, deviceScale = 2, budgetMs = 4500) {
  const outArg = toBrowserPath(outputPng);
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--force-device-scale-factor=${deviceScale}`,
    `--window-size=${width},${height}`,
    `--virtual-time-budget=${budgetMs}`,
    `--screenshot=${outArg}`,
    targetUrl,
  ];
  execFileSync(chromeBin, args, { stdio: 'ignore' });
}

function captureHtml(chromeBin, htmlContent, outputPng, width, height) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'murtix-shot-'));
  const htmlPath = path.join(tmpDir, 'scene.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  try {
    const fileUrl = chromeBin.startsWith('/mnt/')
      ? `file:///${toBrowserPath(htmlPath).replace(/\\/g, '/')}`
      : `file://${htmlPath}`;
    captureUrl(chromeBin, fileUrl, outputPng, width, height, 2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function liveRenderedHasJargon(chromeBin, targetUrl) {
  try {
    const dom = execFileSync(
      chromeBin,
      ['--headless=new', '--disable-gpu', '--virtual-time-budget=6000', '--dump-dom', targetUrl],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    );
    return /sqlite|multi-tenant|saas/i.test(dom);
  } catch {
    return true;
  }
}

async function isMurtixLive(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const text = await res.text();
    return /murtix/i.test(text) && !/zhetix/i.test(text);
  } catch {
    return false;
  }
}

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Plus Jakarta Sans", "Segoe UI", -apple-system, sans-serif;
    background: #FDFBF7;
    color: #111111;
    -webkit-font-smoothing: antialiased;
  }
  .serif { font-family: Georgia, "Times New Roman", serif; letter-spacing: -0.025em; }
  .mono { font-family: "JetBrains Mono", Consolas, monospace; font-variant-numeric: tabular-nums; }
  .badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
  .badge-sage { background: #EDF3EC; color: #346538; }
  .badge-sky { background: #E1F3FE; color: #1F6C9F; }
  .badge-ochre { background: #FBF3DB; color: #956400; }
  .badge-rose { background: #FDEBEC; color: #9F2F2D; }
  .card { background: #FFFFFF; border: 1px solid #EAEAEA; border-radius: 14px; }
`;

function buildStorefrontHtml() {
  const products = [
    {
      name: 'Es Kopi Susu Gula Aren BC',
      cat: 'Minuman • Kuliner',
      price: 'Rp 10.000',
      orig: 'Rp 12.000',
      tag: 'Flash Sale',
      tone: 'rose',
      accent: '#EDE4D6',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><rect x="14" y="14" width="20" height="24" rx="4" stroke="#2F3437" stroke-width="2"/><path d="M12 14h24M19 8h10l1 6H18l1-6Z" stroke="#2F3437" stroke-width="2"/><path d="M14 25h20" stroke="#9F2F2D" stroke-width="2" stroke-dasharray="3 2"/></svg>',
    },
    {
      name: 'Risoles Mayo Isi 3 (Hangat)',
      cat: 'Snack • Tata Boga',
      price: 'Rp 8.000',
      orig: '',
      tag: 'Terlaris',
      tone: 'sage',
      accent: '#EFE8D8',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><rect x="8" y="20" width="32" height="14" rx="7" stroke="#2F3437" stroke-width="2"/><path d="M15 27h18M18 14c0-2 2-3 2-5M24 14c0-2 2-3 2-5M30 14c0-2 2-3 2-5" stroke="#346538" stroke-width="2" stroke-linecap="round"/></svg>',
    },
    {
      name: 'Tote Bag Kanvas Edisi DKV',
      cat: 'Merchandise • DKV',
      price: 'Rp 38.000',
      orig: 'Rp 45.000',
      tag: 'Pre-Order',
      tone: 'sky',
      accent: '#E2ECF3',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><rect x="11" y="16" width="26" height="24" rx="3" stroke="#2F3437" stroke-width="2"/><path d="M18 16v-3a6 6 0 0 1 12 0v3" stroke="#2F3437" stroke-width="2"/><circle cx="24" cy="28" r="5" stroke="#1F6C9F" stroke-width="2"/></svg>',
    },
    {
      name: 'Paket ATK Ujian Lengkap',
      cat: 'ATK • Pemasaran',
      price: 'Rp 15.000',
      orig: '',
      tag: 'Tersedia',
      tone: 'sage',
      accent: '#E6EEE5',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><rect x="12" y="10" width="20" height="28" rx="2" stroke="#2F3437" stroke-width="2"/><path d="M16 17h12M16 23h10M16 29h8" stroke="#346538" stroke-width="2" stroke-linecap="round"/><path d="M35 14l4 4-11 11-4 1 1-4 10-12Z" stroke="#2F3437" stroke-width="2"/></svg>',
    },
    {
      name: 'Bento Ayam Katsu Sambal Matah',
      cat: 'Makanan • Kuliner',
      price: 'Rp 16.000',
      orig: '',
      tag: 'Pre-Order',
      tone: 'ochre',
      accent: '#F4ECDA',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><rect x="9" y="13" width="30" height="22" rx="4" stroke="#2F3437" stroke-width="2"/><path d="M24 13v22M9 24h15" stroke="#956400" stroke-width="2"/><circle cx="31.5" cy="24" r="4" stroke="#2F3437" stroke-width="2"/></svg>',
    },
    {
      name: 'Jasa Cetak & Jilid Makalah',
      cat: 'Jasa • Unit Produksi',
      price: 'Rp 5.000',
      orig: '',
      tag: 'Tersedia',
      tone: 'sky',
      accent: '#E7EEF2',
      svg: '<svg width="46" height="46" viewBox="0 0 48 48" fill="none"><path d="M15 16V10h18v6" stroke="#2F3437" stroke-width="2"/><rect x="9" y="16" width="30" height="16" rx="3" stroke="#2F3437" stroke-width="2"/><rect x="15" y="26" width="18" height="12" rx="1" fill="#FDFBF7" stroke="#1F6C9F" stroke-width="2"/></svg>',
    },
  ];

  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { padding: 20px 28px; background: #FDFBF7; }
    .nav { display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid #EAEAEA; margin-bottom: 16px; }
    .hero { display: grid; grid-template-columns: 1.55fr 1fr; gap: 14px; margin-bottom: 14px; }
    .banner { background: #111111; color: #FDFBF7; border-radius: 16px; padding: 20px 24px; display: flex; flex-direction: column; justify-content: space-between; }
    .flash { background: #FBF3DB; border: 1px solid #EBD9A5; border-radius: 16px; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .thumb { height: 78px; border-radius: 10px; margin-bottom: 9px; display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; position: relative; }
    .btn { background: #111111; color: #fff; border: none; border-radius: 8px; padding: 7px 13px; font-size: 11px; font-weight: 600; }
  </style></head><body>
    <div class="nav">
      <div style="display:flex;align-items:center;gap:11px;">
        <div style="width:34px;height:34px;border-radius:9px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;" class="mono">BC</div>
        <div><div style="font-weight:700;font-size:14px;">Business Center SMK Nusantara</div><div class="mono" style="font-size:11px;color:#787774;">demo.murtix.cloud • Katalog & Pre-Order</div></div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <div style="background:#fff;border:1px solid #EAEAEA;border-radius:999px;padding:7px 14px;font-size:11px;color:#787774;width:220px;">Cari produk, snack, jasa...</div>
        <div style="background:#EDF3EC;color:#346538;padding:7px 12px;border-radius:999px;font-size:11px;font-weight:700;">Buka • 07:00–15:30</div>
        <div class="btn">Keranjang (2)</div>
      </div>
    </div>
    <div class="hero">
      <div class="banner">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.14);color:#FDFBF7;">Katalog Resmi Business Center</span>
          <h1 class="serif" style="font-size:30px;line-height:1.12;margin-top:10px;font-weight:500;">Pesan produk jurusan dari HP, ambil tanpa antre saat istirahat.</h1>
        </div>
        <div style="display:flex;gap:10px;align-items:center;margin-top:12px;">
          <span class="mono" style="background:#FDFBF7;color:#111;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:700;">Kupon Aktif: FORUM10</span>
          <span style="font-size:11px;color:#CFCBC4;">Diskon 10% • Cash Nominal Pas & QRIS</span>
        </div>
      </div>
      <div class="flash">
        <div>
          <span class="badge badge-ochre">Event Flash Sale Istirahat 1</span>
          <h2 class="serif" style="font-size:22px;margin-top:8px;color:#111;">Promo Paket Kuliner & DKV</h2>
          <p style="font-size:11px;color:#5B4A1E;margin-top:4px;line-height:1.45;">Berlaku otomatis untuk seluruh pesanan online sebelum pukul 12:00 WIB.</p>
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;" class="mono">
          <div style="background:#fff;padding:6px 11px;border-radius:8px;text-align:center;"><div style="font-size:16px;font-weight:700;">01</div><div style="font-size:9px;color:#787774;">JAM</div></div>
          <div style="background:#fff;padding:6px 11px;border-radius:8px;text-align:center;"><div style="font-size:16px;font-weight:700;">42</div><div style="font-size:9px;color:#787774;">MNT</div></div>
          <div style="background:#fff;padding:6px 11px;border-radius:8px;text-align:center;"><div style="font-size:16px;font-weight:700;">18</div><div style="font-size:9px;color:#787774;">DTK</div></div>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:12px;">
      <span class="btn" style="border-radius:999px;">Semua Produk (24)</span>
      <span style="background:#fff;border:1px solid #EAEAEA;border-radius:999px;padding:6px 13px;font-size:11px;">Minuman & Snack</span>
      <span style="background:#fff;border:1px solid #EAEAEA;border-radius:999px;padding:6px 13px;font-size:11px;">Merchandise DKV</span>
      <span style="background:#fff;border:1px solid #EAEAEA;border-radius:999px;padding:6px 13px;font-size:11px;">ATK & Jasa Cetak</span>
      <span style="background:#fff;border:1px solid #EAEAEA;border-radius:999px;padding:6px 13px;font-size:11px;">Pre-Order Makan Siang</span>
    </div>
    <div class="grid">
      ${products.map((p) => `
        <div class="card" style="padding:11px 12px;">
          <div class="thumb" style="background:${p.accent};">
            <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;">
              <span class="badge badge-${p.tone}" style="font-size:10px;padding:3px 8px;">${p.tag}</span>
              <span class="mono" style="font-size:9.5px;color:#2F3437;background:rgba(255,255,255,0.88);padding:2px 7px;border-radius:5px;width:fit-content;">Tersedia</span>
            </div>
            <div style="opacity:0.85;">${p.svg}</div>
          </div>
          <div style="font-size:10.5px;color:#787774;">${p.cat}</div>
          <div style="font-size:13px;font-weight:700;margin-top:2px;color:#111;">${p.name}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px;">
            <div>
              <span class="mono" style="font-size:14px;font-weight:700;">${p.price}</span>
              ${p.orig ? `<span class="mono" style="font-size:10.5px;color:#787774;text-decoration:line-through;margin-left:5px;">${p.orig}</span>` : ''}
            </div>
            <span class="btn" style="padding:5px 10px;font-size:10.5px;">+ Tambah</span>
          </div>
        </div>
      `).join('')}
    </div>
  </body></html>`;
}

function buildCheckoutMobileHtml() {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { padding: 24px 22px; background: #FDFBF7; width: 100%; max-width: 500px; margin: 0 auto; }
    .box { background: #fff; border: 1px solid #EAEAEA; border-radius: 16px; padding: 18px; margin-bottom: 14px; }
    .chip { border: 1px solid #EAEAEA; background: #F7F6F3; border-radius: 10px; padding: 10px 4px; text-align: center; font-size: 13px; font-weight: 700; }
    .chip-active { background: #111; color: #fff; border-color: #111; }
  </style></head><body>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
      <div><div style="font-size:19px;font-weight:700;">Checkout Pesanan</div><div class="mono" style="font-size:12px;color:#787774;">demo.murtix.cloud/checkout</div></div>
      <span class="badge badge-sage" style="font-size:12px;padding:6px 12px;">2 Item</span>
    </div>
    <div class="box">
      <div style="font-size:12px;font-weight:700;color:#787774;text-transform:uppercase;margin-bottom:10px;">Data Pemesan</div>
      <div style="font-size:14px;font-weight:600;padding:11px 13px;border:1px solid #EAEAEA;border-radius:10px;background:#FDFBF7;margin-bottom:8px;">Ibu Ratna Dewi — Guru Pemasaran</div>
      <div style="font-size:14px;padding:11px 13px;border:1px solid #EAEAEA;border-radius:10px;background:#FDFBF7;color:#2F3437;">Ruang Guru • Ambil Istirahat 1</div>
    </div>
    <div class="box">
      <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px;"><span>1x Es Kopi Susu (Less Sugar)</span><span class="mono" style="font-weight:600;">Rp 10.000</span></div>
      <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:12px;"><span>2x Risoles Mayo Hangat</span><span class="mono" style="font-weight:600;">Rp 16.000</span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;background:#EDF3EC;padding:10px 12px;border-radius:10px;margin-bottom:12px;">
        <span class="mono" style="font-size:12px;font-weight:700;color:#346538;">KUPON FORUM10 (-10%)</span>
        <span class="mono" style="font-size:14px;font-weight:700;color:#346538;">-Rp 2.600</span>
      </div>
      <div style="display:flex;justify-content:space-between;border-top:1px solid #EAEAEA;padding-top:12px;font-size:17px;font-weight:700;">
        <span>Total Bayar</span><span class="mono">Rp 23.400</span>
      </div>
    </div>
    <div class="box">
      <div style="font-size:12px;font-weight:700;color:#787774;text-transform:uppercase;margin-bottom:10px;">Metode Pembayaran</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
        <div style="border:2px solid #111;border-radius:12px;padding:12px;background:#F7F6F3;">
          <div style="font-size:14px;font-weight:700;">Tunai (Cash)</div>
          <div style="font-size:12px;color:#787774;margin-top:3px;">Hitung kembalian pas</div>
        </div>
        <div style="border:1px solid #EAEAEA;border-radius:12px;padding:12px;">
          <div style="font-size:14px;font-weight:700;">QRIS Sekolah</div>
          <div style="font-size:12px;color:#787774;margin-top:3px;">Scan & unggah bukti</div>
        </div>
      </div>
      <div style="font-size:13px;font-weight:600;color:#2F3437;margin-bottom:8px;">Nominal Uang yang Dibayar (Wajib)</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;" class="mono">
        <div class="chip">Uang Pas</div>
        <div class="chip chip-active">Rp 50.000</div>
        <div class="chip">Rp 100.000</div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;background:#FBF3DB;padding:11px 13px;border-radius:10px;font-size:14px;">
        <span style="color:#956400;font-weight:600;">Kembalian Piket:</span>
        <span class="mono" style="font-weight:700;color:#111;">Rp 26.600</span>
      </div>
    </div>
    <div style="background:#111;color:#FDFBF7;border-radius:14px;padding:16px;text-align:center;font-size:15px;font-weight:700;">
      Buat Pesanan Sekarang • Rp 23.400
    </div>
  </body></html>`;
}

function buildAdminDashboardHtml() {
  const orders = [
    { code: 'MX-2611-084', buyer: 'Ibu Ratna Dewi', items: 'Es Kopi Susu, 2x Risoles Mayo', pay: 'CASH (50rb → Kembali 26.600)', total: 'Rp 23.400', status: 'Baru Masuk', tone: 'rose' },
    { code: 'MX-2611-083', buyer: 'Pak Hendra Wijaya', items: '2x Bento Ayam Katsu', pay: 'QRIS • Terverifikasi', total: 'Rp 32.000', status: 'Diproses', tone: 'ochre' },
    { code: 'MX-2611-082', buyer: 'Nadia Putri (XI PM 1)', items: 'Tote Bag Kanvas DKV', pay: 'QRIS • Lunas', total: 'Rp 38.000', status: 'Siap Diambil', tone: 'sky' },
    { code: 'MX-2611-081', buyer: 'Budi Santoso (XII PM 2)', items: 'Paket ATK Ujian', pay: 'CASH (Uang Pas)', total: 'Rp 15.000', status: 'Selesai', tone: 'sage' },
    { code: 'MX-2611-080', buyer: 'Rina Kusuma (XI AKL)', items: 'Jasa Cetak & Jilid Makalah', pay: 'QRIS • Lunas', total: 'Rp 10.000', status: 'Selesai', tone: 'sage' },
    { code: 'MX-2611-079', buyer: 'Pak Agus Salim', items: '2x Es Kopi Susu Gula Aren', pay: 'CASH (20rb → Uang Pas)', total: 'Rp 20.000', status: 'Selesai', tone: 'sage' },
  ];
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { display: grid; grid-template-columns: 220px 1fr; min-height: 100vh; background: #F7F6F3; }
    .side { background: #111111; color: #FDFBF7; padding: 22px 16px; display: flex; flex-direction: column; justify-content: space-between; }
    .nav-item { padding: 9px 12px; border-radius: 8px; font-size: 12px; color: #A9A8A4; margin-bottom: 4px; }
    .nav-active { background: rgba(255,255,255,0.12); color: #FDFBF7; font-weight: 600; }
    .main { padding: 22px 26px; display: flex; flex-direction: column; justify-content: space-between; }
    .kpi { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 14px 0 16px; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 11px; color: #787774; text-transform: uppercase; padding: 10px 14px; border-bottom: 1px solid #EAEAEA; background: #FBFBFA; }
    td { font-size: 12px; padding: 11px 14px; border-bottom: 1px solid #EAEAEA; }
  </style></head><body>
    <aside class="side">
      <div>
        <div style="display:flex;align-items:center;gap:10px;padding:0 8px 18px;border-bottom:1px solid rgba(255,255,255,0.1);margin-bottom:14px;">
          <div class="mono" style="width:30px;height:30px;border-radius:8px;background:#FDFBF7;color:#111;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">MX</div>
          <div><div style="font-size:13px;font-weight:700;">Panel Admin BC</div><div class="mono" style="font-size:10px;color:#9A9994;">Paket Enterprise</div></div>
        </div>
        <div class="nav-item nav-active">Pesanan Langsung</div>
        <div class="nav-item">Katalog Produk</div>
        <div class="nav-item">Kupon & Flash Sale</div>
        <div class="nav-item">Live Chat Pembeli</div>
        <div class="nav-item">Laporan & PDF LPJ</div>
        <div class="nav-item">Catatan Aktivitas</div>
        <div class="nav-item">Tagihan & Paket</div>
      </div>
      <div style="background:rgba(255,255,255,0.08);border-radius:10px;padding:12px;">
        <div class="mono" style="font-size:10px;color:#8FD19E;">● KONEKSI LANGSUNG AKTIF</div>
        <div style="font-size:11px;color:#CFCBC4;margin-top:4px;">Notifikasi pesanan instan terhubung</div>
      </div>
    </aside>
    <main class="main">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h1 class="serif" style="font-size:28px;font-weight:500;">Pesanan Masuk Seketika</h1>
            <div style="font-size:12px;color:#787774;">Business Center SMK Nusantara • demo.murtix.cloud</div>
          </div>
          <div style="display:flex;gap:8px;">
            <span class="badge badge-sage">● 1 Pesanan Baru</span>
            <span style="background:#111;color:#fff;padding:8px 14px;border-radius:8px;font-size:12px;font-weight:600;">Cetak Rekap Shift</span>
          </div>
        </div>
        <div class="kpi">
          <div class="card" style="padding:14px;"><div style="font-size:11px;color:#787774;">Omzet Hari Ini</div><div class="mono" style="font-size:20px;font-weight:700;margin-top:6px;">Rp 1.482.500</div><div style="font-size:11px;color:#346538;margin-top:4px;">+18% dari kemarin</div></div>
          <div class="card" style="padding:14px;"><div style="font-size:11px;color:#787774;">Total Pesanan</div><div class="mono" style="font-size:20px;font-weight:700;margin-top:6px;">64 Order</div><div style="font-size:11px;color:#787774;margin-top:4px;">38 QRIS • 26 Cash</div></div>
          <div class="card" style="padding:14px;"><div style="font-size:11px;color:#787774;">Kupon FORUM10</div><div class="mono" style="font-size:20px;font-weight:700;margin-top:6px;">19 Dipakai</div><div style="font-size:11px;color:#1F6C9F;margin-top:4px;">Konversi 74%</div></div>
          <div class="card" style="padding:14px;"><div style="font-size:11px;color:#787774;">Live Chat Aktif</div><div class="mono" style="font-size:20px;font-weight:700;margin-top:6px;">3 Obrolan</div><div style="font-size:11px;color:#956400;margin-top:4px;">Respon rata-rata 1 mnt</div></div>
        </div>
        <div class="card" style="overflow:hidden;">
          <div style="padding:12px 16px;border-bottom:1px solid #EAEAEA;display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">Antrean Pesanan Aktif</strong>
            <span class="mono" style="font-size:11px;color:#787774;">Pembaruan Otomatis • Tanpa Muat Ulang</span>
          </div>
          <table>
            <thead><tr><th>Kode</th><th>Pemesan</th><th>Item</th><th>Pembayaran</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              ${orders.map((o) => `
                <tr>
                  <td class="mono" style="font-weight:700;">${o.code}</td>
                  <td style="font-weight:600;">${o.buyer}</td>
                  <td style="color:#555;">${o.items}</td>
                  <td style="font-size:11px;color:#555;">${o.pay}</td>
                  <td class="mono" style="font-weight:700;">${o.total}</td>
                  <td><span class="badge badge-${o.tone}">${o.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;">
        <div class="card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;">
          <div><div style="font-size:11px;color:#787774;">Petugas Piket Aktif</div><div style="font-size:13px;font-weight:700;margin-top:2px;">Shift 1 • Kelompok XI PM 2 (Terverifikasi)</div></div>
          <span class="badge badge-sky">Kunci Perangkat</span>
        </div>
        <div class="card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;">
          <div><div style="font-size:11px;color:#787774;">Pesan Live Chat Terbaru</div><div style="font-size:13px;font-weight:600;margin-top:2px;">Ibu Ratna: &ldquo;Kopi less sugar ya, ambil jam 10.00&rdquo;</div></div>
          <span class="badge badge-ochre">Balas</span>
        </div>
      </div>
    </main>
  </body></html>`;
}

function buildAdminReportsHtml() {
  const rows = [
    { rank: '01', name: 'Es Kopi Susu Gula Aren BC', cat: 'Minuman', partner: 'Unit Kuliner', sold: '248', rev: 'Rp 2.480.000', share: '24.6%' },
    { rank: '02', name: 'Bento Ayam Katsu Matah', cat: 'Makanan', partner: 'Tata Boga XI', sold: '142', rev: 'Rp 2.272.000', share: '22.5%' },
    { rank: '03', name: 'Tote Bag Kanvas DKV', cat: 'Merchandise', partner: 'Jurusan DKV', sold: '46', rev: 'Rp 1.748.000', share: '17.3%' },
    { rank: '04', name: 'Risoles Mayo Isi 3', cat: 'Snack', partner: 'Mitra UMKM', sold: '195', rev: 'Rp 1.560.000', share: '15.5%' },
    { rank: '05', name: 'Paket ATK Ujian Lengkap', cat: 'ATK', partner: 'Jurusan Pemasaran', sold: '98', rev: 'Rp 1.470.000', share: '14.6%' },
    { rank: '06', name: 'Jasa Cetak & Jilid Makalah', cat: 'Jasa', partner: 'Unit Produksi', sold: '111', rev: 'Rp 554.000', share: '5.5%' },
  ];
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { padding: 24px 30px; background: #FDFBF7; display: flex; flex-direction: column; justify-content: space-between; min-height: 100vh; }
    .bars { display: flex; align-items: flex-end; gap: 14px; height: 118px; padding-top: 12px; }
    .bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
    .bar { width: 100%; border-radius: 6px 6px 2px 2px; background: #111111; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 11px; color: #787774; text-transform: uppercase; padding: 10px 14px; border-bottom: 1px solid #EAEAEA; background: #F7F6F3; }
    td { font-size: 12px; padding: 10px 14px; border-bottom: 1px solid #EAEAEA; }
  </style></head><body>
    <div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:16px;">
        <div>
          <span class="badge badge-sage">Laporan Analitik & LPJ</span>
          <h1 class="serif" style="font-size:29px;font-weight:500;margin-top:7px;">Kinerja Penjualan Produk — Periode November</h1>
        </div>
        <div style="display:flex;gap:8px;">
          <span style="background:#EDF3EC;color:#346538;padding:9px 14px;border-radius:8px;font-size:12px;font-weight:700;">Export Excel (.xlsx)</span>
          <span style="background:#111111;color:#FDFBF7;padding:9px 14px;border-radius:8px;font-size:12px;font-weight:700;">Export PDF Siap LPJ</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:14px;margin-bottom:16px;">
        <div class="card" style="padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">Tren Omzet 7 Hari Terakhir</strong>
            <span class="mono" style="font-size:12px;font-weight:700;color:#346538;">Total Rp 10.084.000</span>
          </div>
          <div class="bars">
            ${[52, 68, 61, 84, 79, 95, 88].map((h, i) => `
              <div class="bar-wrap">
                <div class="bar" style="height:${h}%;background:${i === 5 ? '#346538' : '#2F3437'};"></div>
                <span class="mono" style="font-size:10px;color:#787774;">H-${7 - i}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
          <strong style="font-size:13px;">Komposisi Metode Pembayaran</strong>
          <div style="margin:10px 0;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>QRIS Resmi Sekolah</span><strong class="mono">62% (Rp 6.252.080)</strong></div>
            <div style="height:10px;background:#F7F6F3;border-radius:999px;overflow:hidden;"><div style="width:62%;height:100%;background:#1F6C9F;"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>Tunai (Cash Nominal Pas)</span><strong class="mono">38% (Rp 3.831.920)</strong></div>
            <div style="height:10px;background:#F7F6F3;border-radius:999px;overflow:hidden;"><div style="width:38%;height:100%;background:#346538;"></div></div>
          </div>
          <div style="font-size:11px;color:#787774;border-top:1px solid #EAEAEA;padding-top:8px;">Format PDF mencakup ringkasan omzet, metode bayar & tanda tangan Kepala BC.</div>
        </div>
      </div>
      <div class="card" style="overflow:hidden;">
        <table>
          <thead><tr><th>Rank</th><th>Produk</th><th>Kategori</th><th>Mitra / Jurusan</th><th>Terjual</th><th>Omzet</th><th>Kontribusi</th></tr></thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td class="mono" style="font-weight:700;color:#787774;">${r.rank}</td>
                <td style="font-weight:600;">${r.name}</td>
                <td>${r.cat}</td>
                <td style="color:#555;">${r.partner}</td>
                <td class="mono" style="font-weight:600;">${r.sold} pcs</td>
                <td class="mono" style="font-weight:700;">${r.rev}</td>
                <td><span class="badge badge-sky mono">${r.share}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #EAEAEA;padding-top:12px;font-size:11px;color:#787774;">
      <span>Total 840 item terjual dari 6 produk aktif • Tanpa metrik stok gudang</span>
      <span class="mono" style="color:#111;font-weight:700;">Kontribusi 100.0% • Rp 10.084.000</span>
    </div>
  </body></html>`;
}

function buildMurtixLandingHtml() {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { padding: 24px 30px; background: #FDFBF7; display: flex; flex-direction: column; justify-content: space-between; min-height: 100vh; }
    .grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 22px; align-items: center; }
    .field { border: 1px solid #EAEAEA; border-radius: 10px; padding: 10px 12px; font-size: 12px; background: #FDFBF7; margin-top: 5px; }
  </style></head><body>
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #EAEAEA;padding-bottom:14px;">
      <div style="display:flex;align-items:center;gap:10px;"><div class="mono" style="width:32px;height:32px;border-radius:8px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">MX</div><strong style="font-size:15px;">Murtix Cloud</strong></div>
      <div style="display:flex;gap:14px;font-size:12px;color:#787774;align-items:center;"><span>Fitur</span><span>Harga</span><span>Demo</span><span style="background:#111;color:#fff;padding:7px 14px;border-radius:999px;font-weight:600;">Uji Coba Starter 14 Hari</span></div>
    </div>
    <div class="grid">
      <div>
        <span class="badge badge-sage">Aktif Otomatis &lt;5 Detik</span>
        <h1 class="serif" style="font-size:40px;line-height:1.08;margin-top:14px;font-weight:500;">Website Business Center SMK aktif dalam lima detik.</h1>
        <p style="font-size:13px;line-height:1.6;color:#787774;margin-top:14px;">Tanpa repot urus perangkat, 1 sekolah = 1 ruang data terpisah, mulai Rp 500rb/tahun dengan Kode Rombongan kolektif mandiri.</p>
        <div style="display:flex;gap:10px;margin-top:20px;">
          <div style="background:#111;color:#fff;padding:11px 18px;border-radius:999px;font-size:12px;font-weight:700;">Coba Starter 14 Hari</div>
          <div style="background:#fff;border:1px solid #EAEAEA;padding:11px 18px;border-radius:999px;font-size:12px;font-weight:600;">Lihat demo.murtix.cloud</div>
        </div>
      </div>
      <div class="card" style="padding:20px;">
        <div style="font-size:14px;font-weight:700;margin-bottom:12px;">Pendaftaran Instan Sekolah</div>
        <div style="margin-bottom:10px;"><label style="font-size:11px;font-weight:600;color:#787774;">Nama Sekolah</label><div class="field">SMK Negeri 1 Kendal</div></div>
        <div style="margin-bottom:10px;"><label style="font-size:11px;font-weight:600;color:#787774;">Alamat Web Toko</label><div class="field mono" style="display:flex;justify-content:space-between;"><span>smkn1kendal.murtix.cloud</span><span style="color:#346538;font-weight:700;">Tersedia</span></div></div>
        <div style="margin-bottom:12px;"><label style="font-size:11px;font-weight:600;color:#787774;">Kode Rombongan Kolektif</label><div class="field mono" style="background:#EDF3EC;border-color:#B7D4B9;color:#346538;font-weight:700;">FORUMJATENG — Diskon Rp 500rb Aktif!</div></div>
        <div style="background:#111;color:#fff;border-radius:10px;padding:11px;text-align:center;font-size:12px;font-weight:700;">Aktifkan Uji Coba Starter 14 Hari</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
      <div class="card" style="padding:16px;"><div class="mono" style="font-size:11px;color:#346538;font-weight:700;">STARTER • UJI COBA 14 HARI</div><div class="mono" style="font-size:21px;font-weight:700;margin-top:4px;">Rp 500.000<span style="font-size:11px;color:#787774;font-weight:400;">/thn</span></div><div style="font-size:11px;color:#787774;margin-top:6px;">40 produk • 2 pengelola • Tunai & QRIS • Promo Kolektif</div></div>
      <div class="card" style="padding:16px;border-color:#111;"><div class="mono" style="font-size:11px;color:#1F6C9F;font-weight:700;">STANDAR • AKTIVASI LANGSUNG</div><div class="mono" style="font-size:21px;font-weight:700;margin-top:4px;">Rp 1.050.000<span style="font-size:11px;color:#787774;font-weight:400;">/thn</span></div><div style="font-size:11px;color:#787774;margin-top:6px;">Unlimited • Kupon & Flash Sale • Domain .sch.id • Excel</div></div>
      <div class="card" style="padding:16px;"><div class="mono" style="font-size:11px;color:#956400;font-weight:700;">ENTERPRISE • FULL SUITE</div><div class="mono" style="font-size:21px;font-weight:700;margin-top:4px;">Rp 2.100.000<span style="font-size:11px;color:#787774;font-weight:400;">/thn</span></div><div style="font-size:11px;color:#787774;margin-top:6px;">Tanpa Watermark • LiveChat • PDF LPJ • Gratis Domain .com</div></div>
    </div>
    <div class="card" style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;background:#F7F6F3;">
      <div style="font-size:12px;font-weight:600;color:#2F3437;">Ruang Data Terpisah Per Sekolah • Invoice BOS/RKAS Resmi • Perpanjangan Tahun Ke-2 Mandiri</div>
      <span class="badge badge-sage">Murtix Group</span>
    </div>
  </body></html>`;
}

function buildConsoleHtml() {
  const schools = [
    { slug: 'demo', plan: 'Enterprise', status: 'Aktif', group: 'STAGE-DEMO', vault: 'Terpisah • Demo', disk: '18.4 MB', tone: 'sage' },
    { slug: 'smkn1kendal', plan: 'Starter', status: 'Uji Coba 14h', group: 'FORUMJATENG (3/3)', vault: 'Terpisah • SMKN 1', disk: '4.2 MB', tone: 'sky' },
    { slug: 'smkn2solo', plan: 'Standar', status: 'Aktif', group: 'FORUMJATENG (3/3)', vault: 'Terpisah • SMKN 2', disk: '11.8 MB', tone: 'sage' },
    { slug: 'smkbhakti', plan: 'Starter', status: 'Uji Coba 14h', group: 'FORUMJATENG (3/3)', vault: 'Terpisah • SMK Bhakti', disk: '3.9 MB', tone: 'sky' },
    { slug: 'smkn1pati', plan: 'Standar', status: 'Aktif', group: 'PATI-01 (3/3)', vault: 'Terpisah • SMKN 1 Pati', disk: '9.4 MB', tone: 'sage' },
    { slug: 'smkmuh1mlg', plan: 'Enterprise', status: 'Aktif', group: 'MANDIRI', vault: 'Terpisah • SMK Muh 1', disk: '24.1 MB', tone: 'sage' },
  ];
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${SHARED_CSS}
    body { padding: 24px 28px; background: #F7F6F3; display: flex; flex-direction: column; justify-content: space-between; min-height: 100vh; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 10px; color: #787774; text-transform: uppercase; padding: 10px 12px; border-bottom: 1px solid #EAEAEA; background: #FBFBFA; }
    td { font-size: 11.5px; padding: 11px 12px; border-bottom: 1px solid #EAEAEA; }
  </style></head><body>
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div><span class="badge badge-sky">Panel Layanan • Terisolasi</span><h1 class="serif" style="font-size:27px;font-weight:500;margin-top:6px;">Manajemen Sekolah & Rombongan</h1></div>
        <div class="mono" style="font-size:11px;color:#346538;background:#EDF3EC;padding:6px 12px;border-radius:8px;font-weight:700;">console.murtix.cloud</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;">
        <div class="card" style="padding:14px;"><div style="font-size:10.5px;color:#787774;">Sekolah Aktif & Uji Coba</div><div class="mono" style="font-size:21px;font-weight:700;margin-top:4px;">12 Sekolah</div></div>
        <div class="card" style="padding:14px;"><div style="font-size:10.5px;color:#787774;">Kode FORUMJATENG</div><div class="mono" style="font-size:21px;font-weight:700;color:#346538;margin-top:4px;">Diskon Aktif</div></div>
        <div class="card" style="padding:14px;"><div style="font-size:10.5px;color:#787774;">Ruang Data Mandiri</div><div class="mono" style="font-size:21px;font-weight:700;margin-top:4px;">100% Terpisah</div></div>
      </div>
      <div class="card" style="overflow:hidden;">
        <table>
          <thead><tr><th>Alamat Web</th><th>Paket</th><th>Status</th><th>Rombongan</th><th>Ruang Data</th><th>Media</th></tr></thead>
          <tbody>
            ${schools.map((t) => `
              <tr>
                <td class="mono" style="font-weight:700;">${t.slug}.murtix.cloud</td>
                <td>${t.plan}</td>
                <td><span class="badge badge-${t.tone}">${t.status}</span></td>
                <td class="mono" style="color:#346538;font-weight:600;">${t.group}</td>
                <td style="color:#555;font-weight:500;">${t.vault}</td>
                <td class="mono">${t.disk}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px;">
      <div class="card" style="padding:16px;">
        <div class="mono" style="font-size:11px;color:#346538;font-weight:700;">ROMBONGAN KOLEKTIF AKTIF</div>
        <div style="font-size:14px;font-weight:700;margin-top:6px;">FORUMJATENG — 3 / 3 Sekolah Terpenuhi</div>
        <div style="font-size:12px;color:#787774;margin-top:4px;">Starter otomatis Rp 500.000/thn • Akun & tagihan tiap sekolah tetap 100% mandiri.</div>
      </div>
      <div class="card" style="padding:16px;">
        <div class="mono" style="font-size:11px;color:#1F6C9F;font-weight:700;">INVOICE BOS / RKAS TERBARU</div>
        <div style="font-size:14px;font-weight:700;margin-top:6px;">INV-MX-202611-0012 • Lunas</div>
        <div style="font-size:12px;color:#787774;margin-top:4px;">smkn2solo.murtix.cloud • Standar Kolektif Rp 1.050.000 (12 Bulan)</div>
      </div>
    </div>
  </body></html>`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const chromeBin = resolveChrome();
  const requireLive = process.argv.includes('--live');
  const includeLiveDemo = process.argv.includes('--live-demo');
  const includeStudioFallbacks = process.argv.includes('--all');

  const demoLive = await isMurtixLive('https://demo.murtix.cloud');
  const landingLive = await isMurtixLive('https://murtix.cloud/bc');

  console.log(`Browser: ${chromeBin}`);
  console.log(`Live status -> murtix.cloud/bc: ${landingLive}, demo.murtix.cloud: ${demoLive}`);

  if (requireLive && !landingLive) {
    throw new Error(
      `Mode --live gagal: https://murtix.cloud/bc belum menyajikan Murtix Cloud. Screenshot lama dipertahankan aman.`
    );
  }

  // Real manual screenshots (katalog.png, checkout-real.png, admin-dashboard-real.png, admin-reports-real.png)
  // are NEVER overwritten. Only regenerate optional studio fallback PNGs when --all is passed.
  if (includeStudioFallbacks) {
    if (includeLiveDemo && demoLive) {
      captureUrl(chromeBin, 'https://demo.murtix.cloud', path.join(OUT_DIR, 'storefront.png'), 1280, 760, 2);
      captureUrl(chromeBin, 'https://demo.murtix.cloud/cart', path.join(OUT_DIR, 'checkout.png'), 500, 960, 2);
    } else {
      captureHtml(chromeBin, buildStorefrontHtml(), path.join(OUT_DIR, 'storefront.png'), 1280, 760);
      captureHtml(chromeBin, buildCheckoutMobileHtml(), path.join(OUT_DIR, 'checkout.png'), 500, 960);
    }
    captureHtml(chromeBin, buildAdminDashboardHtml(), path.join(OUT_DIR, 'admin-dashboard.png'), 1280, 760);
    captureHtml(chromeBin, buildAdminReportsHtml(), path.join(OUT_DIR, 'admin-reports.png'), 1280, 760);
  }

  const useLiveLanding = landingLive && (requireLive || !liveRenderedHasJargon(chromeBin, 'https://murtix.cloud/bc'));
  if (useLiveLanding) {
    captureUrl(chromeBin, 'https://murtix.cloud/bc', path.join(OUT_DIR, 'murtix-landing.png'), 1120, 840, 2, 7000);
  } else {
    captureHtml(chromeBin, buildMurtixLandingHtml(), path.join(OUT_DIR, 'murtix-landing.png'), 1120, 840);
  }

  captureHtml(chromeBin, buildConsoleHtml(), path.join(OUT_DIR, 'console.png'), 1120, 840);

  const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.png'));
  for (const f of files) {
    const stat = fs.statSync(path.join(OUT_DIR, f));
    console.log(`Generated ${f} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
