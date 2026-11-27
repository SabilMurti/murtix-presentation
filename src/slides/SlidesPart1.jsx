import {
  CheckCircle,
  ClockCountdown,
  Database,
  DeviceMobile,
  FilePdf,
  Globe,
  HandCoins,
  Lightning,
  Prohibit,
  Receipt,
  ShieldCheck,
  Storefront,
  UsersThree,
  XCircle,
} from '@phosphor-icons/react';
import {
  CONTACT,
  ORIGIN_MILESTONES,
  REALITY_PROBLEMS,
  SCREENSHOT_ASSETS,
} from '../data/slidesData.js';
import {
  DoubleBezel,
  EditorialButton,
  FauxOsWindow,
  MobileFrame,
  PastelTag,
} from '../components/DesignPrimitives.jsx';

/* ─── SLIDE 1: Opening Cover ─── */
export function SlideCover({ onGoToSlide }) {
  return (
    <div className="flex flex-col justify-between gap-8 h-full">
      <div className="stagger-item flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111111] font-mono text-xs font-semibold text-[#FDFBF7]">
            MX
          </div>
          <div>
            <p className="text-xs font-semibold tracking-tight text-[#111111]">{CONTACT.brand}</p>
            <p className="font-mono text-[11px] text-[#787774]">murtix.cloud</p>
          </div>
        </div>
        <PastelTag tone="sage">Forum Guru Pemasaran se-Jawa Tengah</PastelTag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
        <div className="lg:col-span-8 space-y-6">
          <h1
            className="stagger-item font-editorial max-w-5xl text-[#111111] font-normal"
            style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.75rem)' }}
          >
            Infrastruktur e-commerce untuk{' '}
            <span className="italic text-[#2F3437]">Business Center SMK.</span>
          </h1>
          <p className="stagger-item max-w-2xl text-base md:text-lg leading-relaxed text-[#787774]">
            Lahir dari kebutuhan operasional nyata di ruang praktik sekolah — kini hadir sebagai
            platform multi-tenant <span className="font-mono text-[#111111]">murtix.cloud</span>{' '}
            agar setiap SMK di Jawa Tengah bisa punya etalase digital sendiri dalam lima detik.
          </p>

          <div className="stagger-item flex flex-wrap items-center gap-3 pt-2">
            <EditorialButton onClick={() => onGoToSlide(10)} variant="dark">
              Buka Live Demo Panggung
            </EditorialButton>
            <EditorialButton onClick={() => onGoToSlide(8)} variant="light">
              Lihat Struktur Paket
            </EditorialButton>
          </div>
        </div>

        <div className="lg:col-span-4 stagger-item">
          <DoubleBezel innerClassName="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#787774]">
                Ringkasan Sesi
              </span>
              <span className="font-mono text-xs font-semibold text-[#111111] tabular-nums-strict">
                45 Menit
              </span>
            </div>
            <div className="space-y-3 text-sm text-[#2F3437]">
              <div className="flex items-start gap-2.5">
                <Storefront size={17} weight="bold" className="mt-0.5 text-[#346538] shrink-0" />
                <span>Kisah kolaborasi bersama Pak Umar &amp; lahirnya Murtix Cloud</span>
              </div>
              <div className="flex items-start gap-2.5">
                <DeviceMobile size={17} weight="bold" className="mt-0.5 text-[#1F6C9F] shrink-0" />
                <span>Uji coba checkout langsung dari HP ke panel admin real-time</span>
              </div>
              <div className="flex items-start gap-2.5">
                <UsersThree size={17} weight="bold" className="mt-0.5 text-[#956400] shrink-0" />
                <span>Aktivasi Trial 14 Hari &amp; skema kolektif independen</span>
              </div>
            </div>
            <div className="border-t border-[#EAEAEA] pt-3 flex items-center justify-between text-xs text-[#787774]">
              <span>Pembicara: Sabil Murti</span>
              <span className="font-mono text-[#111111]">{CONTACT.brand}</span>
            </div>
          </DoubleBezel>
        </div>
      </div>
    </div>
  );
}

