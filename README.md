# Portofolio — Aditya Taufiq

Situs portofolio dengan konsep **"Kampanye Iklan untuk Diri Sendiri"**: hero galeri 3D, daftar karya bergaya editorial dengan pratinjau yang mengikuti kursor, dan lightbox untuk gambar, video, dan audio.

Live: https://aditaufiq.github.io/Portofolio/

## Stack

Vite · React · TypeScript · Tailwind CSS v4 · struktur shadcn (`src/components/ui`) · three.js + @react-three/fiber

## Menjalankan di laptop

```bash
npm install
npm run dev
```

Buka http://localhost:5173/Portofolio/

## Mengubah isi

Semua teks (karya, pengalaman, angka, kontak) ada di [`src/data/portfolio.ts`](src/data/portfolio.ts).

### Menambah karya baru

1. Kumpulkan file mentah (jpg/png) di satu folder.
2. Tambahkan entri di daftar `images` pada [`scripts/prepare-assets.mjs`](scripts/prepare-assets.mjs), lalu jalankan:
   ```bash
   node scripts/prepare-assets.mjs "C:/folder/file-mentah"
   ```
   Hasilnya `public/works/<slug>.webp` (lightbox) dan `<slug>-tex.webp` (tekstur galeri 3D).
3. Tambahkan entri di `works` pada `src/data/portfolio.ts`.

## Deploy

Setiap push ke `main` otomatis di-build dan di-deploy oleh GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

Satu kali saja: di GitHub buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
