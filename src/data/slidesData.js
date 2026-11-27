export const CONTACT = {
  brand: 'Murtix Group',
  product: 'Murtix Cloud',
  domain: 'https://murtix.cloud',
  demoDomain: 'https://demo.murtix.cloud',
  consoleDomain: 'https://console.murtix.cloud',
  whatsappDisplay: '0882-0034-27575',
  whatsappUrl: 'https://wa.me/62882003427575',
  forumCoupon: 'FORUM10',
  forumCollectiveCode: 'FORUMJATENG',
};

export const ORIGIN_MILESTONES = [
  {
    phase: 'Tahap 1',
    title: 'Lahir di Ruang Praktik BC',
    tone: 'sage',
    body: 'Dibangun bukan sebagai proyek teori, melainkan e-commerce operasional harian untuk katalog mitra jurusan, checkout Cash/QRIS, dan laporan transaksi Business Center SMK.',
  },
  {
    phase: 'Tahap 2',
    title: 'Diskusi Terbuka dengan Pak Umar',
    tone: 'sky',
    body: 'Saat dibawa ke forum guru pemasaran, Pak Umar menyampaikan realitas penting: harga sistem dedicated Rp 2,35 juta per tahun masih terasa berat untuk kas BC dan BOS banyak sekolah.',
  },
  {
    phase: 'Tahap 3',
    title: 'Wacana Patungan & Risikonya',
    tone: 'ochre',
    body: 'Muncul ide 4–5 sekolah patungan satu server agar jatuh di Rp 500–600 ribu. Namun patungan manual punya celah: saling tunggu, rawan putus di tahun ke-2, dan data tercampur.',
  },
  {
    phase: 'Tahap 4',
    title: 'Arsitektur Murtix Cloud SaaS',
    tone: 'sage',
    body: 'Solusi akhirnya: platform multi-tenant dengan database terisolasi per sekolah. Tetap terjangkau Rp 500rb–600rb/tahun, aktif kurang dari 5 detik, dan tahun ke-2 tetap 100% mandiri.',
  },
];

