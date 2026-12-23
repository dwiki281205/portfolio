export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  role: string;
  period?: string;
  image: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  detail?: string;
  period: string;
  current?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  label: string;
  items: string[];
}

export const SITE_CONFIG = {
  brand: "dwiki.",
  name: "Muhamad Dwiki Darmawan",
  availability: "Tersedia untuk Magang • Full-Stack Web Developer",
  headline: "Muhamad Dwiki Darmawan",
  subheadline:
    "Mahasiswa D3 Manajemen Informatika Politeknik Negeri Padang (IPK 3.52) yang membangun aplikasi web end-to-end dengan Laravel, Vue.js, Next.js, dan Docker.",
  cvPath: "/CV_Muhamad_Dwiki_Darmawan.pdf",
  profileImage: "/images/profile.jpg",
  location: "Padang, ID",
  projectCountStat: "6+ Proyek",
  email: "dwikidarmawan229@gmail.com",
  whatsappUrl: "https://wa.me/6283809516376",
  whatsappDisplay: "+62 838-0951-6376",
  githubUrl: "https://github.com/dwiki281205",
  githubHandle: "github.com/dwiki281205",
  footerText: "© 2026 Muhamad Dwiki Darmawan — Padang, Indonesia.",
} as const;

export const NAV_LINKS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Proyek", href: "#proyek" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Kontak", href: "#kontak" },
] as const;

export const MARQUEE_STACK = [
  "Laravel",
  "Vue.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "Prisma",
] as const;

export const ABOUT_CONTENT = {
  eyebrow: "Tentang Saya",
  heading: "Membangun produk web yang terstruktur, cepat, dan siap produksi.",
  paragraphs: [
    "Saya adalah mahasiswa D3 Manajemen Informatika di Politeknik Negeri Padang dengan fokus pada pengembangan aplikasi web full-stack dari perancangan basis data hingga antarmuka pengguna yang responsif dan terukur.",
    "Terbiasa bekerja dalam alur kerja tim Agile/Scrum maupun pengembangan mandiri—mulai dari sistem POS & inventori UMKM, portal layanan publik, marketplace C2C, CMS perusahaan dengan kontrol akses RBAC, hingga arsitektur microservices terkontainerisasi dengan Docker.",
  ],
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: "Politeknik Negeri Padang",
    program: "D3 Manajemen Informatika",
    detail: "IPK 3.52 / 4.00",
    period: "2024 – Sekarang",
    current: true,
  },
  {
    institution: "SMA PGRI 2 Padang",
    program: "IPS",
    period: "2021 – 2024",
  },
];

export const CERTIFICATION_LIST: CertificationItem[] = [
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    year: "2026",
  },
  {
    title: "VSGA – Junior Graphic Designer",
    issuer: "Komdigi RI",
    year: "2025",
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "shelo-bumi-sepayung",
    number: "01",
    title: "PT Shelo Bumi Sepayung – Company Profile & CMS",
    role: "Full-Stack Developer",
    period: "Des 2026 – Sekarang",
    image: "/images/project-shelo.png",
    description:
      "Website profil perusahaan beserta Content Management System (CMS) dengan fitur pengelolaan konten, media, dan hak akses pengguna (RBAC).",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    liveUrl: "https://shelobumisepayung.com",
  },
  {
    id: "salsync",
    number: "02",
    title: "SalSync – Aplikasi POS & Inventori UMKM",
    role: "Full-Stack Developer",
    image: "/images/project-salsync.png",
    description:
      "Aplikasi kasir dan manajemen stok UMKM berbasis tim Scrum. Mencakup autentikasi, CRUD produk, penyesuaian stok manual, pembatalan transaksi kasir, serta laporan laba-rugi & mutasi stok ekspor PDF/Excel.",
    tech: ["Laravel", "Vue.js", "Tailwind CSS", "MySQL"],
  },
  {
    id: "repart",
    number: "03",
    title: "Repart – Marketplace Sparepart HP (C2C)",
    role: "Full-Stack Developer",
    image: "/images/project-repart.png",
    description:
      "Platform e-commerce C2C mobile-friendly bertema dark mode untuk jual-beli sparepart HP lokal berbasis COD, lengkap dengan filter merek/kategori, chat privat, status Tandai Terjual, rating penjual, dan panel admin.",
    tech: ["Laravel", "Vue.js", "Inertia.js", "Tailwind CSS", "MySQL"],
  },
  {
    id: "sigap-air-dingin",
    number: "04",
    title: "Sigap Air Dingin – Website Pengaduan Kelurahan",
    role: "Full-Stack Developer",
    image: "/images/project-sigap.png",
    description:
      "Portal web layanan publik kelurahan untuk mendigitalisasi pelaporan warga, pemantauan status tindak lanjut pengaduan, dan panel administrasi perangkat kelurahan.",
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
  },
  {
    id: "ecommerce-microservices",
    number: "05",
    title: "E-Commerce Microservices Architecture",
    role: "Backend Developer",
    image: "/images/project-microservices.png",
    description:
      "Arsitektur microservices terkontainerisasi menghubungkan product-service dan order-service melalui REST API lengkap dengan container healthcheck dan sinkronisasi stok otomatis.",
    tech: ["Laravel", "Node.js", "Express", "MySQL", "PostgreSQL", "Docker"],
  },
  {
    id: "sistem-etiket",
    number: "06",
    title: "Sistem E-Tiket dan Validasi Masuk",
    role: "Full-Stack Developer",
    image: "/images/project-etiket.png",
    description:
      "Aplikasi web pemesanan tiket elektronik dan sistem validasi akses masuk pengunjung secara akurat.",
    tech: ["Laravel", "PHP", "Blade", "MySQL"],
    githubUrl: "https://github.com/dwiki281205/SistemE-TiketDanValidasiMasuk",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    number: "01",
    label: "Bahasa",
    items: ["PHP", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frameworks",
    number: "02",
    label: "Framework & Library",
    items: [
      "Laravel",
      "Vue.js",
      "Next.js",
      "React",
      "Express",
      "Inertia.js",
      "Tailwind CSS",
      "Bootstrap",
      "Blade",
    ],
  },
  {
    id: "database-devops",
    number: "03",
    label: "Database & DevOps",
    items: [
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "REST API",
      "Microservices",
    ],
  },
  {
    id: "tools",
    number: "04",
    label: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Scrum / Agile"],
  },
];
