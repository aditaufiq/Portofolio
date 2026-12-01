import { asset } from '@/lib/utils'

export type WorkKind = 'image' | 'video' | 'audio' | 'link'

export interface Work {
  slug: string
  title: string
  category: string
  year: string
  /** Label kecil seperti penghargaan/konteks. */
  badge?: string
  description: string
  kind: WorkKind
  /** Gambar utama (lightbox & preview kursor). */
  image?: string
  /** Gambar kecil untuk tekstur galeri 3D. */
  texture?: string
  media?: string
  href?: string
  /** Daftar pencapaian terstruktur (mis. festival), tampil di lightbox. */
  honors?: { type: 'award' | 'selection'; name: string; year?: string }[]
}

const img = (slug: string) => asset(`works/${slug}.webp`)
const tex = (slug: string) => asset(`works/${slug}-tex.webp`)

export const works: Work[] = [
  {
    slug: 'lies',
    title: 'LIES',
    category: 'Film pendek — Lighting crew',
    year: '2022',
    badge: '1 penghargaan · 5 seleksi festival',
    description:
      'Film pendek produksi A-Cong Films (Ilmu Komunikasi UMY) yang mendapat 1 penghargaan dan terpilih resmi di 5 festival film, termasuk satu festival di Italia. Peran saya: operator lighting.',
    honors: [
      { type: 'award', name: 'Honorable Mention — Student World Impact Film Festival', year: '2023' },
      { type: 'selection', name: 'Festival del Cinema di Cefalù (Italia)', year: '2023' },
      { type: 'selection', name: 'Lift-Off Global Network Sessions', year: '2023' },
      { type: 'selection', name: 'ACPL Teen Film Festival', year: '2023' },
      { type: 'selection', name: 'Flosamora Film Festival', year: '2023' },
      { type: 'selection', name: 'Kompetisi Mahasiswa Ilmu Komunikasi UMSIDA', year: '2023' },
    ],
    kind: 'image',
    image: img('lies'),
    texture: tex('lies'),
  },
  {
    slug: 'fast-fashion',
    title: 'Fast Fashion',
    category: 'Print ad — Kampanye lingkungan',
    year: '2024',
    badge: 'Finalis Communication Awards 2024',
    description:
      'Print ad tentang dampak industri fast fashion terhadap lingkungan: sepatu dan celana jeans yang berubah menjadi cerobong asap pabrik. Karya ini membawa saya menjadi finalis Communication Awards 2024.',
    kind: 'image',
    image: img('fast-fashion'),
    texture: tex('fast-fashion'),
  },
  {
    slug: 'getaway-car',
    title: 'Getaway Car',
    category: 'Desain komunikasi visual',
    year: '2023',
    description:
      'Eksplorasi poster editorial hitam-putih: lanskap kota, tipografi blackletter, dan bentuk tiga dimensi sebagai titik fokus.',
    kind: 'image',
    image: img('getaway-car'),
    texture: tex('getaway-car'),
  },
  {
    slug: 'show-with-glow',
    title: 'Show With Glow',
    category: 'Foto iklan — Produk kecantikan',
    year: '2023',
    description:
      'Foto iklan untuk "Glow Lips": pemotretan produk di permukaan reflektif dengan permainan cahaya, lalu disusun menjadi layout iklan.',
    kind: 'image',
    image: img('show-with-glow'),
    texture: tex('show-with-glow'),
  },
  {
    slug: 'byrslf',
    title: 'BYRSLF',
    category: 'Foto iklan — Fashion',
    year: '2023',
    description:
      'Foto iklan fashion harian untuk "Workstation": pemotretan model di studio dan tipografi berulang sebagai latar.',
    kind: 'image',
    image: img('byrslf'),
    texture: tex('byrslf'),
  },
  {
    slug: 'indos-burger',
    title: "Indo's Burger",
    category: 'Foto iklan — Food & beverage',
    year: '2023',
    description:
      'Foto iklan F&B: food photography burger, kentang, dan es kopi dalam layout promosi yang ramai dan berani.',
    kind: 'image',
    image: img('indos-burger'),
    texture: tex('indos-burger'),
  },
  {
    slug: 'dont-waste-me',
    title: "Don't Waste Me Even a Grain",
    category: 'Print ad — Kampanye food waste',
    year: '2023',
    badge: 'Communication Awards 2023',
    description:
      'Print ad kampanye food waste: sebutir nasi yang menangis untuk mengingatkan bahwa satu butir nasi terbuang dari 250 juta orang setara 15 ton beras per hari.',
    kind: 'image',
    image: img('dont-waste-me'),
    texture: tex('dont-waste-me'),
  },
  {
    slug: 'too-good-to-waste',
    title: 'Too Good to Waste',
    category: 'Deck presentasi kampanye',
    year: '2023',
    badge: 'Communication Awards 2023',
    description:
      'Deck presentasi strategi kampanye food waste bersama tim Naevis untuk Communication Awards 2023.',
    kind: 'image',
    image: img('too-good-to-waste'),
    texture: tex('too-good-to-waste'),
  },
  {
    slug: 'milo',
    title: 'Milo',
    category: 'Animasi iklan',
    year: '2023',
    description: 'Animasi iklan untuk mata kuliah Animasi Iklan.',
    kind: 'video',
    media: asset('media/milo-animation.mp4'),
  },
  {
    slug: 'radio-ilm',
    title: 'Iklan Layanan Masyarakat',
    category: 'Iklan radio',
    year: '2024',
    description: 'Iklan layanan masyarakat untuk radio, diproduksi dalam pelatihan Industri Kreatif Ikom Radio UMY.',
    kind: 'audio',
    media: asset('media/radio-ilm.mp3'),
  },
  {
    slug: 'radio-komersil',
    title: 'Iklan Radio Komersial',
    category: 'Iklan radio',
    year: '2024',
    description: 'Iklan radio komersial, diproduksi untuk mata kuliah Produksi Iklan Radio.',
    kind: 'audio',
    media: asset('media/radio-komersil.mp3'),
  },
  {
    slug: 'kumparan',
    title: 'Artikel "Cumi-Cumi Darat"',
    category: 'Feature — terbit di Kumparan',
    year: '2022',
    description: 'Tulisan feature tentang tren modifikasi mobil diesel "cumi-cumi darat", terbit di Kumparan.',
    kind: 'link',
    href: 'https://kumparan.com/aditya-taufiq/1zDIXCCu12d',
  },
]

