export interface SkillGroup {
  id: string;
  category: string;
  code: string;
  description: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web App' | 'Akademik';
  year: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  logoUrl?: string;
  description: string;
  tags: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  type: 'github' | 'linkedin' | 'instagram' | 'x';
}

export const portfolioData = {
  // Identitas utama (ubah sesuai data asli)
  profile: {
    name: 'Ahmad Fauzi',
    shortTag: 'Stipennn',
    role: 'Mahasiswa Teknik Informatika',
    institution: 'Universitas Lampung',
    department: 'S1 Teknik Informatika',
    location: 'Bandarlampung, Indonesia',
    coordinates: `05°23'50"S 105°16'00"E`,
    availability: 'Terbuka untuk Kolaborasi',
    photoUrl: '/images/profile.jpg',
    cardSerial: 'OJI',
    // Isi dengan "/cv-ahmad-fauzi.pdf" jika sudah menaruh file PDF CV di folder public/
    // Biarkan string kosong "" jika tombol Unduh CV belum ingin ditampilkan
    cvUrl: '',
    heroIntro:
      'Mahasiswa Teknik Informatika Universitas Lampung yang sedang menempuh pendidikan S1 Jurusan Teknik Elektro Prodi Teknik Informatika. Fokus saya sekarang adalah mengikuti rangkaian kegiatan pembelajaran di kuliah serta fokus dalam pengembangan skill saya dalam pembuatan website dan ranah AI',
  },

  // Tentang saya (referensi sementara, sesuaikan sendiri)
  about: {
    heading: 'Membangun fondasi tentang dunia Teknik Informatika',
    paragraphs: [
      'Saya Ahmad Fauzi, mahasiswa Teknik Informatika di Universitas Lampung yang berdomisili di Bandarlampung. Ketertarikan utama saya berada di pengembangan web modern, mulai dari merancang antarmuka yang responsif hingga menyusun alur data di sisi server.',
      'Di luar perkuliahan, saya terbiasa mengeksplorasi ekosistem JavaScript dan TypeScript, terutama React dan Next.js, tidak hanya itu saya juga mempelajari skill skill dari AI agent untuk membantu merealisasikan dari ide ide yang saya buat',
      'Tidak hanya akademik, saya juga aktif berkegiatan di organisasi Himpunan Mahasiswa Teknik Elektro sebagai anggota dari divisi HUMAS di dalam departemen KOMINFO, yang dimana organisasi tersebut itu adalah wadah buat saya meningkatkan skill berkomunikasi dan berfikir kritis.'
    ],
      specs: [
      { label: 'Nama Lengkap', value: 'Ahmad Fauzi' },
      { label: 'Institusi', value: 'Universitas Lampung' },
      { label: 'Program Studi', value: 'Teknik Informatika' },
      { label: 'Domisili', value: 'Bandarlampung, Lampung' },
      { label: 'Fokus Utama', value: 'Software Engineering' },
      { label: 'Bahasa', value: 'Indonesia, Inggris (Kurang)' },
    ]
  },

  // Keahlian dan tech stack
  skills: [
    {
      id: 'frontend',
      category: 'Frontend & Antarmuka',
      description: 'Membangun antarmuka adaptif, komponen modular, dan interaksi web yang responsif.',
      items: [
        { name: 'Next.js (App Router)', detail: 'SSR, SSG, optimasi performa & routing modern' },
        { name: 'React & TypeScript', detail: 'Arsitektur komponen terstruktur & type-safe' },
        { name: 'Tailwind CSS', detail: 'Sistem desain konsisten & layout responsif' },
        { name: 'Three.js / R3F', detail: 'Elemen visual 3D interaktif berbasis WebGL' },
        { name: 'HTML5 & CSS', detail: 'Semantik aksesibel & animasi halus' },
      ]
    },
    {
      id: 'backend',
      category: 'Backend & Pengelolaan Data',
      description: 'Autentikasi dasar, serta perancangan skema basis data relasional.',
      items: [
        { name: 'PostgreSQL / MySQL', detail: 'Perancangan tabel, relasi & Query terstruktur' },
        { name: 'SQL Dasar', detail: 'Pemodelan data & migrasi skema' },
        { name: 'Suppabase', detail: 'Merancang database, penyimpanan data, dan autentikasi cloud'},
        { name: 'datamodeler', detail: 'Merancang ERD, skema logis, dan relasional'},
      ],
    },
    {
      id: 'informatics',
      category: 'Fundamental Informatika',
      description: 'Dasar ilmu informatika yang dipelajari dan diterapkan selama studi di Teknik Informatika.',
      items: [
        { name: 'Struktur Data & Algoritma', detail: 'Kompleksitas waktu, pencarian & pengurutan' },
        { name: 'Pemrograman Berorientasi Objek', detail: 'Enkapsulasi, modularitas & desain class' },
        { name: 'Rekayasa Perangkat Lunak', detail: 'Analisis kebutuhan, UML & siklus pengembangan' },
        { name: 'Javascript, Python, Java', detail: 'Pemecahan masalah algoritmik & tugas akademik' },
        { name: 'Interaksi Manusia dan Komputer', detail: 'Prinsip desain, prototipe & pengalaman pengguna'},
        { name: 'Sistem Operasi Linux', detail: 'Manajemen proses, memori & sistem berkas pada linux'}
      ],
    },
    {
      id: 'tools',
      category: 'Tools',
      description: 'Alat bantu yang digunakan untuk merancang projek, mengeksekusi, dan mempublikasikan',
      items: [
        { name: 'Git & GitHub', detail: 'Branching, pull request & kolaborasi repositori' },
        { name: 'Vercel', detail: 'Deployment aplikasi' },
        { name: 'Figma', detail: 'Membaca wireframe & menerjemahkan desain ke kode' },
        { name: 'VS Code & Linux CLI', detail: 'Lingkungan pengembangan & otomasi perintah' },
        { name: 'Antigravity, Gemini, Claude', detail: 'AI Agent yang membantu dalam pengerjaan tugas'}
      ],
    },
    {
      id: 'editing',
      category: 'Design Poster dan Edit Foto / Video',
      description: 'Bikin desain poster, edit foto, dan editing video untuk kebutuhan acara atau media sosial.',
      items: [
        {name: 'Canva dan Figma', detail: 'Merancang design poster untuk acara atau media sosial'},
        {name: 'CapCut', detail: 'Editing video untuk kebutuhan acara atau media sosial'},
        {name: 'Adobe Lightroom', detail: 'Editing foto untuk kebutuhan acara atau media sosial'},
      ],
    },
  ] as SkillGroup[],

  // Proyek pilihan (contoh referensi, ganti dengan proyek asli)
  projects: [
    {
      id: 'proj-ojs',
      title: 'OJS: Journal of Computing and Information Technology',
      category: 'Akademik',
      year: '2026',
      summary:
        'Aplikasi web untuk membantu Mahasiswa dalam mencari jopurnal tentang teknologi',
      details:
        'Dirancang sebagai portal jurnal akademik berbasis Open Journal Systems (OJS) dengan antarmuka yang disesuaikan, sehingga memudahkan mahasiswa dalam menelusuri, membaca, dan mengunduh referensi teknologi secara terstruktur ',
      highlights: [
        'Customisasi UI dan navigasi biar lebih ramah buat pengguna',
        'Pengelolaan alur publikasi dan pengelompokan arsip journal secara terstruktur',
        'Kemudahan akses pencarian, pratinjau, dan unduh jurnal buat mahasiswa',
      ],
      stack: ['PHP', 'CSS', 'Javascript', 'HTML', 'MySQL'],
      demoUrl: 'https://jcitjournal.great-site.net/index.php/jcit',
    },
    {
      id: 'proj-portfolio',
      title: 'Web Portofolio',
      category: 'Web App',
      year: '2026',
      summary:
        'Platform web untuk menampilkan profil, keahlian, dan dokumentasi proyek secara terstruktur dalam antarmuka interaktif.',
      details:
        'Web simpel untuk menunjukan background pendidikan yang ditempuh dan projek apa saja yang sudah pernah dikerjain selama ini, lengkap dengan penjelasan dan tools yang dipakai',
      highlights: [
        'Kumpulan projek, skill dan kontak yang bisa diakses disatu tempat',
        'Berisi rangkuman profil dan projek yang sudah dikerjakan',
        'Informasi singkat dari profil saya sendiri',
      ],
      stack: ['Next.js', 'Three.js', 'React', 'TypeScript'],
      demoUrl: 'https://ahmad-fauzi-silk.vercel.app/',
      repoUrl: 'https://github.com/ahmadfauzi0305/ahmad-fauzi',
    },
    {
      id: 'proj-manajemen-ayamGeprek',
      title: 'Ayam Geprek: Kasir dan laporan penjualan warung ayam geprek',
      category: 'Web App',
      year: '2026',
      summary:
        'Sistem Kasir dan laporan penjualan untuk mempermudah UMKM dalam melayani pelanggan dan mengelola laporan keuangan dari penjualannya',
      details:
        'Membantu pengelolaan usaha ayam geprek menggantikan pencatatan manual. Dilengkapi dengan laporan dari penjualan dari usaha tersebut.',
      highlights: [
        'Kasir bisa mencatat pesanan secara digital',
        'Kasir juga bisa melihat laporan penjualan harian.',
      ],
      stack: ['HTML', 'CSS', 'Javascript'],
      demoUrl: 'https://kasir-ayam-geprek.netlify.app/',
    },
  ] as ProjectItem[],

  // Riwayat pendidikan dan pengalaman (isi logoUrl dengan path /images/... atau URL gambar instansi)
  education: [
    {
      id: 'edu-unila',
      period: '2025 - Sekarang',
      role: 'S1 Teknik Informatika',
      organization: 'Universitas Lampung (Unila)',
      location: 'Bandarlampung',
      logoUrl: '/images/Unila.png',
      description:
        'Menempuh studi di bidang rekayasa perangkat lunak, struktur data, basis data, Sistem operasi, dan pengembangan aplikasi berbasis web. Aktif mengerjakan proyek praktikum serta eksplorasi teknologi modern.',
      tags: ['Teknik Informatika'],
    },
    {
      id: 'SMA',
      period: '2022 - 2025',
      role: 'Ilmu Fisika',
      organization: 'SMAN 2 Kota Serang',
      location: 'Kota Serang',
      logoUrl: '/images/Smanda.png',
      description:
        'Aktif mengikuti kegiatan ekstrakulikuler olahraga seperti voli untuk mengasah skill dari hobi yang dilakukan',
      tags: ['Ilmu Fisika', 'Projek P5', 'Ekstrakulikuler'],
    },
    {
      id: 'experience',
      period: '2026 - Sekarang',
      role: 'Departemen KOMINFO, Divisi HUMAS',
      organization: 'Himpunan Mahasiswa Teknik Elektro Universitas Lampung',
      location: 'Bandarlampung',
      logoUrl: '/images/Himatro.png',
      description:
        'Berpartisipasi dalam kegiatan himpunan, kolaborasi dengan Himpunan lain, Melakukan kegiatan company visit ke luar kota atau provinsi, menjadi koordinator di kepanitiaan, dan aktif berdisuksi untuk ide kegiatan dan solusi untuk Himpunan',
      tags: ['Staff Muda'],
    },
    {
      id: 'experience2',
      period: '2026',
      role: 'Koordinator Acara, dan PDD',
      organization: 'Himpunan Mahasiswa Teknik Elektro Universitas Lampung',
      location: 'Bandarlampung',
      logoUrl: '/images/Himatro.png',
      description:
        'Berpartisipasi dalam kegiatan suatu acara di himpunan sebagai Koordinator Acara dan PDD dengan kontribusi dalam menyusun dan merancang ide acara, konsep design dalam suatu acara Himpunan, dan memonitoring kinerja dari masing masing anggota',
      tags: ['Koordinator'],
    },
  ] as TimelineItem[],

  // Kontak langsung tanpa formulir (ganti nomor WA, email, dan medsos)
  contact: {
    heading: 'Punya proyek web, ide kolaborasi, atau sekadar ingin berdiskusi?',
    subtext:
      'Silakan hubungi saya langsung melalui email, WhatsApp, atau platform di bawah ini. Saya berusaha merespons secepat mungkin.',
    email: 'ahmadfauzi225588@gmail.com', // GANTI dengan email aslimu
    whatsappNumber: '082215636412', // GANTI dengan nomor WA format internasional (628xxxx tanpa + atau spasi)
    whatsappMessage: 'Halo Ahmad Fauzi, saya melihat portofolio web Anda dan ingin berdiskusi.',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@ahmadfauzi0305',
        url: 'https://github.com/ahmadfauzi0305', // GANTI dengan link GitHub aslimu
        type: 'github',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Ahmad Fauzi',
        url: 'https://www.linkedin.com/in/ahmad-fauzi', // GANTI dengan link LinkedIn aslimu
        type: 'linkedin',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@ziinty_',
        url: 'https://instagram.com/ziinty_', // GANTI dengan link Instagram aslimu
        type: 'instagram',
      },
    ] as SocialLink[],
  },
};
