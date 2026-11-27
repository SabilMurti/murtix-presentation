import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  CheckCircle,
  Clock,
  LockKey,
  Minus,
  QrCode,
  ShieldCheck,
  Sparkle,
  Tag,
  UsersThree,
  WhatsappLogo,
} from '@phosphor-icons/react';
import {
  COMPARISON_ROWS,
  CONTACT,
  PRICING_TIERS,
  formatRupiah,
} from '../data/slidesData.js';
import {
  DoubleBezel,
  EditorialButton,
  PastelTag,
} from '../components/DesignPrimitives.jsx';

/* ─── SLIDE 7: Uji Coba Starter 14 Hari & Interactive Collective Group Flow ─── */
export function SlideTrialCollective() {
  const [simulatedCount, setSimulatedCount] = useState(1);
  const unlocked = simulatedCount >= 3;
  const activeStarterPrice = unlocked ? 500000 : 600000;

  const steps = [
    {
      num: '01',
      title: 'Daftar di murtix.cloud/bc',
      desc: 'Isi nama sekolah, pilihan alamat web, dan akun pengelola. Tanpa kartu kredit.',
    },
    {
      num: '02',
      title: 'Aktif <5 Detik (Uji Coba Starter)',
      desc: 'Langsung dapat <namasekolah>.murtix.cloud dengan Uji Coba Gratis 14 Hari khusus Starter.',
    },
    {
      num: '03',
      title: 'Buat / Gabung Kode Rombongan',
      desc: 'Bagikan kode ke 2 rekan SMK lain (atau pakai kode forum FORUMJATENG).',
    },
    {
      num: '04',
      title: 'Diskon Terbuka, Tetap Mandiri',
      desc: 'Begitu genap 3 sekolah, tarif aktivasi otomatis terdiskon. Tahun ke-2 100% terpisah.',
    },
  ];

  return (
    <div className="flex flex-col justify-between gap-6 h-full">
      <div className="space-y-2.5">
        <div className="stagger-item">
          <PastelTag tone="sage">Aktivasi Tanpa Risiko</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111]"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
        >
          Uji coba Starter 14 hari &amp; promo kolektif{' '}
          <span className="italic">tanpa risiko saling tunggu.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {steps.map((step) => (
          <DoubleBezel key={step.num} className="stagger-item" innerClassName="p-4 space-y-2">
            <span className="font-mono text-xs font-semibold text-[#787774]">{step.num}</span>
            <h3 className="text-sm font-semibold text-[#111111]">{step.title}</h3>
            <p className="text-xs leading-relaxed text-[#787774]">{step.desc}</p>
          </DoubleBezel>
        ))}
      </div>

      {/* Interactive Live Simulator for Stage Explanation */}
      <DoubleBezel className="stagger-item my-auto" highlighted innerClassName="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#787774]">
                  Simulasi Kode Rombongan (Klik untuk Peragaan)
                </p>
                <p className="text-base font-semibold text-[#111111] mt-0.5">
                  Kode Contoh: <span className="font-mono text-[#1F6C9F]">JATENG-7K9</span>
                </p>
              </div>
              <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-lg border border-[#EAEAEA] bg-[#F7F6F3] p-1 gap-1">
                {[1, 2, 3].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setSimulatedCount(count)}
                    className={`rounded-md px-2.5 sm:px-3 py-1.5 font-mono text-xs font-semibold transition-all duration-300 ease-haptic cursor-pointer ${
                      simulatedCount === count
                        ? 'bg-[#111111] text-[#FDFBF7]'
                        : 'text-[#2F3437] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    {count} Sekolah
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#2F3437]">
                  Progres Rombongan: <strong className="font-mono">{simulatedCount} / 3</strong>{' '}
                  sekolah bergabung
                </span>
                <span
                  className={`font-mono font-semibold ${
                    unlocked ? 'text-[#346538]' : 'text-[#956400]'
                  }`}
                >
                  {unlocked
                    ? 'DISKON KOLEKTIF TERBUKA'
                    : `Kurang ${3 - simulatedCount} sekolah lagi`}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F7F6F3] ring-1 ring-[#EAEAEA]">
                <div
                  className={`h-full transition-all duration-500 ease-editorial ${
                    unlocked ? 'bg-[#346538]' : 'bg-[#956400]'
                  }`}
                  style={{ width: `${(simulatedCount / 3) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#787774]">
              Setiap sekolah tetap memperoleh ruang data terpisah, tagihan invoice BOS/RKAS, dan
              jadwal perpanjangan tahun ke-2 yang <strong>100% mandiri</strong>. Jika tahun depan
              satu sekolah berhenti, sekolah lain tetap berjalan normal.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] p-5 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#787774]">
              Tarif Aktivasi Paket Starter / Sekolah
            </p>
            <div className="flex items-baseline gap-2.5">
              <span
                data-testid="sim-starter-price"
                className="font-mono text-3xl font-semibold text-[#111111] tabular-nums-strict"
              >
                {formatRupiah(activeStarterPrice)}
              </span>
              <span className="text-xs text-[#787774]">/ tahun</span>
            </div>
            {unlocked ? (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3EC] px-3 py-1 text-xs font-semibold text-[#346538]">
                <CheckCircle size={14} weight="bold" />
                Hemat Rp 100.000 (~Rp 41.600 / bulan)
              </p>
            ) : (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF3DB] px-3 py-1 text-xs font-semibold text-[#956400]">
                <UsersThree size={14} weight="bold" />
                Tarif Normal — Tambah {3 - simulatedCount} sekolah agar jadi Rp 500rb
              </p>
            )}
          </div>
        </div>
      </DoubleBezel>
    </div>
  );
}

/* ─── SLIDE 8: Interactive 3-Tier Pricing (Trial ONLY on Starter) ─── */
export function SlidePricing() {
  const [isCollective, setIsCollective] = useState(false);

  const activationPillStyles = {
    sage: 'bg-[#EDF3EC] text-[#346538] border-[#346538]/15',
    sky: 'bg-[#E1F3FE]/65 text-[#1F6C9F] border-[#1F6C9F]/15',
    ochre: 'bg-[#FBF3DB]/75 text-[#956400] border-[#956400]/15',
  };

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone={isCollective ? 'sage' : 'neutral'}>
              {isCollective ? 'Mode Promo Kolektif Forum (≥3 Sekolah)' : 'Struktur Investasi Tahunan'}
            </PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-3xl text-[#111111]"
            style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.85rem)' }}
          >
            Tiga paket transparan sesuai skala Business Center.
          </h2>
        </div>

        {/* Interactive Stage Toggle */}
        <div className="stagger-item inline-flex max-w-full flex-wrap items-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] p-1 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setIsCollective(false)}
            aria-pressed={!isCollective}
            className={`rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all duration-300 ease-haptic cursor-pointer ${
              !isCollective
                ? 'bg-[#111111] text-[#FDFBF7]'
                : 'text-[#787774] hover:text-[#111111]'
            }`}
          >
            Harga Normal
          </button>
          <button
            type="button"
            onClick={() => setIsCollective(true)}
            aria-pressed={isCollective}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all duration-300 ease-haptic cursor-pointer ${
              isCollective
                ? 'bg-[#346538] text-[#FFFFFF]'
                : 'text-[#346538] hover:bg-[#EDF3EC]'
            }`}
          >
            <Tag size={13} weight="bold" />
            <span>Promo Kolektif (≥3 Sekolah)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-auto">
        {PRICING_TIERS.map((tier) => {
          const price = isCollective ? tier.collectivePrice : tier.normalPrice;
          const savings = tier.normalPrice - tier.collectivePrice;
          const monthlyApprox = Math.round(price / 12);

          return (
            <DoubleBezel
              key={tier.id}
              highlighted={tier.featured}
              className="stagger-item"
              innerClassName="p-4 lg:p-5 flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-editorial text-2xl font-medium text-[#111111]">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-[#787774] mt-0.5">{tier.tagline}</p>
                  </div>
                  <PastelTag tone={tier.badgeTone}>{tier.badge}</PastelTag>
                </div>

                <div className="border-y border-[#EAEAEA] py-2.5 space-y-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span
                      data-testid={`price-${tier.id}`}
                      className="font-mono text-2xl xl:text-[1.65rem] font-semibold text-[#111111] tabular-nums-strict"
                    >
                      {formatRupiah(price)}
                    </span>
                    <span className="text-xs text-[#787774]">/ thn</span>
                    {isCollective && (
                      <span className="font-mono text-xs text-[#787774] line-through tabular-nums-strict">
                        {formatRupiah(tier.normalPrice)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                    <span className="text-[#787774] font-mono">
                      ≈ {formatRupiah(monthlyApprox)} / bulan
                    </span>
                    {isCollective && (
                      <span className="font-semibold text-[#346538]">
                        Hemat {formatRupiah(savings)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#787774]">
                    Perpanjangan Thn ke-2+:{' '}
                    <span className="font-mono font-medium text-[#2F3437]">
                      {formatRupiah(tier.renewalPrice)}/thn
                    </span>
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {tier.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-snug text-[#2F3437]"
                    >
                      <Check size={13} weight="bold" className="mt-0.5 text-[#346538] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div
                  data-testid={`activation-${tier.id}`}
                  className={`rounded-lg border px-3 py-1.5 text-[11px] font-semibold leading-snug ${
                    activationPillStyles[tier.activationTone]
                  }`}
                >
                  {tier.activationLabel}
                </div>
                <div className="rounded-xl border border-[#EAEAEA] bg-[#F7F6F3] px-3 py-2 space-y-0.5 text-[11px]">
                  <p className="font-mono text-[#111111] font-medium leading-snug">{tier.domain}</p>
                  <p className="text-[#787774]">{tier.watermark}</p>
                </div>
              </div>
            </DoubleBezel>
          );
        })}
      </div>
    </div>
  );
}

/* ─── SLIDE 9: Complete Feature Comparison Matrix ─── */
export function SlideComparisonTable() {
  const renderCell = (value, isMono) => {
    if (value === true) {
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EDF3EC] text-[#346538]">
          <Check size={12} weight="bold" aria-label="Tersedia" />
        </span>
      );
    }
    if (value === false) {
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F7F6F3] text-[#787774]">
          <Minus size={12} weight="bold" aria-label="Tidak termasuk" />
        </span>
      );
    }
    return (
      <span
        className={`text-[11px] leading-tight ${isMono ? 'font-mono font-medium tabular-nums-strict' : ''}`}
      >
        {value}
      </span>
    );
  };

  return (
    <div className="flex flex-col justify-between gap-1.5 h-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <div className="stagger-item">
            <PastelTag tone="neutral">Perbandingan Lengkap</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial text-[#111111]"
            style={{ fontSize: 'clamp(1.45rem, 2.3vw, 2.05rem)' }}
          >
            Matriks kuota &amp; fitur tanpa biaya tersembunyi.
          </h2>
        </div>
        <p className="stagger-item text-xs text-[#787774]">
          Uji coba 14 hari khusus Starter — upgrade ke Standar atau Enterprise kapan saja tanpa
          pindah data.
        </p>
      </div>

      <p className="sm:hidden text-[11px] font-medium text-[#787774]">
        Geser tabel ke samping untuk melihat semua paket →
      </p>

      <DoubleBezel className="stagger-item my-auto" innerClassName="overflow-x-auto">
        <div data-scroll-x="true" className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-[#EAEAEA] bg-[#F7F6F3]">
                <th className="py-1 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#787774] w-[35%]">
                  Parameter / Fitur
                </th>
                <th className="py-1 px-3 text-center text-xs font-semibold text-[#111111] w-[21%]">
                  Starter{' '}
                  <span className="font-normal text-[10px] text-[#346538]">(+ Uji Coba 14h)</span>
                </th>
                <th className="py-1 px-3 text-center text-xs font-semibold text-[#1F6C9F] bg-[#E1F3FE]/45 w-[21%]">
                  Standar{' '}
                  <span className="font-normal text-[10px] text-[#1F6C9F]/80">• Langsung</span>
                </th>
                <th className="py-1 px-3 text-center text-xs font-semibold text-[#111111] w-[23%]">
                  Enterprise{' '}
                  <span className="font-normal text-[10px] text-[#787774]">• Full Suite</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className={row.highlight ? 'bg-[#EDF3EC]/45 font-medium' : 'bg-[#FFFFFF]'}
                >
                  <td className="py-[3.5px] px-4 text-[11px] font-medium text-[#2F3437] leading-tight">
                    {row.feature}
                  </td>
                  <td className="py-[3.5px] px-3 text-center text-[#2F3437]">
                    {renderCell(row.starter, row.mono)}
                  </td>
                  <td className="py-[3.5px] px-3 text-center text-[#111111] bg-[#E1F3FE]/20">
                    {renderCell(row.standard, row.mono)}
                  </td>
                  <td className="py-[3.5px] px-3 text-center text-[#111111]">
                    {renderCell(row.enterprise, row.mono)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DoubleBezel>
    </div>
  );
}

/* ─── SLIDE 10: Live Interactive Demo (QR to demo.murtix.cloud) ─── */
export function SlideLiveDemo() {
  return (
    <div className="flex flex-col justify-between gap-6 h-full">
      <div className="space-y-2.5">
        <div className="stagger-item">
          <PastelTag tone="ochre">Sesi Interaktif Panggung</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111]"
          style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.35rem)' }}
        >
          Mari uji langsung dari HP Bapak/Ibu sekarang.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
        <div className="stagger-item lg:col-span-5 flex justify-center">
          <DoubleBezel
            highlighted
            innerClassName="p-6 flex flex-col items-center gap-4 w-full max-w-sm"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#111111]">
              <QrCode size={16} weight="bold" />
              <span>SCAN MENUJU DEMO LIVE</span>
            </div>
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4">
              <QRCodeSVG
                value={CONTACT.demoDomain}
                size={216}
                bgColor="#FFFFFF"
                fgColor="#111111"
                level="M"
                title="QR Code Demo Murtix Cloud"
              />
            </div>
            <div className="text-center space-y-1">
              <a
                href={CONTACT.demoDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-semibold text-[#1F6C9F] hover:underline"
              >
                demo.murtix.cloud
              </a>
              <p className="text-[11px] text-[#787774]">
                Berjalan pada paket penuh Enterprise • Data simulasi aman
              </p>
            </div>
          </DoubleBezel>
        </div>

        <div className="stagger-item lg:col-span-7 space-y-4">
          <DoubleBezel innerClassName="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#787774]">
                  Tiga Langkah Uji Coba di Ruangan
                </p>
                <p className="text-sm text-[#2F3437] mt-0.5">
                  Pesanan Bapak/Ibu akan langsung muncul seketika di proyektor.
                </p>
              </div>
              <div className="rounded-xl border border-[#956400]/20 bg-[#FBF3DB] px-3.5 py-2 text-left sm:text-right shrink-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#956400]">
                  Kode Kupon Demo
                </p>
                <p className="font-mono text-base font-bold text-[#111111]">
                  {CONTACT.forumCoupon}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Scan QR & Pilih 1–2 Produk Katalog',
                  desc: 'Pilih minuman, snack, atau merchandise jurusan beserta variannya dari layar HP.',
                },
                {
                  step: '02',
                  title: 'Masukkan Kupon FORUM10 & Checkout',
                  desc: 'Coba metode Tunai (isi nominal uang untuk kembalian otomatis) atau pilih pembayaran QRIS.',
                },
                {
                  step: '03',
                  title: 'Saksikan Masuk Langsung & Unduh PDF LPJ',
                  desc: 'Di layar proyektor kita lihat pesanan masuk seketika, cetak struk, lalu unduh PDF laporan.',
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111111] font-mono text-xs font-semibold text-[#FDFBF7]">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                    <p className="text-xs leading-relaxed text-[#787774] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <EditorialButton href={CONTACT.demoDomain} external variant="dark">
                Buka demo.murtix.cloud
              </EditorialButton>
              <EditorialButton href={`${CONTACT.demoDomain}/admin`} external variant="light">
                Buka Panel Pengelola Demo
              </EditorialButton>
            </div>
          </DoubleBezel>
        </div>
      </div>
    </div>
  );
}

/* ─── SLIDE 11: Register Free Trial 14 Days (Starter) via murtix.cloud/bc ─── */
export function SlideRegisterTrial() {
  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      <div className="space-y-2">
        <div className="stagger-item">
          <PastelTag tone="sage">Praktik Daftar Langsung</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111]"
          style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3.15rem)' }}
        >
          Aktifkan website sekolah Anda dalam{' '}
          <span className="italic">kurang dari lima detik.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto">
        <div className="stagger-item lg:col-span-7 space-y-4">
          <DoubleBezel innerClassName="p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAEAEA] pb-3.5">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[#346538]">
                  Uji Coba Gratis 14 Hari (Starter) • Tanpa Kartu Kredit
                </p>
                <p className="text-sm text-[#2F3437]">
                  Langsung punya alamat{' '}
                  <span className="font-mono text-[#111111]">&lt;namasekolah&gt;.murtix.cloud</span>
                </p>
              </div>
              <div className="rounded-xl border border-[#346538]/20 bg-[#EDF3EC] px-3.5 py-2 text-left sm:text-right shrink-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#346538]">
                  Kode Rombongan Forum
                </p>
                <p className="font-mono text-base font-bold text-[#111111]">
                  {CONTACT.forumCollectiveCode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  icon: Clock,
                  title: '1. Isi Data Sekolah',
                  desc: 'Nama SMK, pilihan alamat web, nama guru penanggung jawab, nomor WA, dan email pengelola.',
                },
                {
                  icon: UsersThree,
                  title: '2. Kode Rombongan',
                  desc: `Masukkan ${CONTACT.forumCollectiveCode} atau buat kode rombongan per kabupaten.`,
                },
                {
                  icon: Sparkle,
                  title: '3. Langsung Aktif',
                  desc: 'Terima tautan toko & panel pengelola seketika untuk dicoba 14 hari penuh.',
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] p-3.5 space-y-1.5"
                >
                  <step.icon size={18} weight="bold" className="text-[#111111]" />
                  <p className="text-xs font-semibold text-[#111111]">{step.title}</p>
                  <p className="text-[11px] leading-relaxed text-[#787774]">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <EditorialButton href={CONTACT.registerUrl} external variant="dark">
                Buka murtix.cloud/bc Sekarang
              </EditorialButton>
              <span className="text-xs text-[#787774]">
                Tidak ada tagihan otomatis setelah masa uji coba berakhir.
              </span>
            </div>
          </DoubleBezel>
        </div>

        <div className="stagger-item lg:col-span-5 flex justify-center">
          <DoubleBezel
            highlighted
            innerClassName="p-5 flex flex-col items-center gap-3.5 w-full max-w-sm"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#346538]">
              <QrCode size={16} weight="bold" />
              <span>SCAN DAFTAR UJI COBA 14 HARI</span>
            </div>
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-3.5">
              <QRCodeSVG
                value={CONTACT.registerUrl}
                size={204}
                bgColor="#FFFFFF"
                fgColor="#111111"
                level="M"
                title="QR Code Pendaftaran Murtix Cloud Business Center"
              />
            </div>
            <div className="text-center space-y-0.5">
              <a
                href={CONTACT.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-base font-semibold text-[#111111] hover:underline"
              >
                murtix.cloud/bc
              </a>
              <p className="text-[11px] text-[#787774]">
                Portal utama <span className="font-mono text-[#2F3437]">murtix.cloud</span> •
                Halaman khusus BC di <span className="font-mono text-[#2F3437]">/bc</span>
              </p>
            </div>
          </DoubleBezel>
        </div>
      </div>
    </div>
  );
}

/* ─── SLIDE 12: Closing Promises, WhatsApp QR & Q&A ─── */
export function SlideClosing() {
  const promises = [
    {
      icon: CheckCircle,
      tone: 'sage',
      title: 'Coba Starter Tanpa Risiko',
      desc: 'Uji langsung paket Starter 14 hari penuh bersama siswa piket dan Kepala Sekolah sebelum memutuskan aktivasi.',
    },
    {
      icon: LockKey,
      tone: 'sky',
      title: '100% Ruang Data Terpisah',
      desc: 'Setiap sekolah memiliki ruang data, folder foto, dan akses pengelola yang terpisah sepenuhnya — tidak pernah tercampur.',
    },
    {
      icon: ShieldCheck,
      tone: 'ochre',
      title: 'Harga Jujur & Mandiri',
      desc: 'Diskon kolektif mulai Rp 500rb/thn dengan invoice resmi BOS/RKAS dan perpanjangan tahun ke-2 tetap mandiri.',
    },
  ];

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone="neutral">Penutup &amp; Sesi Tanya Jawab</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-4xl text-[#111111]"
            style={{ fontSize: 'clamp(1.75rem, 3.3vw, 3.1rem)' }}
          >
            Terima kasih — mari berdiskusi tentang kebutuhan sekolah Bapak/Ibu.
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 grid grid-cols-1 gap-3">
          {promises.map((item) => (
            <DoubleBezel
              key={item.title}
              className="stagger-item"
              innerClassName="p-4 flex items-start gap-3.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] text-[#111111]">
                <item.icon size={18} weight="bold" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#111111]">{item.title}</h3>
                <p className="text-xs leading-relaxed text-[#787774] mt-0.5">{item.desc}</p>
              </div>
            </DoubleBezel>
          ))}
        </div>

        <div className="stagger-item lg:col-span-5">
          <DoubleBezel
            highlighted
            className="h-full"
            innerClassName="p-5 flex flex-col items-center justify-between gap-3 text-center"
          >
            <div className="space-y-0.5">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#346538]">
                <WhatsappLogo size={15} weight="bold" />
                <span>WHATSAPP RESMI MURTIX GROUP</span>
              </p>
              <p className="text-[11px] text-[#787774]">
                Konsultasi aktivasi Standar/Enterprise, surat penawaran BOS/RKAS &amp; bantuan setup
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-3">
              <QRCodeSVG
                value={CONTACT.whatsappUrl}
                size={152}
                bgColor="#FFFFFF"
                fgColor="#111111"
                level="M"
                title="QR Code WhatsApp Murtix Group"
              />
            </div>

            <div className="space-y-2 w-full">
              <p className="font-mono text-base font-semibold text-[#111111] tabular-nums-strict">
                {CONTACT.whatsappDisplay}
              </p>
              <EditorialButton
                href={CONTACT.whatsappUrl}
                external
                variant="dark"
                className="w-full justify-between"
              >
                Hubungi via WhatsApp
              </EditorialButton>
            </div>
          </DoubleBezel>
        </div>
      </div>

      <div className="stagger-item border-t border-[#EAEAEA] pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#787774]">
        <span>{CONTACT.brand} • Infrastruktur E-Commerce Business Center SMK</span>
        <span className="font-mono text-[#111111]">
          murtix.cloud/bc • demo.murtix.cloud
        </span>
      </div>
    </div>
  );
}