/* ─── SLIDE 2: Origin Story & Collaboration with Pak Umar ─── */
export function SlideOriginStory() {
  return (
    <div className="flex flex-col justify-between gap-4 lg:gap-5 h-full">
      <div className="space-y-2">
        <div className="stagger-item">
          <PastelTag tone="sky">Latar Belakang &amp; Evolusi Produk</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111]"
          style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3.1rem)' }}
        >
          Dari diskusi jujur bersama Pak Umar hingga lahirnya{' '}
          <span className="italic">Murtix Cloud.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 my-auto">
        {ORIGIN_MILESTONES.map((item, idx) => (
          <DoubleBezel key={item.phase} className="stagger-item" innerClassName="p-4 lg:p-4.5 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <PastelTag tone={item.tone}>{item.phase}</PastelTag>
                <span className="font-mono text-xs text-[#787774] tabular-nums-strict">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="text-[15px] font-semibold tracking-tight text-[#111111] leading-snug">
                {item.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#787774]">{item.body}</p>
            </div>
            <div className="h-[2px] w-10 bg-[#EAEAEA]" />
          </DoubleBezel>
        ))}
      </div>

      <DoubleBezel className="stagger-item" innerClassName="px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3.5 bg-[#F7F6F3]">
        <blockquote className="font-editorial italic text-base md:text-lg text-[#111111] max-w-3xl">
          &ldquo;Bagaimana caranya biaya tetap serendah patungan Rp 500–600 ribu per tahun, tetapi
          setiap sekolah langsung berdiri sendiri tanpa saling tunggu dan tanpa drama perpanjangan
          tahun kedua?&rdquo;
        </blockquote>
        <div className="shrink-0 flex items-center gap-3 border-t md:border-t-0 md:border-l border-[#EAEAEA] pt-2.5 md:pt-0 md:pl-5">
          <div>
            <p className="font-mono text-xs font-semibold text-[#346538]">JAWABAN ARSITEKTUR</p>
            <p className="text-xs text-[#2F3437] mt-0.5">
              Multi-Tenant SaaS • 1 Sekolah = 1 Database
            </p>
          </div>
        </div>
      </DoubleBezel>
    </div>
  );
}

/* ─── SLIDE 3: Gapless Asymmetrical Bento Grid (4 Realities) ─── */
export function SlideRealityBento() {
  const icons = [DeviceMobile, Receipt, UsersThree, HandCoins];

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone="rose">Kondisi Lapangan</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-4xl text-[#111111]"
            style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.85rem)' }}
          >
            Empat hambatan harian yang dialami pengelola Business Center SMK.
          </h2>
        </div>
        <p className="stagger-item text-xs md:text-sm text-[#787774] max-w-xs">
          Bukan asumsi dari luar — seluruh fitur kami diturunkan langsung dari kendala transaksi
          harian di ruang praktik.
        </p>
      </div>

      {/* Mathematically verified gapless 12-col dense bento: Row 1 (7+5=12), Row 2 (5+7=12) */}
      <div className="grid grid-cols-1 md:grid-cols-12 grid-flow-dense gap-3.5 my-auto">
        {REALITY_PROBLEMS.map((prob, idx) => {
          const Icon = icons[idx];
          return (
            <DoubleBezel
              key={prob.id}
              className={`stagger-item ${prob.span}`}
              innerClassName="p-4 lg:p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <PastelTag tone={prob.tone}>{prob.tag}</PastelTag>
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] text-[#111111]">
                    <Icon size={16} weight="bold" />
                  </div>
                </div>
                <h3 className="text-base font-semibold tracking-tight text-[#111111]">
                  {prob.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#787774]">{prob.description}</p>
              </div>
              <div className="border-t border-[#EAEAEA] pt-2.5 font-mono text-[11px] font-medium text-[#2F3437]">
                {prob.metric}
              </div>
            </DoubleBezel>
          );
        })}
      </div>
    </div>
  );
}