export const REALITY_PROBLEMS = [
  {
    id: 'wa-chaos',
    span: 'md:col-span-7',
    tag: 'Operasional Harian',
    tone: 'rose',
    title: 'Pesanan Lewat Chat Tercecer Saat Jam Istirahat',
    description:
      'Order jajanan, seragam, atau produk jurusan masuk bercampur di WhatsApp pribadi guru dan siswa piket. Catatan varian, jumlah, dan uang kembalian sering meleset ketika antrean menumpuk.',
    metric: 'Risiko salah hitung & pesanan terlewat setiap hari',
  },
  {
    id: 'manual-lpj',
    span: 'md:col-span-5',
    tag: 'Administrasi',
    tone: 'ochre',
    title: 'Rekap Nota & LPJ Masih Manual',
    description:
      'Akhir bulan guru pembimbing harus menyalin nota kertas satu per satu ke Excel demi laporan ke Kepala Sekolah dan mitra jurusan.',
    metric: 'Jam kerja guru habis untuk input ulang data',
  },
  {
    id: 'practice-gap',
    span: 'md:col-span-5',
    tag: 'Pembelajaran Pemasaran',
    tone: 'sky',
    title: 'Siswa Butuh Toko Hidup, Bukan Sekadar Teori',
    description:
      'Materi digital marketing, pengelolaan kupon promo, flash sale, dan layanan pelanggan jauh lebih tajam bila dipraktikkan langsung di etalase sekolah sendiri.',
    metric: 'Portofolio operasional nyata untuk kelas XI & XII',
  },
  {
    id: 'build-cost',
    span: 'md:col-span-7',
    tag: 'Keberlanjutan Sistem',
    tone: 'sage',
    title: 'Membangun Web Dari Nol Mahal & Rawan Mangkrak',
    description:
      'Menyewa jasa pembuatan website terpisah memakan biaya jutaan rupiah, ditambah risiko server mati atau tidak ada yang merawat setelah pengembang awal lulus atau pindah.',
    metric: 'Butuh infrastruktur terkelola yang siap pakai jangka panjang',
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Pintu masuk cepat & masa uji coba 14 hari',
    badge: 'Paling Terjangkau',
    badgeTone: 'sage',
    normalPrice: 600000,
    collectivePrice: 500000,
    renewalPrice: 600000,
    domain: '<namasekolah>.murtix.cloud',
    watermark: 'Badge Murtix di footer & splash',
    featured: false,
    highlights: [
      'Hingga 40 produk aktif + varian dinamis',
      'Maks. 2 akun admin & 2 mitra jurusan',
      'Storage media 150 MB & hingga 6 produk unggulan',
      'Checkout Cash (nominal wajib) & QRIS + Struk',
      'Ringkasan KPI & Export CSV Pesanan',
    ],
  },
  {
    id: 'standard',
    name: 'Standar',
    tagline: 'Untuk Business Center aktif & praktik kelas pemasaran',
    badge: 'Rekomendasi BC Aktif',
    badgeTone: 'sky',
    normalPrice: 1200000,
    collectivePrice: 1050000,
    renewalPrice: 1200000,
    domain: 'Gratis sambung bc.smkX.sch.id (+Rp 200rb .com)',
    watermark: 'Badge halus di footer',
    featured: true,
    highlights: [
      'Produk, Akun Admin & Mitra Jurusan Unlimited',
      'Storage foto & media 1 GB',
      'Kupon Diskon & Event Flash Sale aktif',
      'Notifikasi pesanan Real-Time (WebSocket + Push)',
      'Grafik penjualan & Export Laporan Excel',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Paket lengkap seperti demo.murtix.cloud + White-Label',
    badge: 'Full Suite',
    badgeTone: 'ochre',
    normalPrice: 2350000,
    collectivePrice: 2100000,
    renewalPrice: 1800000,
    domain: 'Gratis 1 Domain .com / .sch.id tiap tahun',
    watermark: '100% White-Label (tanpa watermark Murtix)',
    featured: false,
    highlights: [
      'Semua fitur Standar + Storage 5 GB',
      'Live Chat Pembeli ↔ Admin secara Real-Time',
      'Analitik Penuh + Export PDF Siap LPJ & Excel',
      'Audit Activity Log & Device Lock keamanan piket',
      'Full Setup, Training & Dukungan Prioritas',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Harga Normal (Tahun 1)',
    starter: 'Rp 600.000/thn',
    standard: 'Rp 1.200.000/thn',
    enterprise: 'Rp 2.350.000/thn',
    mono: true,
  },
  {
    feature: 'Promo Kolektif (≥3 Sekolah)',
    starter: 'Rp 500.000/thn',
    standard: 'Rp 1.050.000/thn',
    enterprise: 'Rp 2.100.000/thn',
    mono: true,
    highlight: true,
  },
  {
    feature: 'Perpanjangan Tahun ke-2+',
    starter: 'Rp 600.000/thn',
    standard: 'Rp 1.200.000/thn',
    enterprise: 'Rp 1.800.000/thn',
    mono: true,
  },
  {
    feature: 'Alamat Domain',
    starter: '<nama>.murtix.cloud',
    standard: 'Gratis bc.smkX.sch.id',
    enterprise: 'Gratis .com / .sch.id',
  },
  {
    feature: 'Kuota Produk / Admin / Mitra',
    starter: '40 / 2 / 2',
    standard: 'Unlimited',
    enterprise: 'Unlimited',
    mono: true,
  },
  {
    feature: 'Storage Foto & Media',
    starter: '150 MB',
    standard: '1 GB',
    enterprise: '5 GB',
    mono: true,
  },
  {
    feature: 'Katalog, Checkout Cash/QRIS & Struk',
    starter: true,
    standard: true,
    enterprise: true,
  },
  {
    feature: 'Kupon Diskon & Event Flash Sale',
    starter: false,
    standard: true,
    enterprise: true,
  },
  {
    feature: 'Notifikasi Pesanan Real-Time',
    starter: 'Refresh manual',
    standard: true,
    enterprise: true,
  },
  {
    feature: 'Live Chat Pembeli ↔ Admin',
    starter: 'Link wa.me',
    standard: 'Link wa.me',
    enterprise: 'Real-Time',
  },
  {
    feature: 'Laporan Keuangan & Export',
    starter: 'KPI + CSV',
    standard: 'Grafik + Excel',
    enterprise: 'Analitik + PDF LPJ & Excel',
  },
  {
    feature: 'Audit Activity Log & Device Lock',
    starter: false,
    standard: false,
    enterprise: true,
  },
  {
    feature: 'Identitas / White-Label',
    starter: 'Badge footer & splash',
    standard: 'Badge halus footer',
    enterprise: '100% White-Label',
  },
  {
    feature: 'Dukungan & Pendampingan',
    starter: 'Self-Service + Panduan',
    standard: 'Setup Domain + WA Cepat',
    enterprise: 'Full Setup + Training + Prioritas',
  },
];

export const SLIDES_META = [
  {
    id: 1,
    slug: 'cover',
    shortTitle: 'Pembukaan',
    timeCue: '00:00 – 03:00',
    durationMin: 3,
    speakerNotes: [
      'Sapa seluruh Bapak/Ibu guru pemasaran se-Jawa Tengah dan ucapkan terima kasih kepada Pak Umar serta pengurus forum.',
      'Perkenalkan diri sebagai Sabil Murti dari Murtix Group — bukan membawa teori brosur, melainkan sistem e-commerce nyata yang lahir di Business Center SMK.',
      'Lempar pertanyaan angkat tangan: siapa di sekolahnya yang masih menerima pesanan BC lewat chat WA pribadi lalu merekap manual?',
    ],
    stageAction: 'Tekan Start Timer 45:00 di bar kontrol bawah saat mulai berbicara.',
  },
  {
    id: 2,
    slug: 'origin-pak-umar',
    shortTitle: 'Kisah Pak Umar',
    timeCue: '03:00 – 10:00',
    durationMin: 7,
    speakerNotes: [
      'Ceritakan jujur perjalanan dari sistem e-commerce BC nyata yang awalnya berharga dedicated Rp 2,35 juta per tahun.',
      'Ungkap diskusi terbuka dengan Pak Umar: Rp 2,35 juta berat bagi banyak kas BC dan anggaran BOS di tahun pertama.',
      'Jelaskan kenapa ide awal patungan 4–5 sekolah diubah menjadi Murtix Cloud Multi-Tenant SaaS: tetap semurah Rp 500rb–600rb/thn, tanpa saling tunggu, dan tahun ke-2 100% mandiri.',
    ],
    stageAction: 'Bicara dengan tempo santai dan jujur; ini segmen utama pembangun kepercayaan audiens.',
  },
  {
    id: 3,
    slug: 'realitas-bc',
    shortTitle: 'Realitas BC SMK',
    timeCue: '10:00 – 12:00',
    durationMin: 2,
    speakerNotes: [
      'Validasi 4 hambatan harian: order WA tercecer saat istirahat, rekap LPJ manual akhir bulan, minimnya toko hidup untuk praktik siswa, dan mahalnya bangun web sendiri.',
      'Tunjukkan bahwa seluruh fitur Murtix Cloud dirancang langsung dari empat masalah konkret ini.',
    ],
    stageAction: 'Tunjuk satu per satu blok bento agar audiens mudah mengikuti.',
  },
  {
    id: 4,
    slug: 'filosofi-produk',
    shortTitle: 'Filosofi Produk',
    timeCue: '12:00 – 15:00',
    durationMin: 3,
    speakerNotes: [
      'Tekankan dua batasan yang sengaja dibuat: (1) Bukan pengganti kasir fisik POS/iPos, (2) Tanpa manajemen stok gudang kuantitatif yang bikin siswa piket repot.',
      'Cukup sakelar Tersedia/Habis. Fokus penuh pada katalog cepat, pre-order, checkout di HP kurang dari 30 detik, dan praktik digital marketing siswa.',
    ],
    stageAction: 'Tegaskan ini sejak awal agar mencegah pertanyaan salah paham tentang kasir barcode.',
  },
  {
    id: 5,
    slug: 'showcase-storefront',
    shortTitle: 'Etalase & Checkout',
    timeCue: '15:00 – 15:45',
    durationMin: 1,
    speakerNotes: [
      'Tunjukkan tampilan sisi pembeli di desktop maupun HP: katalog per jurusan/kategori, varian dinamis, checkout Cash dengan nominal uang wajib (anti salah kembalian), dan pembayaran QRIS.',
      'Klik gambar untuk memperbesar di proyektor bila perlu.',
    ],
    stageAction: 'Pengantar visual cepat sebelum berpindah ke demo langsung.',
  },
  {
    id: 6,
    slug: 'showcase-admin',
    shortTitle: 'Panel Admin & LPJ',
    timeCue: '15:45 – 16:30',
    durationMin: 1,
    speakerNotes: [
      'Tunjukkan panel pengelola: pesanan masuk real-time, status pesanan, cetak struk/invoice, serta tab Kinerja Penjualan Produk dan Export Laporan PDF LPJ + Excel.',
      'Sorot bahwa tidak ada metrik stok gudang yang membingungkan — murni kinerja omzet dan kontribusi produk.',
    ],
    stageAction: 'Tekankan kemudahan guru menyusun laporan akhir bulan ke Kepala Sekolah.',
  },
  {
    id: 7,
    slug: 'showcase-ecosystem',
    shortTitle: 'Ekosistem & Isolasi',
    timeCue: '16:30 – 17:00',
    durationMin: 1,
    speakerNotes: [
      'Tunjukkan halaman pendaftaran murtix.cloud serta arsitektur isolasi database: 1 sekolah = 1 file database SQLite dan folder media terpisah.',
      'Jamin ke audiens bahwa data penjualan sekolah A secara teknis tidak mungkin terlihat oleh sekolah B.',
    ],
    stageAction: 'Tips panggung: tekan G lalu lompat ke Slide 11 untuk Live Demo sekarang, atau lanjut urut.',
  },
  {
    id: 8,
    slug: 'trial-kolektif',
    shortTitle: 'Trial & Rombongan',
    timeCue: '27:00 – 29:30',
    durationMin: 2.5,
    speakerNotes: [
      'Jelaskan 4 langkah aktivasi otomatis: daftar <5 detik langsung aktif Trial 14 Hari (fitur Starter), buat/gabung Kode Rombongan, kumpul 3 sekolah otomatis diskon.',
      'Klik tombol simulator interaktif (1 → 2 → 3 sekolah) di layar agar guru melihat langsung cara diskon Rp 600rb turun menjadi Rp 500rb tanpa kehilangan kemandirian tahun ke-2.',
    ],
    stageAction: 'Klik simulator 1 → 2 → 3 Sekolah secara langsung di layar proyektor!',
  },
  {
    id: 9,
    slug: 'paket-harga',
    shortTitle: '3 Paket Harga',
    timeCue: '29:30 – 32:30',
    durationMin: 3,
    speakerNotes: [
      'Mulai pada mode Harga Normal: Starter Rp 600rb, Standar Rp 1,2jt, Enterprise Rp 2,35jt (perpanjangan turun jadi Rp 1,8jt).',
      'Lalu klik toggle Promo Kolektif (≥3 Sekolah) di proyektor: Starter jadi Rp 500rb (~Rp 41rb/bln), Standar Rp 1,05jt, Enterprise Rp 2,1jt.',
      'Tegaskan sekolah bisa mulai dari Trial/Starter dulu lalu upgrade kapan saja tanpa kehilangan data.',
    ],
    stageAction: 'Klik toggle Harga Normal ↔ Promo Kolektif Forum di atas kartu harga.',
  },
  {
    id: 10,
    slug: 'tabel-perbandingan',
    shortTitle: 'Tabel Perbandingan',
    timeCue: '32:30 – 35:00',
    durationMin: 2.5,
    speakerNotes: [
      'Beri waktu audiens membaca tabel perbandingan jujur tanpa biaya tersembunyi.',
      'Garis bawahi pembeda kunci: Standar membuka kuota Unlimited + Kupon/Flash Sale + Export Excel + Domain .sch.id; Enterprise membuka LiveChat + PDF LPJ + Audit Log + White-Label.',
    ],
    stageAction: 'Biarkan tabel tampil stabil 1–2 menit agar guru sempat memotret layar.',
  },
  {
    id: 11,
    slug: 'live-demo',
    shortTitle: 'Live Demo QR',
    timeCue: '17:00 – 27:00',
    durationMin: 10,
    speakerNotes: [
      'Ajak 2–3 guru di ruangan scan QR menuju demo.murtix.cloud dan tes checkout sekarang menggunakan kupon FORUM10.',
      'Pindah ke Tab 2 (demo.murtix.cloud/admin): tunjukkan pesanan guru masuk secara real-time, sebut namanya, cetak struk, tunjukkan Kupon/Flash Sale/LiveChat.',
      'Tutup demo dengan wow-moment: klik Export PDF Laporan LPJ dan buka hasilnya di proyektor!',
    ],
    stageAction: 'Berikan waktu 60 detik untuk guru scan QR, lalu pindah ke Tab 2 browser (Admin Demo).',
  },
  {
    id: 12,
    slug: 'daftar-trial',
    shortTitle: 'Praktik Daftar',
    timeCue: '35:00 – 40:00',
    durationMin: 5,
    speakerNotes: [
      'Pimpin ruangan praktik langsung: scan QR menuju murtix.cloud dan buat web <namasekolah>.murtix.cloud sekarang (Trial 14 Hari gratis, tanpa kartu kredit).',
      'Instruksikan memasukkan kode rombongan forum FORUMJATENG (atau bikin kode rombongan per kabupaten/kota bertiga).',
      'Apresiasi guru pertama yang berhasil mengaktifkan tokonya dalam ruangan.',
    ],
    stageAction: 'Dampingi guru 3–5 menit, pastikan halaman sukses & link toko muncul di HP mereka.',
  },
  {
    id: 13,
    slug: 'penutup-qa',
    shortTitle: 'Penutup & Q&A',
    timeCue: '40:00 – 45:00',
    durationMin: 5,
    speakerNotes: [
      'Rangkum 3 janji Murtix Group: Coba Gratis 14 Hari Tanpa Risiko, 1 Sekolah = 1 Database Terisolasi, dan Promo Kolektif Independen.',
      'Tampilkan QR & nomor WhatsApp resmi 0882-0034-27575 untuk permintaan surat penawaran resmi BOS/RKAS.',
      'Buka sesi Q&A (gunakan Bank 10 Jawaban di PANDUAN_PRESENTASI_45_MENIT.md).',
    ],
    stageAction: 'Biarkan slide ini tetap tampil di layar sepanjang sesi Q&A dan foto bersama.',
  },
];

export const SCREENSHOT_ASSETS = {
  storefront: `${import.meta.env.BASE_URL}screenshots/storefront.png`,
  checkout: `${import.meta.env.BASE_URL}screenshots/checkout.png`,
  adminDashboard: `${import.meta.env.BASE_URL}screenshots/admin-dashboard.png`,
  adminReports: `${import.meta.env.BASE_URL}screenshots/admin-reports.png`,
  murtixLanding: `${import.meta.env.BASE_URL}screenshots/murtix-landing.png`,
  console: `${import.meta.env.BASE_URL}screenshots/console.png`,
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp', 'Rp ');
}
