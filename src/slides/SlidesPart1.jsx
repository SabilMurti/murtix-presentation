import {
  CheckCircle,
  ClockCountdown,
  DeviceMobile,
  FilePdf,
  Globe,
  Lightning,
  LockKey,
  Prohibit,
  Receipt,
  ShieldCheck,
  Storefront,
  UsersThree,
  XCircle,
} from '@phosphor-icons/react';
import {
  CONTACT,
  ORIGIN_ANCHORS,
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
            <p className="font-mono text-[11px] text-[#787774]">murtix.cloud/bc</p>
          </div>
        </div>
        <PastelTag tone="sage">Forum Guru Pemasaran se-Jawa Tengah</PastelTag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
        <div className="lg:col-span-8 space-y-6">
          <h1
            className="stagger-item font-editorial max-w-5xl text-[#111111] font-normal"
            style={{ fontSize: 'clamp(2.1rem, 5.2vw, 4.75rem)' }}
          >
            Infrastruktur e-commerce untuk{' '}
            <span className="italic text-[#2F3437]">Business Center SMK.</span>
          </h1>
          <p className="stagger-item max-w-2xl text-base md:text-lg leading-relaxed text-[#787774]">
            Lahir dari kebutuhan operasional nyata di ruang praktik sekolah — kini hadir melalui
            halaman khusus Business Center di{' '}
            <span className="font-mono text-[#111111]">murtix.cloud/bc</span> agar setiap SMK di
            Jawa Tengah bisa memiliki etalase digital sendiri dalam lima detik.
          </p>

          <div className="stagger-item flex flex-wrap items-center gap-3 pt-2">
            <EditorialButton onClick={() => onGoToSlide(9)} variant="dark">
              Buka Live Demo Panggung
            </EditorialButton>
            <EditorialButton onClick={() => onGoToSlide(7)} variant="light">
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
                <span>Uji coba checkout langsung dari HP ke panel pengelola</span>
              </div>
              <div className="flex items-start gap-2.5">
                <UsersThree size={17} weight="bold" className="mt-0.5 text-[#956400] shrink-0" />
                <span>Uji Coba Starter 14 Hari &amp; skema kolektif mandiri</span>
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

/* ─── SLIDE 2: Origin Story & Collaboration with Pak Umar (Minimalist Editorial Canvas) ─── */
export function SlideOriginStory() {
  return (
    <div className="flex flex-col justify-between gap-6 h-full py-1">
      <div className="space-y-3">
        <div className="stagger-item">
          <PastelTag tone="sky">Awal Mula Cerita</PastelTag>
        </div>
        <h2
          className="stagger-item font-editorial max-w-5xl text-[#111111] font-normal leading-[1.12]"
          style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.65rem)' }}
        >
          Dari diskusi jujur bersama Pak Umar hingga lahirnya{' '}
          <span className="italic text-[#2F3437]">Murtix Cloud.</span>
        </h2>
      </div>

      <div className="stagger-item my-auto max-w-5xl">
        <DoubleBezel
          highlighted
          innerClassName="px-5 py-6 sm:px-7 sm:py-8 md:px-10 md:py-10 bg-[#FFFFFF] flex flex-col gap-5 sm:gap-6"
        >
          <span
            aria-hidden="true"
            className="font-editorial text-5xl leading-none text-[#111111]/20 select-none -mb-3"
          >
            &ldquo;
          </span>
          <blockquote
            className="font-editorial italic text-[#111111] leading-[1.38]"
            style={{ fontSize: 'clamp(1.35rem, 2.35vw, 2.05rem)' }}
          >
            Bagaimana agar setiap SMK bisa memiliki toko digital Business Center sendiri yang aman,
            mandiri, dan terjangkau mulai Rp 500–600 ribu per tahun — tanpa harus saling tunggu dan
            tanpa drama perpanjangan?
          </blockquote>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAEA] pt-4 text-xs text-[#787774]">
            <span className="font-medium text-[#2F3437]">
              Titik awal perbincangan bersama Pak Umar
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
              Forum Guru Pemasaran Jawa Tengah
            </span>
          </div>
        </DoubleBezel>
      </div>

      <div className="stagger-item flex flex-wrap items-center gap-3 pt-1">
        {ORIGIN_ANCHORS.map((anchor) => (
          <PastelTag key={anchor.label} tone={anchor.tone} className="px-4 py-1.5 text-xs">
            {anchor.label}
          </PastelTag>
        ))}
      </div>
    </div>
  );
}

