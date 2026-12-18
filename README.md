# fanndev — portfolio

Portofolio Mohamad Irfan Fadhlurrahman dengan identitas hitam–hijau, foto personal, preview proyek asli, dan interaksi GSAP/Three.js.

## Menjalankan

Menggunakan Node.js 24.x, sesuai `package.json` dan konfigurasi deployment.

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Konten publik

- `src/data.ts`: profil, ringkasan proyek, peran, stack, pengalaman, dan pendidikan.
- `src/components/ProjectMedia.tsx`: screenshot proyek, termasuk halaman login web admin Unramart dari pemilik.
- `src/components/ProjectDialog.tsx`: detail singkat dan dua poin kontribusi per proyek.
- `src/components/Namecard.tsx`: lanyard FULLSTACK interaktif dengan foto kecil.
- `src/lib/lanyardPhysics.ts`: simulasi gerak pita; verifikasi melalui `node scripts/verify-lanyard.cjs`.
- `src/styles.css` dan `src/cv-update.css`: layout, warna, dan responsivitas.

Bagian proyek hanya menampilkan tujuan umum, peran, kontribusi ringkas, stack, serta screenshot. Tidak menyertakan source backend perusahaan, alur internal, kontrak API, skema database, atau detail transaksi. Data CV dan nomor telepon pribadi tidak disalin ke folder publik.

Foto asli dan versi transparan berada di `public/images/`. Sumber screenshot dicatat di `public/images/projects/sources.json`. Cuplikan kode backend dan panel engineering sebelumnya telah dikeluarkan dari proyek ini. `output/` berisi dokumentasi preview lokal dan diabaikan oleh Git.

## Interaksi

Hero dengan scroll parallax, foto tanpa bingkai, namecard yang dapat ditarik, manifesto, showcase proyek, filter, dialog detail, timeline pengalaman, accordion keahlian, dan kontak. Motion On/Off tersedia di footer; `prefers-reduced-motion` didukung. Mobile memakai daftar proyek dalam alur vertikal.

## Deploy Vercel

Gunakan preset Vite, build command `npm run build`, dan output directory `dist`. Halaman menggunakan navigasi anchor.

`vercel.json` menetapkan framework Vite, install `npm ci`, build `npm run build`, dan output `dist`. Tidak memerlukan environment variable. Jika mengimpor repository lama yang sebelumnya memakai Next.js, pastikan root directory tetap di root repository; konfigurasi sekarang memakai Vite. Hubungkan branch `main` di Vercel untuk deployment setiap push.
