import { SITE } from '../../config/site.js';

// Editorial, human-authored legal, help, security, deletion, about, and contact copy.
// Strictly zero emojis, zero hype filler, zero internal upstream provider leaks.

const ID_CONTENT = {
  common: {
    appLabel: 'Aplikasi Resmi',
    packageLabel: 'ID Paket Google Play',
    developerLabel: 'Pengembang Terdaftar',
    updatedLabel: 'Pembaruan Terakhir',
    emailLabel: 'Email Privasi & Keamanan',
    slaLabel: 'Estimasi Proses',
    tocHeading: 'Daftar Isi Halaman',
    openWebApp: 'Buka Dashboard Web',
    openPlayStore: 'Aplikasi Google Play',
    openDeletionPortal: 'Ajukan Hapus Akun / Data',
    openHelpCenter: 'Buka Pusat Bantuan',
    openPrivacy: 'Baca Kebijakan Privasi',
    openSecurity: 'Pusat Keamanan'
  },

  deletionShared: {
    composerEyebrow: 'Formulir Permohonan Resmi',
    composerTitle: 'Susun permohonan penghapusan akun atau data',
    composerDesc:
      'Sudah tidak memasang aplikasi atau ingin menghapus sebagian data saja? Isi detail singkat di bawah ini untuk menghasilkan format permohonan terstruktur yang langsung siap dikirim ke tim privasi VTechOTP.',
    modeDataLabel: 'Hapus Sebagian Data (Akun Tetap Aktif)',
    modeAccountLabel: 'Hapus Akun & Seluruh Data Permanen',
    modeDataHint:
      'Sesuai persyaratan Data Deletion Google Play: Anda dapat meminta penghapusan data tertentu (riwayat pesan OTP, API key, webhook, atau sesi perangkat) tanpa menutup akun maupun saldo Koin Anda.',
    modeAccountHint:
      'Sesuai persyaratan Account Deletion Google Play: Akun dinonaktifkan permanen, email dilepas dari identitas aktif, seluruh sesi dicabut, dan sisa saldo Koin yang belum terpakai tidak dapat dikembalikan.',
    scopeLegend: 'Pilih data yang ingin dihapus (khusus mode hapus sebagian data)',
    scopes: [
      { id: 'otp_logs', label: 'Riwayat konten pesan SMS OTP & inbox email sementara', checked: true },
      { id: 'api_webhook', label: 'Kunci API personal (vtk_...) dan konfigurasi URL/secret Webhook', checked: true },
      { id: 'device_sessions', label: 'Token notifikasi push (FCM) dan sesi perangkat aktif', checked: false },
      { id: 'profile_meta', label: 'Data profil opsional & tautan akun Telegram/WhatsApp', checked: false }
    ],
    emailFieldLabel: 'Email atau Username Terdaftar di VTechOTP',
    emailPlaceholder: 'nama@email.com',
    noteFieldLabel: 'Catatan Tambahan (Opsional)',
    notePlaceholder: 'Contoh: Sudah uninstall aplikasi Android, mohon proses penghapusan data sesuai pilihan di atas.',
    previewLabel: 'Pratinjau Format Permohonan Resmi',
    sendEmailBtn: 'Kirim via Email Resmi',
    sendWaBtn: 'Kirim via WhatsApp Admin',
    copyBtn: 'Salin Format',
    copiedBtn: 'Tersalin',
    subjectData: 'Permohonan Hapus Sebagian Data VTechOTP (id.biz.vtech.otp)',
    subjectAccount: 'Permohonan Hapus Akun Permanen VTechOTP (id.biz.vtech.otp)',
    templateHeaderData: 'PERMOHONAN PENGHAPUSAN SEBAGIAN DATA — VTECHOTP',
    templateHeaderAccount: 'PERMOHONAN PENGHAPUSAN AKUN PERMANEN — VTECHOTP',
    defaultAccountPlaceholder: '[isi email atau username akun Anda]',
    slaNote: 'Setiap permohonan diverifikasi kepemilikannya dan diproses maksimal 7 hari kerja.',

    inAppTitle: 'Cara tercepat: hapus akun langsung dari aplikasi atau web',
    inAppDesc: 'Jika Anda masih dapat login, penghapusan akun berjalan mandiri tanpa perlu menunggu antrean admin.',
    inAppSteps: [
      {
        title: 'Buka aplikasi VTechOTP atau portal web',
        desc: 'Jalankan aplikasi Android VTechOTP (id.biz.vtech.otp) di perangkat Anda, atau login lewat browser di vtechotp.web.id.'
      },
      {
        title: 'Masuk ke halaman Profil',
        desc: 'Ketuk tab Profil di sudut kanan bawah aplikasi Android atau buka menu Profil pada bilah navigasi web.'
      },
      {
        title: 'Pilih menu Hapus Akun',
        desc: 'Gulir ke bagian pengelolaan akun lalu pilih Hapus Akun (Delete Account). Baca ringkasan konsekuensi penghapusan sebelum melanjutkan.'
      },
      {
        title: 'Konfirmasi kepemilikan & eksekusi instan',
        desc: 'Masukkan kata sandi akun (untuk akun email/password) lalu konfirmasi. Akun langsung dinonaktifkan permanen dan sesi login dicabut seketika.'
      }
    ],

    retentionTitle: 'Rincian data yang dihapus vs. data yang disimpan sementara',
    retentionDesc:
      'Kami memisahkan secara tegas antara data identitas pribadi yang langsung dihapus dan catatan pembukuan minimal yang diwajibkan untuk pencegahan penipuan.',
    retentionColumns: ['Kategori Data', 'Status Saat Permohonan Diproses', 'Masa Retensi'],
    retentionRows: [
      ['Profil akun, email aktif & kredensial login', 'Dihapus permanen / dianonimkan dari identitas aktif', 'Instan (mandiri) atau maks. 7 hari kerja'],
      ['Kunci API (vtk_...), URL Webhook & secret', 'Dicabut dan dihapus permanen', 'Instan hingga maks. 7 hari kerja'],
      ['Token notifikasi push (FCM) & sesi login aktif', 'Dihapus permanen, akses perangkat dihentikan', 'Instan hingga maks. 7 hari kerja'],
      ['Konten SMS OTP & inbox email sekali pakai', 'Dibersihkan otomatis secara berkala atau atas permintaan', 'Retensi operasional minimal'],
      ['Catatan transaksi finansial & log anti-penyalahgunaan', 'Dianonimkan (terlepas dari profil aktif), disimpan terbatas untuk audit hukum & pencegahan fraud', 'Maks. 180 hari – 5 tahun sesuai kewajiban audit']
    ]
  },

  privacy: {
    eyebrow: 'Privasi & Kepatuhan Google Play',
    heroTitle: 'Kebijakan Privasi & Penghapusan Akun VTechOTP',
    heroDesc:
      'Penjelasan transparan mengenai data apa yang dikumpulkan VTechOTP, bagaimana kami mengenkripsi dan mengisolasinya, serta cara menghapus akun maupun data Anda kapan saja.',
    contextBadge: 'Dokumen Kepatuhan Aktif',
    contextNote: 'Berlaku untuk aplikasi Android VTechOTP (id.biz.vtech.otp), Portal Web vtechotp.web.id, Bot Telegram, dan Developer REST API v1.',
    toc: [
      { id: 'identitas', label: 'Identitas & Ruang Lingkup' },
      { id: 'data-dikumpulkan', label: 'Data yang Dikumpulkan' },
      { id: 'penggunaan-data', label: 'Tujuan & Batasan Penggunaan' },
      { id: 'keamanan-isolasi', label: 'Enkripsi & Isolasi Data' },
      { id: 'hapus-akun', label: 'Penghapusan Akun & Data' },
      { id: 'retensi-data', label: 'Tabel Retensi Data' },
      { id: 'kontak-privasi', label: 'Hak & Kontak Privasi' }
    ],
    sections: [
      {
        id: 'identitas',
        heading: '1. Identitas Pengembang & Ruang Lingkup Kebijakan',
        paragraphs: [
          `Kebijakan Privasi ini mengatur pengelolaan data pribadi pengguna pada layanan VTechOTP yang diterbitkan secara resmi di Google Play Store dengan ID paket ${SITE.playStorePackage} oleh pengembang terdaftar ${SITE.developerName}.`,
          'Kebijakan ini mencakup seluruh kanal resmi VTechOTP: aplikasi Android, portal web utama (vtechotp.web.id), situs informasi resmi (vtech.biz.id), Bot Telegram resmi (@vtechotp_bot), serta antarmuka Developer REST API v1.'
        ],
        callout: {
          tone: 'info',
          title: 'Independensi Platform',
          body: 'VTechOTP adalah platform verifikasi cloud independen dan tidak berafiliasi dengan VTech Holdings Ltd., WhatsApp, Telegram, Google, maupun Meta.'
        }
      },
      {
        id: 'data-dikumpulkan',
        heading: '2. Jenis Data yang Kami Kumpulkan',
        paragraphs: [
          'Kami menerapkan prinsip minimisasi data — hanya informasi yang benar-benar diperlukan untuk menjalankan verifikasi OTP, menjaga keamanan saldo, dan mencegah penyalahgunaan yang diproses oleh sistem.'
        ],
        bullets: [
          'Data Identitas Akun: alamat email, username, kredensial terenkripsi (hash), atau pengenal login Google Sign-In jika Anda memilih masuk dengan akun Google.',
          'Data Transaksi & Ledger Koin: riwayat top-up, nominal saldo Koin, status pesanan OTP (berhasil, dibatalkan, atau auto-refund), serta catatan mutasi reseller bila Anda mengaktifkan toko reseller.',
          'Payload Verifikasi Sementara: isi pesan SMS OTP masuk dan inbox sewa email sementara yang hanya ditampilkan kepada pemilik sesi pesanan aktif.',
          'Data Teknis & Keamanan: alamat IP, informasi perangkat/browser, token notifikasi push (FCM) untuk alert kode masuk, serta log aktivitas anti-spam/anti-DDoS.',
          'Verifikasi Tambahan Opsional: nomor WhatsApp terverifikasi khusus bagi pengguna yang mengaktifkan fitur Developer Webhook atau Program Reseller.'
        ]
      },
      {
        id: 'penggunaan-data',
        heading: '3. Tujuan Penggunaan & Larangan Penjualan Data',
        paragraphs: [
          'Data Anda digunakan semata-mata untuk memproses pesanan nomor virtual dan sewa email OTP, mengirimkan notifikasi real-time, memverifikasi deposit otomatis 24/7, menghitung auto-refund atomik 100%, serta melindungi ekosistem dari penipuan maupun akses tidak sah.',
          'VTechOTP tidak pernah menjual, menyewakan, atau memperdagangkan data pribadi, daftar kontak, maupun isi pesan OTP pengguna kepada pengiklan atau broker data pihak ketiga.'
        ],
        bullets: [
          'Layanan pihak ketiga terbatas pada infrastruktur esensial: autentikasi Google Sign-In, pengiriman notifikasi Firebase Cloud Messaging (FCM), serta gateway pembayaran resmi untuk memvalidasi deposit.',
          'Layanan VTechOTP ditujukan bagi pengguna berusia minimal 18 tahun atau telah cakap hukum. Kami tidak secara sengaja mengumpulkan data dari anak di bawah umur.'
        ]
      },
      {
        id: 'keamanan-isolasi',
        heading: '4. Enkripsi Transport, Keamanan API & Isolasi Database',
        paragraphs: [
          'Seluruh pertukaran data antara perangkat pengguna, aplikasi Android, web dashboard, dan server API dienkripsi menggunakan protokol HTTPS/TLS modern. Kredensial kata sandi disimpan dalam format hash satu arah, sedangkan pengiriman webhook developer dilindungi tanda tangan kriptografis HMAC-SHA256.',
          'Untuk ekosistem toko reseller white-label (real.my.id), data member, pesanan, dan mutasi setiap toko diisolasi pada database multi-tenant tersendiri yang terpisah sepenuhnya dari koleksi akun utama VTechOTP.'
        ]
      }
    ],
    deletionHeading: '5. Penghapusan Akun & Penghapusan Data (Kepatuhan Google Play)',
    deletionIntro:
      'Setiap pengguna yang membuat akun di aplikasi Android VTechOTP maupun portal web memiliki kendali penuh untuk menghapus akun secara permanen beserta data terkaitnya, atau meminta penghapusan sebagian data tanpa menutup akun.',
    contactSection: {
      id: 'kontak-privasi',
      heading: '7. Hak Pengguna, Pembaruan Kebijakan & Kontak Privasi',
      paragraphs: [
        'Anda berhak mengakses ringkasan data akun, memperbarui informasi profil, mencabut kunci API/webhook, atau meminta penghapusan akun maupun data tertentu kapan saja. Jika terjadi perubahan material pada kebijakan ini, tanggal pembaruan di bagian atas halaman akan diperbarui.',
        `Untuk pertanyaan privasi, permintaan penghapusan data secara manual, atau pelaporan insiden keamanan, hubungi tim kami melalui email resmi ${SITE.supportEmail} atau buka halaman Pusat Bantuan.`
      ]
    }
  },

  help: {
    eyebrow: 'Pusat Bantuan & Hapus Data',
    heroTitle: 'Bantuan cepat, penghapusan data & panduan layanan',
    heroDesc:
      'Temukan solusi instan untuk kendala order OTP, garansi auto-refund 100%, deposit otomatis, hingga pengajuan penghapusan data atau akun resmi sesuai kebijakan Google Play.',
    contextBadge: 'Dukungan Terverifikasi',
    contextNote: 'Seluruh permintaan penghapusan data & akun untuk aplikasi VTechOTP (id.biz.vtech.otp) diproses resmi melalui halaman ini atau email security@vtechotp.web.id.',
    quickCards: [
      {
        icon: 'trash',
        href: '#hapus-data',
        title: 'Hapus Sebagian Data',
        desc: 'Ajukan pembersihan riwayat OTP, API key, webhook, atau sesi perangkat tanpa menutup akun.'
      },
      {
        icon: 'userX',
        href: '#hapus-akun',
        title: 'Hapus Akun Permanen',
        desc: 'Panduan hapus mandiri lewat aplikasi Android/Web atau pengajuan resmi bila sudah uninstall.'
      },
      {
        icon: 'refreshCcw',
        href: '#panduan-layanan',
        title: 'Auto-Refund & Order',
        desc: 'Aturan cooldown server V1–V4, ganti nomor V1, dan mekanisme pengembalian saldo 100%.'
      },
      {
        icon: 'creditCard',
        href: '#faq-bantuan',
        title: 'Deposit, API & Reseller',
        desc: 'Status deposit QRIS/USDT, verifikasi HMAC webhook, serta operasional toko reseller.'
      }
    ],
    toc: [
      { id: 'hapus-data', label: 'Hapus Data & Akun' },
      { id: 'hapus-akun', label: 'Langkah Hapus Mandiri' },
      { id: 'retensi-data', label: 'Retensi & Data Dihapus' },
      { id: 'panduan-layanan', label: 'Panduan Operasional' },
      { id: 'faq-bantuan', label: 'Pertanyaan Bantuan' },
      { id: 'saluran-resmi', label: 'Saluran Bantuan Resmi' }
    ],
    guidesHeading: 'Panduan operasional utama',
    guidesDesc: 'Jawaban praktis untuk skenario yang paling sering ditemui pengguna web, aplikasi Android, developer, dan reseller.',
    guides: [
      {
        icon: 'refreshCcw',
        tag: 'Garansi Saldo',
        title: 'SMS OTP belum masuk & auto-refund 100%',
        points: [
          'Setiap pesanan aktif selama 15–20 menit. Jika kode belum masuk, tunggu masa cooldown anti-spam singkat (V1: 5 mnt / rute terkait, V2 & V4: 2 mnt, V3 & Sewa Email: 3 mnt) lalu tekan Batal untuk refund otomatis 100%.',
          'Khusus Server V1, Anda dapat menekan Ganti Nomor hingga 2x dalam satu pesanan bila jalur pertama lambat.',
          'Jika waktu 15–20 menit berakhir tanpa SMS masuk, sistem ledger atomik mengembalikan seluruh saldo Koin secara otomatis tanpa perlu tiket manual.'
        ]
      },
      {
        icon: 'creditCard',
        tag: 'Pembayaran 24/7',
        title: 'Deposit QRIS, Bank VA, SeaBank & USDT',
        points: [
          'QRIS (mulai Rp 5.000, biaya flat Rp 100) dan Virtual Account umumnya terkredit otomatis dalam hitungan detik setelah pembayaran berhasil.',
          'Pastikan nominal transfer (termasuk kode unik bila diminta pada transfer bank/SeaBank) sesuai persis dengan invoice agar pencocokan mutasi otomatis berjalan instan.',
          'Deposit Kripto USDT via Heleket dan @CryptoBot dikreditkan otomatis segera setelah konfirmasi jaringan selesai.'
        ]
      },
      {
        icon: 'terminal',
        tag: 'Developer API v1',
        title: 'Integrasi Bearer token & keamanan Webhook',
        points: [
          'Selalu sertakan header Idempotency-Key (TTL 5 menit) pada request POST pembuatan order agar percobaan ulang jaringan tidak memotong saldo ganda.',
          'Validasi setiap notifikasi webhook memakai header X-Webhook-Signature (HMAC-SHA256 atas raw body menggunakan webhook secret akun Anda).'
        ]
      },
      {
        icon: 'store',
        tag: 'Reseller White-Label',
        title: 'Aktivasi toko, domain kustom & penarikan profit',
        points: [
          'Verifikasi nomor WhatsApp reseller dan pembelian/upgrade paket Starter Web atau Pro Business dilakukan melalui Reseller Hub di aplikasi/web utama VTechOTP.',
          'Profit bersih toko dapat dipindahkan ke saldo modal (stockBalance) dengan biaya Rp 0 atau ditarik ke E-Wallet (min. Rp 25.000, biaya admin datar Rp 1.500).'
        ]
      }
    ],
    faqHeading: 'Pertanyaan seputar bantuan & data',
    faqs: [
      {
        q: 'Apakah saya bisa menghapus riwayat data tertentu tanpa menghapus akun VTechOTP saya?',
        a: 'Bisa. Anda dapat mencabut kunci API, menghapus URL webhook, atau keluar dari sesi perangkat langsung di pengaturan akun, maupun mengajukan permintaan penghapusan data parsial lewat formulir di halaman ini (mode Hapus Sebagian Data) atau ke security@vtechotp.web.id. Permohonan diproses maksimal 7 hari kerja tanpa menutup akun Anda.'
      },
      {
        q: 'Saya sudah menghapus aplikasi Android VTechOTP dari HP, bagaimana cara menghapus akun saya?',
        a: 'Anda tidak perlu memasang ulang aplikasi. Anda bisa login melalui browser ke https://vtechotp.web.id lalu pilih Profil → Hapus Akun, atau kirimkan permohonan hapus akun menggunakan formulir resmi di halaman ini menuju security@vtechotp.web.id.'
      },
      {
        q: 'Apa yang terjadi pada sisa saldo Koin saat akun dihapus permanen?',
        a: 'Saldo Koin pengguna reguler (1 Koin = Rp 1) bersifat non-withdrawable dan hanya digunakan untuk transaksi layanan. Setelah akun dihapus permanen, akses akun ditutup dan sisa saldo Koin yang belum digunakan tidak dapat dikembalikan.'
      },
      {
        q: 'Deposit saya sudah terbayar tetapi saldo belum bertambah lebih dari 10 menit, harus bagaimana?',
        a: 'Siapkan ID transaksi/invoice, email akun VTechOTP, serta bukti pembayaran, lalu hubungi Admin WhatsApp resmi atau email security@vtechotp.web.id. Jangan pernah membagikan password akun atau kode OTP pribadi kepada siapa pun.'
      }
    ]
  },

  deleteAccount: {
    eyebrow: 'Portal Penghapusan Akun & Data',
    heroTitle: 'Hapus akun atau data VTechOTP secara transparan',
    heroDesc:
      'Halaman khusus ini memudahkan pengguna aplikasi Android VTechOTP (id.biz.vtech.otp) dan portal web untuk menghapus akun secara permanen maupun meminta penghapusan sebagian data sesuai kebijakan Data Safety Google Play.',
    contextBadge: 'Kepatuhan Data Safety',
    contextNote: 'Dikelola resmi oleh pengembang terdaftar DANIEL DWI ADVENTA PUTRA untuk aplikasi VTechOTP (id.biz.vtech.otp).',
    toc: [
      { id: 'hapus-mandiri', label: 'Hapus Mandiri (Instan)' },
      { id: 'formulir-resmi', label: 'Formulir Hapus Web' },
      { id: 'retensi-data', label: 'Data Dihapus vs. Retensi' },
      { id: 'catatan-penting', label: 'Konsekuensi Penting' }
    ],
    consequencesTitle: 'Hal penting sebelum menghapus akun permanen',
    consequences: [
      'Penghapusan akun bersifat permanen: akun tidak dapat diaktifkan kembali setelah diproses.',
      'Seluruh kunci API (vtk_...) dan integrasi webhook aktif akan langsung berhenti bekerja.',
      'Sisa saldo Koin reguler tidak dapat diuangkan. Bila Anda adalah Reseller dengan saldo profit memenuhi syarat penarikan (min. Rp 25.000), selesaikan penarikan profit terlebih dahulu sebelum menutup akun.',
      'Jika Anda hanya ingin membersihkan riwayat pesan OTP, webhook, atau sesi perangkat tanpa kehilangan akun, pilih mode "Hapus Sebagian Data" pada formulir di atas.'
    ]
  },

  security: {
    eyebrow: 'Keamanan & Kepercayaan',
    heroTitle: 'Arsitektur keamanan, enkripsi & perlindungan pengguna',
    heroDesc:
      'Bagaimana VTechOTP menjaga keamanan saldo atomik, kerahasiaan sesi OTP, isolasi database multi-tenant reseller, serta verifikasi domain resmi anti-phishing.',
    contextBadge: 'Postur Keamanan',
    contextNote: 'Seluruh endpoint produksi berjalan di atas HTTPS/TLS dengan perlindungan rate-limit, idempotency, dan isolasi database terpisah.',
    toc: [
      { id: 'pilar-keamanan', label: 'Pilar Teknis' },
      { id: 'data-safety', label: 'Ringkasan Data Safety' },
      { id: 'domain-resmi', label: 'Daftar Domain Resmi' },
      { id: 'pelaporan', label: 'Pelaporan Kerentanan' }
    ],
    pillarsTitle: 'Empat fondasi keamanan sistem VTechOTP',
    pillars: [
      {
        icon: 'lock',
        title: 'Enkripsi Transport & Tanda Tangan Webhook',
        desc: 'Seluruh lalu lintas Web, Android APK, dan REST API v1 terenkripsi via HTTPS/TLS. Setiap event webhook developer ditandatangani dengan HMAC-SHA256 agar server penerima dapat memverifikasi keaslian payload secara kriptografis.'
      },
      {
        icon: 'refreshCcw',
        title: 'Ledger Saldo Atomik & Idempotency-Key',
        desc: 'Operasi potong saldo dan auto-refund 100% dijalankan secara atomik untuk mencegah race condition atau double charge. Endpoint pembuatan order API mendukung Idempotency-Key (TTL 5 menit) saat terjadi retry jaringan.'
      },
      {
        icon: 'database',
        title: 'Isolasi Database Multi-Tenant Reseller',
        desc: 'Platform toko reseller white-label berjalan pada koneksi database terpisah (terisolasi dari koleksi pengguna & order utama VTechOTP), sehingga data pelanggan antar ekosistem tidak pernah tercampur.'
      },
      {
        icon: 'shieldCheck',
        title: 'Kebijakan Nol Toleransi Penyalahgunaan',
        desc: 'Sistem memantau pola spam, akses abnormal, dan pelanggaran ketentuan. Aktivitas penipuan, phishing, judi online, pinjol ilegal, atau peretasan dikenakan pemblokiran permanen tanpa kompromi.'
      }
    ],
    dataSafetyTitle: 'Ringkasan Google Play Data Safety',
    dataSafetyDesc: 'Transparansi praktik pengelolaan data untuk aplikasi Android resmi VTechOTP (id.biz.vtech.otp).',
    dataSafetyColumns: ['Aspek Keamanan Data', 'Status di VTechOTP', 'Keterangan'],
    dataSafetyRows: [
      ['Enkripsi saat transit', 'Aktif (HTTPS / TLS)', 'Seluruh komunikasi app, web, dan API terenkripsi penuh'],
      ['Penjualan data ke pihak ketiga', 'Tidak Pernah', 'Data pribadi & isi OTP tidak dijual ke pengiklan atau broker data'],
      ['Penghapusan akun mandiri', 'Tersedia', 'Melalui Profil → Hapus Akun di app/web atau lewat /hapus-akun'],
      ['Penghapusan sebagian data', 'Tersedia', 'Pengajuan resmi via /pusat-bantuan atau security@vtechotp.web.id'],
      ['Retensi pesan OTP', 'Minimal', 'Hanya digunakan untuk mengantarkan kode ke pemilik sesi aktif']
    ],
    domainsTitle: 'Verifikasi domain & kanal resmi VTechOTP',
    domainsDesc: 'Pastikan Anda hanya login, bertransaksi, atau mengunduh aplikasi melalui daftar domain dan paket resmi berikut.',
    domains: [
      { host: 'vtech.biz.id', role: 'Portal Informasi Global, Dokumentasi Legal & Pusat Bantuan', status: 'Resmi' },
      { host: 'vtechotp.web.id', role: 'Dashboard Web Utama, Developer REST API v1 & Dokumentasi /docs', status: 'Resmi' },
      { host: 'app.otp.vtech.biz.id', role: 'Backend Khusus Aplikasi Android Resmi (id.biz.vtech.otp)', status: 'Resmi' },
      { host: 'real.my.id', role: 'Mesin Toko Reseller White-Label Multi-Tenant (/dbadmin)', status: 'Resmi' }
    ],
    disclosureTitle: 'Pelaporan kerentanan keamanan (Responsible Disclosure)',
    disclosureBody:
      `Menemukan celah keamanan, penyalahgunaan domain palsu, atau dugaan pelanggaran data? Kirim laporan teknis lengkap (langkah reproduksi dan dampak) ke ${SITE.supportEmail}. Kami menghargai pelaporan yang bertanggung jawab dan merespons laporan valid secara prioritas.`
  },

  about: {
    eyebrow: 'Tentang VTechOTP',
    heroTitle: 'Infrastruktur verifikasi virtual yang jujur, cepat & terukur',
    heroDesc:
      'VTechOTP dibangun untuk menggantikan situs inbox SMS publik yang rentan dengan ekosistem nomor virtual privat lintas 4 server, auto-refund atomik 100%, API siap produksi, dan mesin reseller white-label.',
    contextBadge: 'Identitas Penerbit Resmi',
    contextNote: 'Independen, terverifikasi di Google Play Store, dan melayani pengguna Indonesia hingga pasar global dalam 6 bahasa.',
    toc: [
      { id: 'misi', label: 'Prinsip Rekayasa' },
      { id: 'ekosistem', label: 'Arsitektur Ekosistem' },
      { id: 'disambiguasi', label: 'Kejelasan Merek' },
      { id: 'identitas-resmi', label: 'Identitas Penerbit' }
    ],
    principlesTitle: 'Tiga prinsip utama di balik setiap baris kode kami',
    principles: [
      {
        icon: 'zap',
        title: 'Kualitas jalur di atas sekadar stok murah',
        desc: 'Keempat server OTP kami (V1–V4) dipantau oleh Smart Line Health agar jalur yang sedang macet otomatis difilter sebelum membuang waktu pengguna.'
      },
      {
        icon: 'refreshCcw',
        title: 'Transparansi biaya tanpa langganan tersembunyi',
        desc: 'Tidak ada biaya berlangganan bulanan untuk pengguna reguler. Anda hanya membayar saat kode verifikasi benar-benar tiba — jika tidak masuk, saldo kembali 100% otomatis.'
      },
      {
        icon: 'globe',
        title: 'Satu platform untuk pengguna lokal & global',
        desc: 'Mendukung QRIS mulai Rp 5.000 dengan biaya datar Rp 100 untuk pengguna Indonesia sekaligus pembayaran Kripto USDT 24/7 untuk developer dan pembeli lintas negara.'
      }
    ],
    ecosystemTitle: 'Empat pilar ekosistem resmi VTechOTP',
    ecosystemDesc: 'Setiap komponen dipisahkan dengan domain, peran, dan isolasi keamanan yang jelas.',
    ecosystemItems: [
      { label: 'Aplikasi Android (Play Store)', url: SITE.playStoreUrl, host: SITE.playStorePackage, desc: 'Aplikasi mobile resmi dengan notifikasi push instan, Google Sign-In, dan pengelolaan sesi OTP lengkap.' },
      { label: 'Portal Web & Developer API', url: SITE.webAppUrl, host: 'vtechotp.web.id', desc: 'Dashboard web desktop/mobile, dokumentasi REST API v1, serta pusat manajemen akun & Reseller Hub.' },
      { label: 'Mesin Toko Reseller White-Label', url: SITE.resellerEngineUrl, host: 'real.my.id', desc: 'Infrastruktur toko berdomain kustom dengan database terisolasi, /dbadmin Visual Store Builder, dan bot Telegram toko.' },
      { label: 'Portal Global & Pusat Kepatuhan', url: SITE.defaultUrl, host: 'vtech.biz.id', desc: 'Dokumentasi publik 6 bahasa, Pusat Bantuan, Kebijakan Privasi, Pusat Keamanan, dan portal hapus data resmi.' }
    ],
    disambiguationTitle: 'Klarifikasi & Disambiguasi Merek',
    disambiguationBody:
      'VTechOTP (ID paket Google Play: id.biz.vtech.otp, pengembang terdaftar: DANIEL DWI ADVENTA PUTRA) adalah platform perangkat lunak verifikasi OTP cloud independen. VTechOTP tidak memiliki afiliasi, kemitraan resmi, atau dukungan dari VTech Holdings Ltd. (produsen telepon rumah dan mainan elektronik), maupun WhatsApp, Telegram, Google, atau Meta.'
  },

  contact: {
    eyebrow: 'Kontak & Saluran Resmi',
    heroTitle: 'Hubungi tim VTechOTP melalui jalur terverifikasi',
    heroDesc:
      'Pilih saluran yang paling sesuai dengan kebutuhan Anda — mulai dari bantuan operasional harian, urusan privasi & penghapusan data, hingga kemitraan reseller domain kustom.',
    contextBadge: 'Anti-Penipuan',
    contextNote: 'Admin VTechOTP tidak pernah meminta kata sandi akun, PIN, atau kode OTP pribadi Anda di saluran mana pun.',
    cards: [
      {
        icon: 'shieldCheck',
        tag: 'Privasi & Keamanan',
        title: 'Meja Privasi, Keamanan & Hapus Data',
        handle: SITE.supportEmail,
        desc: 'Untuk permintaan penghapusan akun/data resmi, pertanyaan Kebijakan Privasi, dan pelaporan kerentanan keamanan.',
        cta: 'Kirim Email Resmi',
        href: `mailto:${SITE.supportEmail}`,
        external: false
      },
      {
        icon: 'whatsapp',
        tag: 'Bantuan Langsung',
        title: 'Admin WhatsApp Resmi',
        handle: SITE.whatsappNumberDisplay,
        desc: 'Bantuan kendala deposit, verifikasi WA wajib untuk Reseller/Webhook, serta setup domain kustom toko.',
        cta: 'Chat WhatsApp Admin',
        href: SITE.whatsappSupportUrl,
        external: true
      },
      {
        icon: 'telegram',
        tag: 'Otomatis 24/7',
        title: 'Bot Telegram Resmi',
        handle: SITE.telegramBotHandle,
        desc: 'Order nomor virtual V1–V4, sewa email OTP, cek saldo, dan top-up QRIS/USDT langsung dari Telegram.',
        cta: 'Buka Bot Telegram',
        href: SITE.telegramBotUrl,
        external: true
      },
      {
        icon: 'radio',
        tag: 'Status & Pengumuman',
        title: 'Channel Resmi VTechOTP',
        handle: SITE.telegramChannelHandle,
        desc: 'Pantau update performa server, pengumuman pemeliharaan terjadwal, serta jadwal voucher promo resmi.',
        cta: 'Gabung Channel',
        href: SITE.telegramChannelUrl,
        external: true
      }
    ],
    slaTitle: 'Standar waktu respons & tips agar kendala cepat selesai',
    slaPoints: [
      'Kendala order OTP tidak masuk: gunakan tombol Batal setelah cooldown server (2–5 menit) untuk auto-refund instan tanpa menunggu balasan admin.',
      'Kendala deposit atau mutasi: sertakan email akun terdaftar, ID invoice, metode pembayaran, dan tangkapan layar bukti transfer.',
      'Permohonan penghapusan akun atau data via email/formulir web diproses maksimal 7 hari kerja sejak verifikasi kepemilikan.'
    ]
  },

  terms: {
    eyebrow: 'Ketentuan Layanan & Refund',
    heroTitle: 'Syarat Layanan & Kebijakan Auto-Refund 100%',
    heroDesc:
      'Aturan operasional yang lugas mengenai sifat nomor virtual cloud sementara, jaminan pengembalian saldo atomik, kebijakan saldo Koin, serta larangan tegas penyalahgunaan.',
    contextBadge: 'Ringkasan Ketentuan',
    contextNote: 'Dengan mendaftar atau bertransaksi di VTechOTP, Anda menyetujui seluruh ketentuan operasional dan kepatuhan berikut.',
    toc: [
      { id: 'sifat-layanan', label: 'Nomor Virtual Sementara' },
      { id: 'auto-refund', label: 'Garansi Auto-Refund 100%' },
      { id: 'saldo-profit', label: 'Saldo Koin & Reseller' },
      { id: 'larangan', label: 'Larangan Penyalahgunaan' },
      { id: 'merek-tanggung-jawab', label: 'Independensi & Batasan' }
    ],
    sections: [
      {
        id: 'sifat-layanan',
        heading: '1. Sifat Nomor Virtual Cloud Sementara',
        paragraphs: [
          'VTechOTP menyediakan sewa nomor telepon virtual cloud sementara dan alamat email OTP sekali pakai untuk keperluan verifikasi akun yang sah, pengujian otomatisasi QA developer, serta perlindungan privasi nomor pribadi.',
          'Nomor yang disewa bukan kartu SIM fisik permanen dan hanya aktif selama durasi sesi (15–20 menit). Kami tidak menjamin nomor yang sama dapat diakses kembali setelah sesi berakhir.'
        ]
      },
      {
        id: 'auto-refund',
        heading: '2. Garansi Auto-Refund Atomik 100%',
        paragraphs: [
          'Pengguna hanya dikenakan biaya ketika kode verifikasi SMS atau email benar-benar masuk ke sistem. Jika tidak ada SMS yang masuk hingga batas waktu sesi habis, atau pesanan dibatalkan setelah melewati cooldown anti-spam server (2–5 menit sesuai server V1–V4 / Sewa Email), 100% biaya pesanan dikembalikan secara atomik ke saldo akun Anda.',
          'Pesanan yang telah menerima kode OTP dianggap selesai dan final, sehingga tidak dapat dibatalkan maupun dikembalikan saldonya.'
        ]
      },
      {
        id: 'saldo-profit',
        heading: '3. Kebijakan Saldo Koin & Ekosistem Reseller',
        paragraphs: [
          'Saldo Koin pengguna reguler (1 Koin = Rp 1) hanya diperuntukkan bagi transaksi layanan di dalam platform VTechOTP, tidak memiliki masa kedaluwarsa selama akun aktif, dan tidak dapat dicairkan kembali ke uang tunai/rekening.',
          'Khusus peserta Program Reseller White-Label yang terverifikasi, margin keuntungan bersih dari penjualan toko dapat dikonversi ke saldo modal (stockBalance) tanpa biaya atau ditarik ke E-Wallet Indonesia sesuai batas minimum (Rp 25.000) dan biaya admin datar (Rp 1.500).'
        ]
      },
      {
        id: 'larangan',
        heading: '4. Kebijakan Nol Toleransi Penyalahgunaan',
        paragraphs: [
          'VTechOTP melarang keras penggunaan nomor virtual, sewa email, API, maupun toko reseller untuk penipuan, phishing, peretasan, pengambilalihan akun (account takeover), pencurian identitas, judi online, pinjaman online ilegal, spam massal, pencucian uang, atau aktivitas melanggar hukum lainnya.',
          'Akun yang terbukti melanggar akan dikenakan penghentian akses permanen secara sepihak tanpa pengembalian saldo, dan catatan audit teknis dapat diserahkan kepada aparat penegak hukum berdasarkan permintaan resmi yang sah.'
        ],
        callout: {
          tone: 'warn',
          title: 'Tanggung Jawab Pengguna',
          body: 'Setiap pengguna bertanggung jawab penuh atas kepatuhan terhadap peraturan perundang-undangan setempat dan ketentuan layanan platform tujuan yang diverifikasi.'
        }
      },
      {
        id: 'merek-tanggung-jawab',
        heading: '5. Independensi Merek, Penghapusan Akun & Batasan Tanggung Jawab',
        paragraphs: [
          `VTechOTP (${SITE.playStorePackage}) adalah platform independen dan tidak berafiliasi dengan VTech Holdings Ltd., WhatsApp, Telegram, Google, Meta, atau merek pihak ketiga mana pun yang tampil pada katalog layanan.`,
          'Pengguna dapat menghentikan penggunaan dan menghapus akun kapan saja melalui fitur Profil → Hapus Akun atau melalui portal penghapusan resmi di vtech.biz.id/hapus-akun.'
        ]
      }
    ]
  }
};