/* ─── SLIDE 3: Product Philosophy (Focused & Lightweight) ─── */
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
      title: 'Checkout Tunai Akurat & QRIS Resmi',
      desc: 'Pembayaran tunai mewajibkan input nominal uang pembeli sehingga petugas piket langsung melihat kembalian pasti.',
    },
    {
      title: 'Laboratorium Digital Marketing Siswa',
      desc: 'Siswa jurusan pemasaran langsung praktik mengelola kupon diskon, event flash sale, layanan pelanggan, dan analitik omzet.',
    },
  ];

  const intentionallyExcluded = [
    {
      title: 'Bukan Pengganti Kasir Fisik (iPos)',
      desc: 'Mayoritas SMK sudah memakai aplikasi kasir fisik tersendiri seperti iPos. Murtix Cloud melengkapinya sebagai kanal pemesanan online, bukan menumpuk pekerjaan.',
    },
    {
      title: 'Tanpa Manajemen Stok Gudang Rumit',
      desc: 'Barang titipan harian dan pre-order jurusan bersifat dinamis. Pengurangan stok otomatis justru sering membuat produk terkunci habis saat masih tersedia.',
    },
    {
      title: 'Tanpa Modul Akuntansi & Laba Rugi Rumit',
      desc: 'Fokus tajam pada pencatatan penjualan, peringkat kinerja produk, metode bayar, dan unduh laporan siap lampir LPJ.',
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

/* ─── SLIDE 4: Screenshot Showcase — Storefront & Checkout ─── */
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
          <PastelTag tone="neutral">Varian Produk</PastelTag>
          <PastelTag tone="sage">Tunai Nominal Wajib</PastelTag>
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
            alt="Tangkapan layar etalase katalog asli Murtix Cloud"
            aspectClass="aspect-[5/3]"
            onInspect={onInspect}
          />
        </div>

        <div className="stagger-item lg:col-span-5 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full max-w-[210px] sm:max-w-[192px] shrink-0">
            <MobileFrame
              src={SCREENSHOT_ASSETS.checkout}
              alt="Tangkapan layar checkout seluler asli Tunai dan QRIS"
              label="Checkout HP • Tunai & QRIS"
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

/* ─── SLIDE 5: Screenshot Showcase — Admin Panel & PDF LPJ ─── */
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
            Pesanan masuk seketika &amp; laporan PDF siap lampir LPJ.
          </h2>
        </div>
        <div className="stagger-item flex items-center gap-2 text-xs font-mono text-[#346538] bg-[#EDF3EC] px-3 py-1 rounded-full shrink-0">
          <FilePdf size={14} weight="bold" />
          <span>Unduh PDF LPJ + Excel + CSV</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="stagger-item lg:col-span-6">
          <FauxOsWindow
            url="https://demo.murtix.cloud/admin"
            title="Dashboard & Pesanan Langsung"
            caption="Notifikasi instan + cetak struk"
            src={SCREENSHOT_ASSETS.adminDashboard}
            alt="Tangkapan layar panel pengelola asli Murtix Cloud"
            aspectClass="aspect-[5/3]"
            onInspect={onInspect}
          />
        </div>
        <div className="stagger-item lg:col-span-6">
          <FauxOsWindow
            url="https://demo.murtix.cloud/admin/reports"
            title="Kinerja Penjualan & Unduh LPJ"
            caption="Peringkat produk, PDF & Excel"
            src={SCREENSHOT_ASSETS.adminReports}
            alt="Tangkapan layar laporan analitik asli Murtix Cloud"
            aspectClass="aspect-[5/3]"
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
            text: 'Catatan Aktivitas & Kunci Perangkat menjaga akuntabilitas pergantian siswa piket.',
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

/* ─── SLIDE 6: Murtix Cloud Ecosystem & School Data Isolation ─── */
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
            Satu layanan <span className="font-mono text-[0.85em]">murtix.cloud/bc</span>, 1 sekolah
            = 1 ruang data terpisah.
          </h2>
        </div>
        <div className="stagger-item font-mono text-xs text-[#787774] md:whitespace-nowrap md:shrink-0">
          Ruang Data Mandiri • Media Terpisah • Akses Aman
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="stagger-item lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FauxOsWindow
            url="murtix.cloud/bc"
            title="Halaman Layanan Business Center"
            caption="Uji coba 14 hari aktif <5 detik"
            src={SCREENSHOT_ASSETS.murtixLanding}
            alt="Tangkapan layar halaman layanan Business Center di murtix.cloud/bc"
            aspectClass="aspect-[4/3]"
            compactChrome
            onInspect={onInspect}
          />
          <FauxOsWindow
            url="console.murtix.cloud"
            title="Panel Pengelolaan Sekolah"
            caption="Aktivasi paket & rombongan"
            src={SCREENSHOT_ASSETS.console}
            alt="Tangkapan layar panel pengelolaan sekolah Murtix Cloud"
            aspectClass="aspect-[4/3]"
            compactChrome
            onInspect={onInspect}
          />
        </div>

        <DoubleBezel
          className="stagger-item lg:col-span-5"
          highlighted
          innerClassName="p-5 flex flex-col justify-between gap-3.5"
        >
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#346538] font-semibold">
              Keamanan &amp; Ruang Data Mandiri
            </p>
            <h3 className="text-base font-semibold text-[#111111]">
              Kenapa Data Sekolah A Mustahil Bocor ke Sekolah B
            </h3>
          </div>

          <div className="space-y-2 text-xs">
            <div className="rounded-xl border border-[#EAEAEA] bg-[#F7F6F3] p-2.5 flex flex-wrap items-center justify-between gap-1.5">
              <span className="flex items-center gap-2 text-[#111111] font-semibold">
                <Globe size={15} weight="bold" />
                Alamat Web Sekolah
              </span>
              <span className="font-mono text-[11px] text-[#787774]">namasekolah.murtix.cloud</span>
            </div>

            <div className="grid grid-cols-1 gap-2 pl-3 sm:pl-4 border-l-2 border-[#EAEAEA]">
              {[
                {
                  host: 'smkn1kendal.murtix.cloud',
                  vault: 'Ruang Data Terpisah • SMKN 1',
                  tone: 'text-[#346538] bg-[#EDF3EC]',
                },
                {
                  host: 'smkn2solo.murtix.cloud',
                  vault: 'Ruang Data Terpisah • SMKN 2',
                  tone: 'text-[#1F6C9F] bg-[#E1F3FE]',
                },
                {
                  host: 'bc.smk-x.sch.id',
                  vault: 'Ruang Data Terpisah • SMK X',
                  tone: 'text-[#956400] bg-[#FBF3DB]',
                },
              ].map((school) => (
                <div
                  key={school.host}
                  className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2"
                >
                  <span className="truncate font-mono text-[11px] text-[#111111]">
                    {school.host}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold shrink-0 inline-flex items-center gap-1 self-start sm:self-auto ${school.tone}`}
                  >
                    <LockKey size={11} weight="bold" />
                    {school.vault}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EAEAEA] pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#787774]">
            <span className="flex items-center gap-1.5 text-[#2F3437] font-medium">
              <ClockCountdown size={15} weight="bold" />
              Aktif otomatis &lt;5 detik
            </span>
            <span className="font-mono text-[11px] text-[#346538] font-semibold">
              Data Tidak Pernah Tercampur
            </span>
          </div>
        </DoubleBezel>
      </div>
    </div>
  );
}
