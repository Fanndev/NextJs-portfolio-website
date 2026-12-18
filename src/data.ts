export type ProjectScreenshot = {
  src: string
  label: string
  alt: string
  caption?: string
}
export type Project = {
  id: string
  name: string
  category: 'Web' | 'Mobile' | 'Creative'
  label: string
  description: string
  tags: string[]
  kind: 'campus' | 'store' | 'exit' | 'pc'
  role: string
  period: string
  context: string
  contributions: string[]
  highlights: string[]
  screenshots: ProjectScreenshot[]
  link?: string
  repository?: string
}

export const profile = {
  name: 'Mohamad Irfan Fadhlurrahman',
  headline: 'Web Developer · WordPress, React & Next.js',
  location: 'Mataram, NTB',
  email: 'mohamad.irfan.fd@gmail.com',
  github: 'https://github.com/Fanndev',
  linkedin:
    'https://www.linkedin.com/in/mohamad-irfan-fadhlurrahman-988329322/',
  photo: '/images/irfan-cutout.png',
}

export const projects: Project[] = [
  {
    id: '01',
    name: 'Cloud Campus',
    category: 'Web',
    label: 'LMS & SISTEM AKADEMIK',
    kind: 'campus',
    role: 'Frontend Developer · LKP ITEC',
    period: 'Februari – November 2026',
    description: 'Platform pembelajaran dan administrasi kampus berbasis web.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Django REST API'],
    context:
      'Saya berkontribusi pada frontend LMS dan integrasi API di LKP ITEC.',
    contributions: [
      'Mengembangkan antarmuka pembelajaran dan administrasi.',
      'Mengintegrasikan API bersama tim pengembang.',
    ],
    highlights: ['Multi-kampus', 'Multi-peran', 'Integrasi REST API'],
    screenshots: [
      {
        src: '/images/projects/lms-landing.jpg',
        label: 'Halaman utama',
        alt: 'Screenshot asli halaman utama LMS SIAKAD Cloud Kampus Digital',
      },
    ],
    link: 'https://dev-lms.itec.sch.id/',
  },
  {
    id: '02',
    name: 'Exit by Misykat',
    category: 'Web',
    label: 'TRAVEL SERVICE PLATFORM',
    kind: 'exit',
    role: 'Full Stack Engineer · Freelance',
    period: 'Mei 2026 – sekarang',
    description: 'Website layanan perjalanan untuk Exit by Misykat.',
    tags: ['React', 'Django', 'REST API'],
    context:
      'Pengembangan aplikasi web bersama tim untuk kebutuhan layanan perjalanan.',
    contributions: [
      'Mengembangkan fitur web pada sisi frontend dan backend.',
      'Mengerjakan integrasi API serta pembayaran.',
    ],
    highlights: [
      'Layanan perjalanan',
      'Invoice & payment history',
      'Kolaborasi lintas tim',
    ],
    screenshots: [
      {
        src: '/images/projects/exit-landing.jpg',
        label: 'Beranda',
        alt: 'Screenshot asli website Exit by Misykat dengan layanan perjalanan Qatar',
      },
      {
        src: '/images/projects/exit-services.jpg',
        label: 'Layanan',
        alt: 'Screenshot asli halaman jadwal dan layanan Exit by Misykat',
      },
    ],
    link: 'https://exitbymisykat.com/',
  },
  {
    id: '03',
    name: 'Unramart',
    category: 'Mobile',
    label: 'CAMPUS COMMERCE · MOBILE & WEB ADMIN',
    kind: 'store',
    role: 'Fullstack & Mobile Developer',
    period: 'Proyek pengembangan',
    description:
      'Aplikasi belanja kebutuhan kampus dengan mobile app dan web admin.',
    tags: ['Flutter', 'Express.js', 'PostgreSQL'],
    context:
      'Unramart membantu kebutuhan belanja di lingkungan kampus melalui aplikasi mobile dan website admin.',
    contributions: [
      'Mengembangkan aplikasi mobile dengan Flutter.',
      'Mengerjakan backend REST API dan database.',
    ],
    highlights: ['Toko kampus', 'Driver mahasiswa', 'Fee pengantaran'],
    screenshots: [
      {
        src: '/images/projects/unramart-admin-login.jpg',
        label: 'Login web admin',
        alt: 'Halaman login website admin Unramart dengan formulir email dan password serta foto Rektorat Universitas Mataram',
        caption: 'SCREENSHOT WEB ADMIN · DARI PEMILIK PROYEK',
      },
    ],
  },
  {
    id: '04',
    name: '3D PC Builder',
    category: 'Creative',
    label: 'INTERACTIVE LEARNING EXPERIENCE',
    kind: 'pc',
    role: 'Pengembangan web 3D · Proyek kelompok',
    period: 'Proyek sistem multimedia',
    description:
      'Media pembelajaran perangkat keras melalui eksplorasi 3D interaktif.',
    tags: ['JavaScript', 'Three.js', 'WebGL', 'Web Audio API'],
    context:
      'Proyek kelompok multimedia untuk membantu pengenalan komponen komputer di browser.',
    contributions: [
      'Berkontribusi pada visualisasi komponen 3D.',
      'Mengembangkan interaksi dan kontrol kamera.',
    ],
    highlights: ['Eksplorasi 3D', 'Simulasi rakit', 'Proyek kelompok'],
    screenshots: [
      {
        src: '/images/projects/pc-builder.jpg',
        label: 'Ruang eksplorasi',
        alt: 'Screenshot asli PC Builder 101 dengan model komputer 3D dan pin komponen',
      },
    ],
    link: 'https://3dpcbuilder.vercel.app/',
    repository: 'https://github.com/Fanndev/3D-PC-Builder',
  },
]