const EN_CONTENT = {
  common: {
    appLabel: 'Official App',
    packageLabel: 'Google Play Package ID',
    developerLabel: 'Registered Developer',
    updatedLabel: 'Last Updated',
    emailLabel: 'Privacy & Security Email',
    slaLabel: 'Processing Window',
    tocHeading: 'On This Page',
    openWebApp: 'Open Web Dashboard',
    openPlayStore: 'Google Play App',
    openDeletionPortal: 'Account & Data Deletion',
    openHelpCenter: 'Open Help Center',
    openPrivacy: 'Read Privacy Policy',
    openSecurity: 'Security & Trust'
  },

  deletionShared: {
    composerEyebrow: 'Official Request Builder',
    composerTitle: 'Prepare an account or data deletion request',
    composerDesc:
      'Uninstalled the Android app or want specific records erased without closing your account? Fill in the brief details below to generate a structured request ready to send to the VTechOTP privacy desk.',
    modeDataLabel: 'Delete Specific Data (Keep Account Active)',
    modeAccountLabel: 'Delete Account & All Associated Data',
    modeDataHint:
      'Aligned with Google Play Data Deletion rules: request removal of specific items (OTP message history, API tokens, webhook settings, or device sessions) while keeping your account and Coin balance active.',
    modeAccountHint:
      'Aligned with Google Play Account Deletion rules: your account is permanently deactivated, your active email is unlinked, all sessions and API tokens are revoked, and any unused Coin balance is forfeited.',
    scopeLegend: 'Select data categories to erase (partial data deletion mode)',
    scopes: [
      { id: 'otp_logs', label: 'Temporary SMS OTP & disposable email message history', checked: true },
      { id: 'api_webhook', label: 'Personal API keys (vtk_...) and Webhook URL/secret config', checked: true },
      { id: 'device_sessions', label: 'Push notification tokens (FCM) and active device sessions', checked: false },
      { id: 'profile_meta', label: 'Optional profile metadata & linked Telegram/WhatsApp handle', checked: false }
    ],
    emailFieldLabel: 'Registered VTechOTP Email or Username',
    emailPlaceholder: 'you@example.com',
    noteFieldLabel: 'Additional Note (Optional)',
    notePlaceholder: 'Example: App already uninstalled on Android; please process the selected deletion request.',
    previewLabel: 'Formatted Official Request Preview',
    sendEmailBtn: 'Send via Official Email',
    sendWaBtn: 'Send via WhatsApp Admin',
    copyBtn: 'Copy Request',
    copiedBtn: 'Copied',
    subjectData: 'VTechOTP Partial Data Deletion Request (id.biz.vtech.otp)',
    subjectAccount: 'VTechOTP Permanent Account Deletion Request (id.biz.vtech.otp)',
    templateHeaderData: 'OFFICIAL PARTIAL DATA DELETION REQUEST — VTECHOTP',
    templateHeaderAccount: 'OFFICIAL PERMANENT ACCOUNT DELETION REQUEST — VTECHOTP',
    defaultAccountPlaceholder: '[enter your registered email or username]',
    slaNote: 'Every request is verified for account ownership and fulfilled within 7 business days.',

    inAppTitle: 'Fastest method: self-service deletion inside the app or web',
    inAppDesc: 'If you can still sign in, account deletion completes immediately without waiting for manual review.',
    inAppSteps: [
      {
        title: 'Open the VTechOTP Android app or Web Dashboard',
        desc: 'Launch VTechOTP (id.biz.vtech.otp) on Android, or sign in via any browser at vtechotp.web.id.'
      },
      {
        title: 'Navigate to Profile',
        desc: 'Tap the Profile tab in the bottom navigation bar on Android or open Profile in the web dashboard.'
      },
      {
        title: 'Select Delete Account',
        desc: 'Scroll to account management and choose Delete Account (Hapus Akun). Review the permanence summary carefully.'
      },
      {
        title: 'Confirm ownership for instant execution',
        desc: 'Enter your account password (for email/password accounts) and confirm. The account is deactivated immediately and all active sessions end.'
      }
    ],

    retentionTitle: 'What is permanently deleted vs. temporarily retained',
    retentionDesc:
      'We draw a clear boundary between personal account data erased upon request and minimal de-identified ledger records kept for legal and anti-fraud auditability.',
    retentionColumns: ['Data Category', 'Action Upon Deletion Request', 'Retention Window'],
    retentionRows: [
      ['Account profile, active email & auth credentials', 'Permanently deleted / anonymized from active identity', 'Instant (self-service) or up to 7 business days'],
      ['Personal API keys (vtk_...), Webhook URL & secret', 'Revoked and permanently erased', 'Instant to max 7 business days'],
      ['Push notification tokens (FCM) & active sessions', 'Permanently deleted; device access terminated', 'Instant to max 7 business days'],
      ['Inbound SMS OTP & disposable email message payloads', 'Auto-purged on minimal operational cycle or upon request', 'Minimal operational window'],
      ['Financial ledger & anti-abuse audit records', 'De-identified from active user profile; retained strictly for accounting and fraud compliance', 'Up to 180 days – 5 years as legally required']
    ]
  },

  privacy: {
    eyebrow: 'Privacy & Google Play Compliance',
    heroTitle: 'VTechOTP Privacy Policy & Account Deletion',
    heroDesc:
      'Clear, verifiable standards explaining what minimum data VTechOTP processes, how we encrypt and isolate it, and how you can delete your account or specific data at any time.',
    contextBadge: 'Active Compliance Policy',
    contextNote: 'Applies to VTechOTP Android App (id.biz.vtech.otp), Web Portal vtechotp.web.id, Telegram Bot, and Developer REST API v1.',
    toc: [
      { id: 'identity', label: 'Developer & Scope' },
      { id: 'collected', label: 'Data We Collect' },
      { id: 'usage', label: 'Purpose & No Data Sale' },
      { id: 'security', label: 'Encryption & Isolation' },
      { id: 'account-deletion', label: 'Account & Data Deletion' },
      { id: 'retention', label: 'Retention Schedule' },
      { id: 'contact-privacy', label: 'Rights & Privacy Contact' }
    ],
    sections: [
      {
        id: 'identity',
        heading: '1. Publisher Identity & Scope',
        paragraphs: [
          `This Privacy Policy explains how VTechOTP—published on Google Play under package ID ${SITE.playStorePackage} by registered developer ${SITE.developerName}—collects, protects, minimizes, and deletes personal data.`,
          'It governs all official VTechOTP touchpoints: the Android mobile app, Web Dashboard (vtechotp.web.id), official global portal (vtech.biz.id), official Telegram Bot (@vtechotp_bot), and Developer REST API v1.'
        ],
        callout: {
          tone: 'info',
          title: 'Independent Platform Notice',
          body: 'VTechOTP is an independent cloud verification platform and is not affiliated with VTech Holdings Ltd., WhatsApp, Telegram, Google, or Meta.'
        }
      },
      {
        id: 'collected',
        heading: '2. Minimum Operational Data We Collect',
        paragraphs: [
          'VTechOTP adheres to strict data minimization: we collect only what is operationally necessary to deliver verification codes, safeguard balances, and prevent abuse.'
        ],
        bullets: [
          'Account Identity: registered email address, username, hashed authentication credentials, or Google Sign-In identifiers when you choose Google login.',
          'Transaction & Coin Ledger: deposit history, Coin balance changes, order states (completed, canceled, or auto-refunded), and reseller accounting records if you operate a reseller storefront.',
          'Temporary Verification Payloads: inbound SMS OTP text and disposable email messages displayed solely to the active session owner.',
          'Technical & Security Telemetry: IP address, device/app session metadata, Firebase Cloud Messaging (FCM) push tokens for instant OTP alerts, and anti-abuse logs.',
          'Optional Verification Metadata: verified WhatsApp contact strictly for users enabling Developer Webhooks or the White-Label Reseller program.'
        ]
      },
      {
        id: 'usage',
        heading: '3. How Data Is Used & Zero Data Sale Commitment',
        paragraphs: [
          'Collected data is used strictly to fulfill virtual number and disposable email orders, deliver push/webhook alerts, process automated 24/7 deposits, execute 100% atomic refunds, and block fraudulent activity.',
          'VTechOTP never sells, rents, or brokers user personal data or verification message payloads to third-party advertisers or data brokers.'
        ],
        bullets: [
          'Third-party processing is limited to essential infrastructure: Google Sign-In authentication, Firebase Cloud Messaging (FCM) push notifications, and regulated payment gateways validating deposits.',
          'VTechOTP is intended for users aged 18 and above. We do not knowingly collect personal information from minors.'
        ]
      },
      {
        id: 'security',
        heading: '4. Transport Encryption, Webhook Signing & Multi-Tenant Isolation',
        paragraphs: [
          'All communication across the Android app, Web Dashboard, and REST API v1 is encrypted in transit via HTTPS/TLS. Passwords are stored using one-way cryptographic hashing, and developer webhook events are signed with HMAC-SHA256.',
          'White-label reseller storefronts (real.my.id) operate on a physically separated multi-tenant database isolated from VTechOTP primary user and order collections.'
        ]
      }
    ],
    deletionHeading: '5. Account & Data Deletion (Google Play Requirement)',
    deletionIntro:
      'Every user who creates an account inside the VTechOTP Android app or web portal can permanently delete their account and associated personal data—or request deletion of specific data categories without closing their account.',
    contactSection: {
      id: 'contact-privacy',
      heading: '7. Your Privacy Rights, Policy Updates & Contact',
      paragraphs: [
        'You may review your profile data, revoke API tokens or webhooks, delete your account directly, or request manual erasure at any time. Material updates to this policy will be reflected in the Last Updated date at the top of this page.',
        `For privacy inquiries, manual deletion requests, or security reports, contact ${SITE.supportEmail} or visit our Help Center.`
      ]
    }
  },

  help: {
    eyebrow: 'Help Center & Data Deletion',
    heroTitle: 'Practical support, data deletion & platform guides',
    heroDesc:
      'Resolve SMS OTP delivery or auto-refund questions in seconds, check deposit guidelines, or submit an official Google Play compliant Account or Data Deletion request.',
    contextBadge: 'Verified Support Desk',
    contextNote: 'Official Data Deletion & Account Deletion hub for VTechOTP Android (id.biz.vtech.otp) and Web Portal users.',
    quickCards: [
      {
        icon: 'trash',
        href: '#hapus-data',
        title: 'Delete Specific Data',
        desc: 'Request removal of OTP history, API keys, webhooks, or device tokens while keeping your account.'
      },
      {
        icon: 'userX',
        href: '#hapus-akun',
        title: 'Delete Account Permanently',
        desc: 'Instant in-app/web deletion steps or off-app request builder if you already uninstalled.'
      },
      {
        icon: 'refreshCcw',
        href: '#panduan-layanan',
        title: 'Auto-Refund & Cooldowns',
        desc: 'How V1–V4 anti-spam cooldowns, V1 replacements, and 100% atomic refunds work.'
      },
      {
        icon: 'creditCard',
        href: '#faq-bantuan',
        title: 'Deposits, API & Resellers',
        desc: 'USDT Crypto & QRIS crediting, HMAC webhook verification, and reseller storefront operations.'
      }
    ],
    toc: [
      { id: 'hapus-data', label: 'Data & Account Deletion' },
      { id: 'hapus-akun', label: 'Self-Service Steps' },
      { id: 'retensi-data', label: 'Deleted vs. Retained' },
      { id: 'panduan-layanan', label: 'Operational Guides' },
      { id: 'faq-bantuan', label: 'Support FAQ' },
      { id: 'saluran-resmi', label: 'Verified Channels' }
    ],
    guidesHeading: 'Core operational guides',
    guidesDesc: 'Concise troubleshooting references for Web, Android, REST API v1, and Reseller workflows.',
    guides: [
      {
        icon: 'refreshCcw',
        tag: 'Balance Protection',
        title: 'Undelivered SMS & 100% atomic auto-refunds',
        points: [
          'Every virtual number stays active for 15–20 minutes. If no SMS arrives, wait past the short anti-spam cooldown (V1: 5m / route cooldown, V2 & V4: 2m, V3 & Email Rent: 3m) and tap Cancel for an instant 100% refund.',
          'On OTP Server V1, you may trigger free Number Replacement up to 2x per order if a line is slow.',
          'When an active window expires with zero SMS received, our atomic ledger refunds 100% of the order amount automatically—no ticket required.'
        ]
      },
      {
        icon: 'creditCard',
        tag: '24/7 Automated Top-Up',
        title: 'USDT Crypto, QRIS, SeaBank & Virtual Accounts',
        points: [
          'USDT deposits via Heleket and Telegram @CryptoBot credit automatically upon blockchain or bot confirmation.',
          'Indonesian QRIS (from Rp 5,000, flat Rp 100 fee) and Bank Virtual Accounts typically credit within seconds once paid.',
          'For bank/SeaBank transfers requiring an exact amount, match the invoice figure exactly so automated settlement succeeds immediately.'
        ]
      },
      {
        icon: 'terminal',
        tag: 'Developer API v1',
        title: 'Bearer auth, Idempotency-Key & HMAC webhooks',
        points: [
          'Attach an Idempotency-Key header (5-minute TTL) on POST creation requests to guarantee retry safety without duplicate deductions.',
          'Verify incoming webhooks against X-Webhook-Signature using HMAC-SHA256 over the raw request body with constant-time comparison.'
        ]
      },
      {
        icon: 'store',
        tag: 'White-Label Reseller',
        title: 'Store activation, custom domains & profit payouts',
        points: [
          'Reseller WhatsApp verification, Starter Web / Pro Business plan activation, and restock deposits are managed inside the main VTechOTP Reseller Hub.',
          'Convert net store profits to stockBalance at Rp 0 fee, or withdraw to Indonesian E-Wallets (min Rp 25,000, flat Rp 1,500 admin fee).'
        ]
      }
    ],
    faqHeading: 'Help & data deletion FAQ',
    faqs: [
      {
        q: 'Can I request deletion of specific data without deleting my VTechOTP account?',
        a: 'Yes. You can revoke API tokens, clear webhook URLs, or log out devices inside settings, or submit a Partial Data Deletion request using the builder above or via security@vtechotp.web.id. Valid requests are fulfilled within 7 business days while keeping your account open.'
      },
      {
        q: 'I already uninstalled the Android app—how do I delete my account?',
        a: 'You do not need to reinstall the app. Sign in via browser at https://vtechotp.web.id and go to Profile -> Delete Account, or submit an official Account Deletion request via the builder on this page to security@vtechotp.web.id.'
      },
      {
        q: 'What happens to my remaining Coin balance when my account is deleted?',
        a: 'Regular user Coin balance (1 Coin = 1 IDR) is non-withdrawable and designated solely for platform transactions. Permanently deleting your account closes access and forfeits any unused Coin balance.'
      },
      {
        q: 'My deposit was paid over 10 minutes ago and has not credited yet—what should I send?',
        a: 'Prepare your registered VTechOTP email, invoice/transaction ID, payment rail, and transfer receipt, then reach out via Official WhatsApp Admin or security@vtechotp.web.id. Never share your account password or personal OTP codes.'
      }
    ]
  },

  deleteAccount: {
    eyebrow: 'Account & Data Deletion Portal',
    heroTitle: 'Delete your VTechOTP account or specific data cleanly',
    heroDesc:
      'Dedicated portal for VTechOTP Android (id.biz.vtech.otp) and Web Portal users to execute self-service permanent account deletion or request partial data erasure in full alignment with Google Play Data Safety rules.',
    contextBadge: 'Data Safety Compliant',
    contextNote: 'Maintained officially by registered developer DANIEL DWI ADVENTA PUTRA for VTechOTP (id.biz.vtech.otp).',
    toc: [
      { id: 'hapus-mandiri', label: 'Instant Self-Service' },
      { id: 'formulir-resmi', label: 'Off-App Request Builder' },
      { id: 'retensi-data', label: 'Deleted vs. Retained' },
      { id: 'catatan-penting', label: 'Before You Proceed' }
    ],
    consequencesTitle: 'Important facts before permanent account deletion',
    consequences: [
      'Account deletion is permanent and cannot be reversed once confirmed.',
      'All personal API tokens (vtk_...) and active webhook endpoints will stop authenticating immediately.',
      'Unused regular Coin balance is non-withdrawable and forfeited upon closure. If you are an active Reseller with withdrawable profit (min Rp 25,000), complete your payout prior to deletion.',
      'If you only want to remove OTP message history, webhook settings, or device tokens without losing your account, choose "Delete Specific Data" in the request builder above.'
    ]
  },

  security: {
    eyebrow: 'Security & Trust Center',
    heroTitle: 'Security architecture, encryption & verified domains',
    heroDesc:
      'How VTechOTP protects atomic user balances, isolates multi-tenant reseller databases, signs real-time developer webhooks, and defends users against phishing.',
    contextBadge: 'Security Posture',
    contextNote: 'All production endpoints run over HTTPS/TLS with rate limiting, idempotency protection, and isolated reseller storage.',
    toc: [
      { id: 'pilar-keamanan', label: 'Technical Pillars' },
      { id: 'data-safety', label: 'Data Safety Matrix' },
      { id: 'domain-resmi', label: 'Verified Domains' },
      { id: 'pelaporan', label: 'Security Disclosure' }
    ],
    pillarsTitle: 'Four technical foundations protecting every session',
    pillars: [
      {
        icon: 'lock',
        title: 'TLS Transport & HMAC-SHA256 Webhooks',
        desc: 'All traffic across Web, Android APK, and REST API v1 is encrypted over HTTPS/TLS. Every outbound webhook event carries an HMAC-SHA256 signature for cryptographic payload verification.'
      },
      {
        icon: 'refreshCcw',
        title: 'Atomic Balance Ledger & Idempotency-Key',
        desc: 'Order deductions and 100% automatic refunds execute atomically to eliminate race conditions and double charges. API creation endpoints support Idempotency-Key (5m TTL) for safe retries.'
      },
      {
        icon: 'database',
        title: 'Isolated Multi-Tenant Reseller Database',
        desc: 'White-label reseller storefronts run on a dedicated database separated from VTechOTP primary user and order collections, keeping customer records strictly isolated.'
      },
      {
        icon: 'shieldCheck',
        title: 'Zero-Tolerance Anti-Abuse Enforcement',
        desc: 'Automated anomaly detection and strict policy enforcement protect line reputation. Fraud, phishing, illegal lending, online gambling, or hacking result in immediate permanent termination.'
      }
    ],
    dataSafetyTitle: 'Google Play Data Safety Summary',
    dataSafetyDesc: 'Verified data handling disclosures for the official VTechOTP Android application (id.biz.vtech.otp).',
    dataSafetyColumns: ['Data Safety Control', 'VTechOTP Status', 'Operational Detail'],
    dataSafetyRows: [
      ['Data encrypted in transit', 'Enabled (HTTPS / TLS)', 'All app, web, and REST API traffic is encrypted end-to-end in transit'],
      ['Personal data sold to third parties', 'Never', 'Account profiles and OTP payloads are never sold or brokered'],
      ['Self-service account deletion', 'Available', 'Via Profile -> Delete Account in app/web or at /delete-account'],
      ['Partial data deletion request', 'Available', 'Via /help request builder or security@vtechotp.web.id'],
      ['OTP message retention', 'Minimal', 'Processed strictly for active session delivery and operational integrity']
    ],
    domainsTitle: 'Official verified VTechOTP domains',
    domainsDesc: 'Only sign in, top up, or install official software through these verified VTechOTP properties.',
    domains: [
      { host: 'vtech.biz.id', role: 'Global Landing Portal, Legal Policies & Help Center', status: 'Official' },
      { host: 'vtechotp.web.id', role: 'Primary Web Dashboard, Developer REST API v1 & /docs', status: 'Official' },
      { host: 'app.otp.vtech.biz.id', role: 'Dedicated Mobile Backend for Android App (id.biz.vtech.otp)', status: 'Official' },
      { host: 'real.my.id', role: 'Multi-Tenant White-Label Reseller Storefront Engine (/dbadmin)', status: 'Official' }
    ],
    disclosureTitle: 'Responsible vulnerability disclosure',
    disclosureBody:
      `Discovered a security issue, domain impersonation, or potential data exposure? Send a clear technical report with reproduction steps to ${SITE.supportEmail}. Valid security disclosures are triaged with top priority.`
  },

  about: {
    eyebrow: 'About VTechOTP',
    heroTitle: 'Reliable cloud OTP infrastructure built with restraint',
    heroDesc:
      'VTechOTP replaces unreliable public SMS inbox sites with private multi-server virtual numbers, 100% atomic auto-refunds, a clean Developer REST API v1, and white-label reseller storefronts.',
    contextBadge: 'Verified Publisher',
    contextNote: 'Independent cloud verification platform published on Google Play and accessible globally across 6 languages.',
    toc: [
      { id: 'misi', label: 'Engineering Principles' },
      { id: 'ekosistem', label: 'Platform Ecosystem' },
      { id: 'disambiguasi', label: 'Brand Disambiguation' },
      { id: 'identitas-resmi', label: 'Publisher Identity' }
    ],
    principlesTitle: 'Three engineering principles behind the platform',
    principles: [
      {
        icon: 'zap',
        title: 'Route quality over raw recycled inventory',
        desc: 'All four OTP servers (V1–V4) are monitored continuously by Smart Line Health so degraded routes are filtered out before they waste user sessions.'
      },
      {
        icon: 'refreshCcw',
        title: 'Honest pay-per-OTP billing',
        desc: 'Zero monthly subscriptions for standard users. You pay only when a verification code actually arrives—if no SMS lands, 100% of your balance returns automatically.'
      },
      {
        icon: 'globe',
        title: 'Borderless access for global & local users',
        desc: 'Combines 24/7 borderless USDT cryptocurrency top-ups for international developers with instant Indonesian QRIS and bank rails.'
      }
    ],
    ecosystemTitle: 'Four official pillars of the VTechOTP ecosystem',
    ecosystemDesc: 'Each property runs with a clear domain boundary, operational role, and security perimeter.',
    ecosystemItems: [
      { label: 'Android App (Google Play)', url: SITE.playStoreUrl, host: SITE.playStorePackage, desc: 'Official native Android application featuring push OTP alerts, Google Sign-In, and full order management.' },
      { label: 'Web Dashboard & Developer API', url: SITE.webAppUrl, host: 'vtechotp.web.id', desc: 'Cross-device web portal, interactive REST API v1 documentation, and central Reseller Hub.' },
      { label: 'White-Label Reseller Engine', url: SITE.resellerEngineUrl, host: 'real.my.id', desc: 'Custom-domain multi-tenant storefront engine with isolated customer DB, /dbadmin Visual Store Builder, and store bots.' },
      { label: 'Global Portal & Compliance Hub', url: SITE.defaultUrl, host: 'vtech.biz.id', desc: '6-language documentation, Help Center, Privacy Policy, Security Center, and official data deletion portal.' }
    ],
    disambiguationTitle: 'Brand Clarity & Entity Disambiguation',
    disambiguationBody:
      'VTechOTP (Google Play package: id.biz.vtech.otp, registered developer: DANIEL DWI ADVENTA PUTRA) is an independent cloud OTP verification platform. It is not affiliated with, endorsed by, or sponsored by VTech Holdings Ltd. (cordless phones and electronic learning toys), WhatsApp, Telegram, Google, or Meta.'
  },

  contact: {
    eyebrow: 'Official Contact Desk',
    heroTitle: 'Reach VTechOTP strictly through verified channels',
    heroDesc:
      'Route your inquiry directly to the right team—privacy & data deletion, deposit assistance, reseller onboarding, or developer integrations.',
    contextBadge: 'Anti-Impersonation Notice',
    contextNote: 'VTechOTP staff will never ask for your account password, PIN, or personal verification OTP on any channel.',
    cards: [
      {
        icon: 'shieldCheck',
        tag: 'Privacy & Security',
        title: 'Privacy, Security & Deletion Desk',
        handle: SITE.supportEmail,
        desc: 'Official channel for Account/Data Deletion requests, Privacy Policy questions, and vulnerability disclosures.',
        cta: 'Email Security Desk',
        href: `mailto:${SITE.supportEmail}`,
        external: false
      },
      {
        icon: 'whatsapp',
        tag: 'Direct Support',
        title: 'Official WhatsApp Admin',
        handle: SITE.whatsappNumberDisplay,
        desc: 'Deposit troubleshooting, mandatory reseller/webhook WhatsApp verification, and custom domain setup.',
        cta: 'Message on WhatsApp',
        href: SITE.whatsappSupportUrl,
        external: true
      },
      {
        icon: 'telegram',
        tag: 'Automated 24/7',
        title: 'Official Telegram Bot',
        handle: SITE.telegramBotHandle,
        desc: 'Order virtual numbers (V1–V4), rent disposable email OTPs, check balance, and top up inside Telegram.',
        cta: 'Launch Telegram Bot',
        href: SITE.telegramBotUrl,
        external: true
      },
      {
        icon: 'radio',
        tag: 'Status & Broadcasts',
        title: 'Official Telegram Channel',
        handle: SITE.telegramChannelHandle,
        desc: 'Live delivery telemetry, server maintenance notices, product releases, and official voucher announcements.',
        cta: 'Join Channel',
        href: SITE.telegramChannelUrl,
        external: true
      }
    ],
    slaTitle: 'Response expectations & faster resolution tips',
    slaPoints: [
      'Undelivered SMS orders: cancel directly after the short server cooldown (2–5 minutes) for an instant 100% atomic refund without waiting on support.',
      'Deposit inquiries: include your registered account email, invoice ID, payment method, and transfer confirmation receipt.',
      'Manual Account or Data Deletion requests submitted via email or web builder are fulfilled within 7 business days after ownership verification.'
    ]
  },

  terms: {
    eyebrow: 'Terms & Auto-Refund Policy',
    heroTitle: 'Terms of Service & 100% Auto-Refund Policy',
    heroDesc:
      'Clear operational terms governing temporary virtual cloud numbers, atomic refund protection, Coin balances, reseller storefronts, and strict anti-abuse compliance.',
    contextBadge: 'Terms Summary',
    contextNote: 'By creating an account or transacting on VTechOTP, you agree to the operational and compliance rules below.',
    toc: [
      { id: 'nature', label: 'Temporary Cloud Numbers' },
      { id: 'refund', label: '100% Auto-Refund Guarantee' },
      { id: 'balance', label: 'Coin Balance & Resellers' },
      { id: 'prohibited', label: 'Zero-Tolerance Policy' },
      { id: 'trademark', label: 'Independence & Closure' }
    ],
    sections: [
      {
        id: 'nature',
        heading: '1. Nature of Temporary Cloud Virtual Numbers',
        paragraphs: [
          'VTechOTP provides temporary cloud virtual phone numbers and disposable email inboxes intended for legitimate verification, developer QA automation, and personal privacy protection.',
          'Numbers are non-permanent, active only for the 15–20 minute rental window, and are not physical SIM cards. Continuous access to a prior number after session expiration is not guaranteed.'
        ]
      },
      {
        id: 'refund',
        heading: '2. 100% Atomic Auto-Refund Guarantee',
        paragraphs: [
          'You pay strictly when an SMS or email verification code is delivered. If no code arrives before the active session expires, or if you cancel an unreceived order after the brief server anti-spam cooldown (2–5 minutes across V1–V4 and Email Rent), 100% of the order amount is refunded atomically to your balance.',
          'Orders that successfully receive a verification code are complete and non-refundable.'
        ]
      },
      {
        id: 'balance',
        heading: '3. Account Coin Balance & Reseller Profit Rules',
        paragraphs: [
          'Regular user Coin balance (1 Coin = 1 IDR) is designated solely for platform transactions, does not expire while the account remains active, and is non-withdrawable.',
          'Verified White-Label Resellers may convert net storefront profits into working capital (stockBalance) at Rp 0 fee, or request E-Wallet payouts subject to minimum withdrawal (Rp 25,000) and flat admin fee (Rp 1,500) terms.'
        ]
      },
      {
        id: 'prohibited',
        heading: '4. Zero-Tolerance Prohibited Activities',
        paragraphs: [
          'VTechOTP strictly prohibits fraud, phishing, identity theft, account takeover, hacking, mass spam, illegal lending, online gambling, money laundering, or any unlawful activity across all products, APIs, and reseller storefronts.',
          'Violating accounts face immediate permanent termination without balance refund, and relevant technical audit logs may be disclosed to law enforcement authorities upon lawful request.'
        ],
        callout: {
          tone: 'warn',
          title: 'User Legal Responsibility',
          body: 'Each user bears sole responsibility for complying with applicable local laws and the terms of any third-party service being verified.'
        }
      },
      {
        id: 'trademark',
        heading: '5. Independent Platform, Account Closure & Limitation',
        paragraphs: [
          `VTechOTP (${SITE.playStorePackage}) is an independent software platform and is not affiliated with, endorsed by, or sponsored by VTech Holdings Ltd., WhatsApp, Telegram, Google, Meta, or any third-party trademark listed in the verification catalog.`,
          'You may stop using VTechOTP and permanently delete your account at any time via Profile -> Delete Account or via our official deletion portal at vtech.biz.id/delete-account.'
        ]
      }
    ]
  }
};

export function getTrustContent(localeCode) {
  return localeCode === 'id' ? ID_CONTENT : EN_CONTENT;
}