/** Urutan gambar untuk galeri 3D di hero. */
export const heroImages = works
  .filter((w) => w.texture)
  .map((w) => ({ src: w.texture!, alt: w.title }))

export const proof = [
  { value: 6, label: 'Festival film untuk "LIES": 1 penghargaan + 5 seleksi resmi', suffix: '' },
  { value: 2, label: 'Jurnal ilmiah terbit', suffix: '' },
  { value: 1, label: 'Finalis Communication Awards 2024', suffix: '' },
  { value: 3.71, label: 'IPK S1 Ilmu Komunikasi UMY', suffix: '', decimals: 2 },
]

/** Produk digital yang saya bangun sendiri (section "Built by Me"). */
export const taskboard = {
  name: 'Task Board',
  kind: 'Web app · 2026',
  tagline: 'Ruang kerja realtime untuk tim marketing sebuah BUMN pariwisata.',
  problem:
    'Tugas tim tersebar di chat, spreadsheet, dan catatan pribadi. Sulit melihat siapa mengerjakan apa, deadline mana yang mepet, dan berapa budget yang sudah terpakai.',
  solution:
    'Saya merancang dan membangun Task Board dari nol: satu tempat untuk task, kampanye, budget, dan arsip dokumen, yang tersinkron realtime untuk seluruh tim.',
  role: 'Solo: ide, riset kebutuhan, desain UI, sampai kode',
  features: [
    'Board & list per divisi, dengan filter dan pencarian',
    'Login Google dan hak akses per peran',
    'Kampanye, subtask, tag, dan komentar dengan @mention',
    'Budget per task dengan grafik pengeluaran',
    'Arsip link dokumen, rekap triwulan, dan ekspor Excel',
    'Notifikasi deadline, dark mode, dan tampilan HP',
  ],
  stack: ['JavaScript', 'HTML & CSS', 'Firebase Auth', 'Firestore', 'Cloudflare Workers', 'Vercel'],
  stats: [
    { value: '110+', label: 'commit' },
    { value: '27', label: 'modul kode' },
    { value: '3', label: 'bulan dibangun' },
  ],
  shots: [
    { key: 'board', label: 'Board', src: asset('projects/taskboard-board.webp') },
    { key: 'dashboard', label: 'Dashboard', src: asset('projects/taskboard-dashboard.webp') },
    { key: 'detail', label: 'Detail task', src: asset('projects/taskboard-detail.webp') },
    {
      key: 'mobile',
      label: 'Versi HP',
      src: asset('projects/taskboard-mobile.webp'),
      mobile: [
        asset('projects/taskboard-mobile-dashboard.webp'),
        asset('projects/taskboard-mobile.webp'),
        asset('projects/taskboard-mobile-detail.webp'),
      ],
    },
  ],
}