/* ─── SLIDE 4: Product Philosophy (Focused & Lightweight) ─── */
export function SlidePhilosophy() {
  const builtFor = [
    {
      title: 'Katalog Cepat & Pre-Order Sekolah',
      desc: 'Siswa dan guru memesan jajanan, seragam, jasa cetak, atau produk jurusan dari HP dalam hitungan detik.',
    },
    {
      title: 'Sakelar Ketersediaan Sekali Klik',
      desc: 'Cukup ubah status Tersedia / Habis tanpa input stok opname gudang yang memperlambat petugas piket.',
    },
    {
      title: 'Checkout Cash Akurat & QRIS Resmi',
      desc: 'Pembayaran tunai mewajibkan input nominal uang pembeli sehingga petugas piket langsung melihat kembalian pasti.',
    },
    {
      title: 'Laboratorium Digital Marketing Siswa',
      desc: 'Siswa jurusan pemasaran langsung praktik mengelola kupon diskon, event flash sale, layanan pelanggan, dan analitik omzet.',
    },
  ];

  const intentionallyExcluded = [
    {
      title: 'Bukan Pengganti Kasir Fisik (POS)',
      desc: 'Mayoritas SMK sudah memakai aplikasi kasir fisik tersendiri seperti iPos. Murtix Cloud melengkapinya sebagai kanal pemesanan online, bukan menumpuk pekerjaan.',
    },
    {
      title: 'Tanpa Manajemen Stok Gudang Rumit',
      desc: 'Barang titipan harian dan pre-order jurusan bersifat dinamis. Pengurangan stok otomatis justru sering membuat produk terkunci habis saat masih tersedia.',
    },
    {
      title: 'Tanpa Modul Akuntansi & Laba Rugi Rumit',
      desc: 'Fokus tajam pada pencatatan penjualan, peringkat kinerja produk, metode bayar, dan ekspor laporan siap lampir LPJ.',
    },
  ];

  return (
    <div className="flex flex-col justify-between gap-6 h-full">
      <div className="space-y-2.5">
        <div className="stagger-item">
          <PastelTag tone="sage">Filosofi Produk</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111]"
          style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.2rem)' }}
        >
          Sengaja dibuat ringan agar <span className="italic">benar-benar dipakai</span> setiap
          hari.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 my-auto">
        <DoubleBezel className="stagger-item lg:col-span-7" highlighted innerClassName="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
            <div className="flex items-center gap-2 text-[#346538]">
              <CheckCircle size={19} weight="bold" />
              <span className="text-sm font-semibold">Yang Kami Fokuskan di Murtix Cloud</span>
            </div>
            <span className="font-mono text-[11px] text-[#787774]">Kecepatan &lt;2 dtk</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {builtFor.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] p-4 space-y-1.5"
              >
                <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                <p className="text-xs leading-relaxed text-[#787774]">{item.desc}</p>
              </div>
            ))}
          </div>
        </DoubleBezel>

        <DoubleBezel className="stagger-item lg:col-span-5" innerClassName="p-6 space-y-4 bg-[#FBFBFA]">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
            <div className="flex items-center gap-2 text-[#9F2F2D]">
              <Prohibit size={19} weight="bold" />
              <span className="text-sm font-semibold">Yang Sengaja Tidak Dimasukkan</span>
            </div>
            <span className="font-mono text-[11px] text-[#787774]">Anti Tumpang Tindih</span>
          </div>
          <div className="space-y-3.5">
            {intentionallyExcluded.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <XCircle size={17} weight="bold" className="mt-0.5 text-[#9F2F2D] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                  <p className="text-xs leading-relaxed text-[#787774] mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </DoubleBezel>
      </div>
    </div>
  );
}