export const experiences = [
  {
    id: 'exit',
    role: 'Full Stack Engineer',
    organization: 'Exit by Misykat',
    period: 'Mei 2026 — Sekarang',
    type: 'Freelance per proyek · Remote',
    summary:
      'Menghubungkan halaman pengguna, layanan, dan pembayaran dalam aplikasi React & Django.',
    highlights: [
      'Mengembangkan halaman pengguna dan pengelolaan paket layanan.',
      'Mengintegrasikan REST API dan pembayaran Xendit.',
      'Berkolaborasi dengan tim UI/UX, frontend, dan backend melalui Trello.',
    ],
    tools: ['React', 'Django', 'REST API', 'Xendit', 'Trello'],
    link: 'https://exitbymisykat.com/',
  },
  {
    id: 'itec',
    role: 'Frontend Developer',
    organization: 'LKP ITEC',
    period: 'Februari — November 2026',
    type: 'Magang · Proyek LMS kampus SaaS',
    summary:
      'Mengembangkan antarmuka LMS multi-kampus dan multi-peran, mengikuti dokumentasi produk.',
    highlights: [
      'Membangun halaman pembelajaran, pengguna, dan operasional kampus.',
      'Mengintegrasikan Django REST API ke frontend Next.js.',
      'Mengerjakan task melalui Git, pull request, dan ClickUp.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'ClickUp'],
    link: 'https://dev-lms.itec.sch.id/',
  },
  {
    id: 'freelance',
    role: 'Web & WordPress Developer',
    organization: 'Klien UMKM',
    period: '2024 — Sekarang',
    type: 'Freelance',
    summary:
      'Mengerjakan kebutuhan website usaha lokal menggunakan WordPress maupun pengembangan dengan kode.',
    highlights: [
      'Mengerjakan proyek website UMKM sesuai kebutuhan masing-masing proyek.',
      'Membuat website berita dan website untuk usaha kopi.',
    ],
    tools: ['WordPress', 'Web Development'],
  },
  {
    id: 'lombok',
    role: 'WordPress Developer',
    organization: 'Fullstack Lombok',
    period: 'September 2022 — Januari 2023',
    type: 'Magang',
    summary:
      'Pengalaman magang sebagai WordPress Developer di Fullstack Lombok.',
    highlights: [],
    tools: ['WordPress'],
  },
]

export const education = {
  university: 'Universitas Bumigora',
  degree: 'S1 Ilmu Komputer',
  track: 'Peminatan Sistem Cerdas',
  period: '2023 — 2027',
  note: 'Perkiraan lulus 2027',
  gpa: '3,70',
}

export const award = {
  title: 'Juara 3 LKS Web Development',
  year: '2022',
}

export const toolkits = [
  {
    name: 'Web & CMS',
    icon: '01',
    summary: 'Website bisnis, antarmuka aplikasi, dan pengelolaan konten.',
    tools: [
      'WordPress',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML & CSS',
    ],
  },
  {
    name: 'Backend & API',
    icon: '02',
    summary: 'Layanan aplikasi, data, dan integrasi pembayaran.',
    tools: [
      'Node.js',
      'Express.js',
      'Django',
      'REST API',
      'PostgreSQL',
      'SQL',
      'Xendit',
    ],
  },
  {
    name: 'Mobile & Creative',
    icon: '03',
    summary: 'Aplikasi mobile dan eksplorasi pengalaman interaktif.',
    tools: ['Flutter', 'Dart', 'Three.js', 'WebGL', 'GSAP'],
  },
  {
    name: 'Deployment & Teamwork',
    icon: '04',
    summary: 'Pengembangan bersama tim, dari task hingga deployment.',
    tools: ['Linux', 'Docker', 'Git', 'GitHub', 'ClickUp', 'Trello'],
  },
]