export const cove = {
  name: 'Cove',
  kind: 'Aplikasi desktop Windows',
  status: 'In development',
  icon: asset('projects/cove-icon.png'),
  tagline: 'Notch ala "dynamic island" untuk Windows.',
  description:
    'Notch hitam kecil di atas layar yang terbuka saat disentuh kursor: musik yang sedang diputar lengkap dengan lirik, YouTube, timer fokus, dan notifikasi volume, baterai, sampai earbuds.',
  facts: [
    { value: '~2 MB', label: 'ukuran aplikasi' },
    { value: '~13 MB', label: 'memori' },
    { value: '0%', label: 'CPU saat diam' },
  ],
  stack: ['Rust', 'Windows.UI.Composition'],
}

export const writing = [
  {
    title: 'Konstruksi Maskulinitas Laki-laki Ideal dalam Iklan Whey Protein Evolene',
    venue: 'Borobudur Communication Review',
    year: '2023',
  },
  {
    title: 'Tinjauan Etika dalam Promosi #1JamPastiSampai di Instagram',
    venue: 'Jurnal Audiens',
    year: '2023',
  },
  {
    title: 'Tren Modifikasi Mobil Diesel "Cumi-Cumi Darat"',
    venue: 'Kumparan',
    year: '2022',
    href: 'https://kumparan.com/aditya-taufiq/1zDIXCCu12d',
  },
]

export const journey = [
  {
    period: 'Agu 2026 — sekarang',
    role: 'Product Innovation & Research Intern',
    org: 'PT Taman Wisata Candi Borobudur, Prambanan & Ratu Boko',
    body: 'Program magang 6 bulan di divisi Product Innovation & Research: ikut mengembangkan inisiatif produk dan riset di kawasan Candi Borobudur, Prambanan, dan Ratu Boko.',
    current: true,
  },
  {
    period: 'Okt — Nov 2024',
    role: 'Content Marketing Intern',
    org: 'Divisi Humas, Dinas Pariwisata DIY',
    body: 'Meliput event, membuat konten digital, mendokumentasikan dengan foto dan video, menulis artikel dan siaran pers, serta mengelola media sosial. Terlibat langsung di press conference dan media gathering.',
  },
  {
    period: 'Nov 2024 — Nov 2027',
    role: 'Sertifikasi Kompetensi Strategic Planner',
    org: 'BNSP — LSP Universitas Muhammadiyah Yogyakarta',
    body: 'Sertifikasi nasional untuk perencanaan strategi komunikasi dan periklanan.',
  },
  {
    period: 'Jan — Feb 2024',
    role: 'Ketua KKN',
    org: 'Dusun Kalangan, Kebonagung, Imogiri, Bantul',
    body: 'Memimpin perencanaan dan pelaksanaan program pengabdian, menjalin kerja sama dengan pemerintah dusun dan warga, serta mengatur pembagian tugas tim sampai target tercapai.',
  },
]

export const capabilities = [
  'Konsep kampanye',
  'Copywriting & siaran pers',
  'Fotografi & dokumentasi',
  'Media relations',
  'Public speaking',
  'Kepemimpinan tim',
  'Riset & strategi',
  'Konten media sosial',
]

export const tools = ['Canva', 'Microsoft Office', 'Adobe (dasar)', 'VS Code (dasar)']

export const contact = {
  email: 'taufiq.aditya70@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aditya-taufiq-63b51b317/',
  github: 'https://github.com/aditaufiq',
  instagram: 'https://www.instagram.com/adittaufiq_/',
}