/* ─── SLIDE 5: Screenshot Showcase — Storefront & Checkout ─── */
export function SlideShowcaseStorefront({ onInspect }) {
  return (
    <div className="flex flex-col justify-between gap-3.5 h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone="sky">Tampilan Pembeli</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-4xl text-[#111111]"
            style={{ fontSize: 'clamp(1.65rem, 2.9vw, 2.6rem)' }}
          >
            Etalase bersih &amp; checkout di HP selesai di bawah 30 detik.
          </h2>
        </div>
        <div className="stagger-item flex flex-wrap gap-1.5">
          <PastelTag tone="neutral">Varian Dinamis</PastelTag>
          <PastelTag tone="sage">Cash Nominal Wajib</PastelTag>
          <PastelTag tone="ochre">QRIS Resmi</PastelTag>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center my-auto">
        <div className="stagger-item lg:col-span-7">
          <FauxOsWindow
            url="https://demo.murtix.cloud"
            title="Etalase Produk & Kategori Mitra Jurusan"
            caption="Klik untuk memperbesar"
            src={SCREENSHOT_ASSETS.storefront}
            alt="Tangkapan layar etalase Murtix Cloud"
            aspectClass="aspect-[16/9.5]"
            onInspect={onInspect}
          />
        </div>

        <div className="stagger-item lg:col-span-5 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full max-w-[195px] shrink-0">
            <MobileFrame
              src={SCREENSHOT_ASSETS.checkout}
              alt="Tangkapan layar checkout seluler Cash dan QRIS"
              label="Checkout HP • Cash & QRIS"
              onInspect={onInspect}
            />
          </div>
          <div className="w-full space-y-2.5">
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-3.5 text-xs text-[#2F3437] space-y-1">
              <p className="font-semibold text-[#111111]">Alur Tanpa Login Ribet</p>
              <p className="text-[11px] text-[#787774] leading-relaxed">
                Siswa dan guru langsung pilih produk, masukkan kupon{' '}
                <span className="font-mono text-[#111111]">FORUM10</span>, lalu checkout tanpa bikin
                akun.
              </p>
            </div>
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FDFBF7] p-3.5 text-xs text-[#2F3437] space-y-1">
              <p className="font-semibold text-[#111111]">Anti Salah Kembalian</p>
              <p className="text-[11px] text-[#787774] leading-relaxed">
                Pilihan tunai mewajibkan nominal uang bayar sehingga petugas piket langsung melihat
                uang kembalian pasti.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SLIDE 6: Screenshot Showcase — Admin Panel & PDF LPJ ─── */
export function SlideShowcaseAdmin({ onInspect }) {
  return (
    <div className="flex flex-col justify-between gap-3.5 h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone="ochre">Panel Pengelola &amp; Pelaporan</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-4xl text-[#111111]"
            style={{ fontSize: 'clamp(1.65rem, 2.9vw, 2.55rem)' }}
          >
            Pesanan masuk real-time &amp; laporan PDF siap lampir LPJ.
          </h2>
        </div>
        <div className="stagger-item flex items-center gap-2 text-xs font-mono text-[#346538] bg-[#EDF3EC] px-3 py-1 rounded-full shrink-0">
          <FilePdf size={14} weight="bold" />
          <span>Export PDF LPJ + Excel + CSV</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="stagger-item lg:col-span-6">
          <FauxOsWindow
            url="https://demo.murtix.cloud/admin"
            title="Dashboard & Pesanan Real-Time"
            caption="Notifikasi instan + cetak struk"
            src={SCREENSHOT_ASSETS.adminDashboard}
            alt="Tangkapan layar panel admin Murtix Cloud"
            aspectClass="aspect-[16/9.2]"
            onInspect={onInspect}
          />
        </div>
        <div className="stagger-item lg:col-span-6">
          <FauxOsWindow
            url="https://demo.murtix.cloud/admin/reports"
            title="Kinerja Penjualan & Export LPJ"
            caption="Ranking SKU, PDF & Excel"
            src={SCREENSHOT_ASSETS.adminReports}
            alt="Tangkapan layar laporan analitik Murtix Cloud"
            aspectClass="aspect-[16/9.2]"
            onInspect={onInspect}
          />
        </div>
      </div>

      <div className="stagger-item grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            icon: Lightning,
            title: 'Notifikasi Instan',
            text: 'Pesanan dari HP siswa langsung tampil di layar piket tanpa muat ulang.',
          },
          {
            icon: Receipt,
            title: 'Kinerja Penjualan Produk',
            text: 'Peringkat produk terlaris, kategori, mitra jurusan, volume, dan kontribusi omzet.',
          },
          {
            icon: ShieldCheck,
            title: 'Kendali Piket Aman',
            text: 'Audit Activity Log & Device Lock menjaga akuntabilitas pergantian siswa piket.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2.5 flex items-start gap-2.5"
          >
            <item.icon size={16} weight="bold" className="mt-0.5 text-[#111111] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#111111]">{item.title}</p>
              <p className="text-[11px] leading-snug text-[#787774] mt-0.5">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SLIDE 7: Murtix Cloud Ecosystem & Database Isolation ─── */
export function SlideShowcaseEcosystem({ onInspect }) {
  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
        <div className="space-y-1.5">
          <div className="stagger-item">
            <PastelTag tone="sage">Ekosistem &amp; Keamanan Data</PastelTag>
          </div>
          <h2
            className="stagger-item font-editorial max-w-4xl text-[#111111]"
            style={{ fontSize: 'clamp(1.7rem, 3vw, 2.65rem)' }}
          >
            Satu platform <span className="font-mono text-[0.85em]">murtix.cloud</span>, database
            100% terisolasi per sekolah.
          </h2>
        </div>
        <div className="stagger-item font-mono text-xs text-[#787774]">
          SQLite WAL Terpisah • Media Terpisah • Token Terisolasi
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="stagger-item lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FauxOsWindow
            url="murtix.cloud"
            title="Portal Pendaftaran Mandiri"
            caption="Trial 14 hari aktif <5 detik"
            src={SCREENSHOT_ASSETS.murtixLanding}
            alt="Tangkapan layar portal murtix.cloud"
            aspectClass="aspect-[4/3]"
            compactChrome
            onInspect={onInspect}
          />
          <FauxOsWindow
            url="console.murtix.cloud"
            title="Konsol Manajemen Tenant"
            caption="Aktivasi paket & rombongan"
            src={SCREENSHOT_ASSETS.console}
            alt="Tangkapan layar konsol developer murtix.cloud"
            aspectClass="aspect-[4/3]"
            compactChrome
            onInspect={onInspect}
          />
        </div>

        <DoubleBezel className="stagger-item lg:col-span-5" highlighted innerClassName="p-5 flex flex-col justify-between gap-3.5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#346538] font-semibold">
              Arsitektur Isolasi Multi-Tenant
            </p>
            <h3 className="text-base font-semibold text-[#111111]">
              Kenapa Data Sekolah A Mustahil Bocor ke Sekolah B
            </h3>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div className="rounded-xl border border-[#EAEAEA] bg-[#F7F6F3] p-2.5 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[#111111] font-semibold">
                <Globe size={15} weight="bold" />
                Router Host Wildcard
              </span>
              <span className="text-[#787774]">*.murtix.cloud</span>
            </div>

            <div className="grid grid-cols-1 gap-2 pl-4 border-l-2 border-[#EAEAEA]">
              {[
                {
                  host: 'smkn1kendal.murtix.cloud',
                  db: 'tenants/smkn1kendal.sqlite',
                  tone: 'text-[#346538] bg-[#EDF3EC]',
                },
                {
                  host: 'smkn2solo.murtix.cloud',
                  db: 'tenants/smkn2solo.sqlite',
                  tone: 'text-[#1F6C9F] bg-[#E1F3FE]',
                },
                {
                  host: 'bc.smk-x.sch.id',
                  db: 'tenants/smk-x.sqlite',
                  tone: 'text-[#956400] bg-[#FBF3DB]',
                },
              ].map((tenant) => (
                <div
                  key={tenant.host}
                  className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <span className="truncate text-[11px] text-[#111111]">{tenant.host}</span>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-semibold shrink-0 flex items-center gap-1 ${tenant.tone}`}>
                    <Database size={11} weight="bold" />
                    {tenant.db}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EAEAEA] pt-2.5 flex items-center justify-between text-xs text-[#787774]">
            <span className="flex items-center gap-1.5 text-[#2F3437] font-medium">
              <ClockCountdown size={15} weight="bold" />
              Provisi otomatis &lt;5 detik
            </span>
            <span className="font-mono text-[11px]">Zero Cross-Tenant Leak</span>
          </div>
        </DoubleBezel>
      </div>
    </div>
  );
}
