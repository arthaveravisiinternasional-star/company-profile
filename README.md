# PT Arthavera Visi Internasional

Website company profile PT Arthavera Visi Internasional, dengan pengantar **Pondavo**, produk pencatatan keuangan yang masih **coming soon**.

Identitas visual memakai monogram AVI, palet hitam–biru elektrik, serta tipografi Sora dan Inter.

## Preview mobile

<img src="docs/mobile-hero.jpg" alt="Tampilan halaman utama Arthavera pada layar HP" width="320" />

[Showcase Pondavo](docs/mobile-product.jpg) · [FAQ mobile](docs/mobile-faq.jpg)

## Fitur

- Profil perusahaan dan prinsip pengembangan produk.
- Showcase Pondavo dengan status pengembangan dan data contoh yang diberi label.
- Layout responsif, navigasi anchor, dan FAQ native yang dapat dioperasikan dengan keyboard.
- Animasi grafik GSAP sekali jalan; preferensi reduced motion perangkat dihormati.
- Video sekilas Pondavo (23 detik, tanpa audio) di bawah kartu produk: berputar otomatis saat terlihat, berhenti saat keluar layar, punya tombol jeda/putar, dan menunggu tombol putar bila reduced motion aktif.
- Metadata Open Graph, bahasa Indonesia, dan gambar melalui `next/image`.

Pondavo belum diluncurkan. Tampilan produk merupakan ilustrasi konsep, bukan antarmuka final. Website belum memiliki akun, backend pencatatan keuangan, formulir waitlist, atau pengiriman email.

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | Next.js 16.4.2, App Router |
| UI | React 19.3, TypeScript 5 |
| Styling | Tailwind CSS 4.3, CSS dengan semantic tokens |
| Animasi | GSAP 3.15, @gsap/react 2.1 |
| Package manager | pnpm 12.4.2 |
| Font | Sora dan Inter melalui next/font |

## Menjalankan lokal

Gunakan Node.js 24.x dan pnpm 12.4.2. Proyek telah dibangun lokal menggunakan Node.js 24.15.0.

```bash
git clone https://github.com/arthaveravisiinternasional-star/company-profile.git
cd company-profile
pnpm install --frozen-lockfile
pnpm dev
```

Buka [localhost:3000](http://localhost:3000).

## Pemeriksaan dan build

```bash
pnpm lint
pnpm build
pnpm start
```

`pnpm build` juga memeriksa TypeScript. Jika ingin menjalankan pemeriksaan tipe terpisah setelah instalasi baru:

```bash
pnpm exec next typegen
pnpm exec tsc --noEmit
```

Font diunduh dari Google Fonts saat build, lalu disajikan dari domain website sendiri. Build pertama memerlukan akses jaringan. Konfigurasi saat ini belum membutuhkan environment variable aplikasi.

## Struktur proyek

```text
src/app/
  page.tsx              Konten halaman dan ilustrasi produk
  layout.tsx            Root layout, font, metadata, dan favicon
  globals.css           Tema, layout responsif, dan transisi FAQ
  product-motion.tsx    Batas Client Component untuk animasi GSAP
  product-video.tsx     Client Component video Pondavo (putar saat terlihat, tombol jeda)
public/
  brand/                Logo final PNG
  images/               Gambar hero hasil generasi
  videos/               Video sekilas Pondavo (WebM, MP4) dan poster
  logo-coret-coret.jpeg  Referensi logo asli
design-system/
  arthavera/MASTER.md    Arah dan token desain
docs/                   Rencana deployment dan catatan verifikasi
```

Konten utama tetap Server Components. FAQ menggunakan `details` sehingga berfungsi tanpa JavaScript tambahan. `ProductMotion` menangani scope, cleanup, ScrollTrigger, dan reduced motion untuk grafik saja.

Video Pondavo dirender dari proyek Remotion `walet-portfolio-video` (komposisi `ArthaveraPondavo`, `npm run render:arthavera` dan `render:arthavera:webm`), lalu trek audionya dibuang karena video selalu muted. Video memakai `preload="none"` sehingga hanya poster yang diunduh sampai section terlihat. Render WebM wajib memakai `--color-space=bt709`: WebM VP9 full range dari Remotion gagal didekode hardware Chrome (`PIPELINE_ERROR_DECODE`) dan berhenti di frame pertama.

## Deployment Cloudflare Workers

Konfigurasi deployment sekarang memakai **Workers dengan OpenNext**, mengikuti jalur setup Cloudflare yang sedang digunakan. Dependency OpenNext dan Wrangler dikunci di repository; build tidak memerlukan migrasi otomatis atau instalasi melalui `pnpm dlx`.

Pengaturan Workers Builds:

| Pengaturan | Nilai |
| --- | --- |
| Project / Worker name | company-profile |
| Root directory | Root repository |
| Build command | pnpm run build:cloudflare |
| Deploy command | pnpm run deploy |
| Non-production / Preview command | pnpm run upload |
| Node.js | 24.15.0 |
| pnpm | 12.4.2 |

`build:cloudflare` menjalankan build Next.js lalu menghasilkan `.open-next/worker.js` beserta aset. `deploy` dan `upload` memerlukan artefak tersebut; keduanya tidak menjalankan build ulang. `upload` mengunggah versi tanpa mempromosikannya ke produksi. Aktifkan Version Preview URLs pada Worker jika ingin membuka URL versi tersebut.

Untuk preview lokal pada Linux/WSL:

```bash
pnpm install --frozen-lockfile
pnpm preview
```

Konfigurasi memakai cache hasil prerender dari Workers Static Assets. Konten berubah melalui build baru; runtime revalidation tidak diaktifkan. Tidak ada binding R2, D1, Durable Objects, atau Cloudflare Images yang diperlukan. Gambar lokal disajikan langsung dengan `images.unoptimized`; layanan optimasi gambar saat request tidak diperlukan.

Error sebelumnya berasal dari instalasi OpenNext dalam cache `pnpm dlx`, yang terpisah dari izin `allowBuilds` repository. Jalur sekarang menggunakan dependency lokal dengan izin spesifik untuk `esbuild` dan `workerd`. Peringatan deprecated ESLint bukan penyebab kegagalan tersebut.

Baca [panduan deployment Cloudflare](docs/cloudflare-deployment-plan.md) untuk verifikasi, batasan Windows, dan rollback. Status URL produksi belum diverifikasi.

## Verifikasi yang sudah dilakukan

- Build produksi, pemeriksaan TypeScript, dan ESLint lolos.
- Instalasi terkunci dan build OpenNext pada salinan bersih Ubuntu 22.04/WSL lolos.
- Dry run Wrangler lolos; Worker gzip 912.46 KiB. Preview lokal mengembalikan HTTP 200 untuk halaman utama, 10 aset immutable, logo, dan hero; halaman hilang mengembalikan HTTP 404.
- Viewport HP 320, 360, 375, 390, dan 430px serta landscape 844 × 390px diperiksa.
- Tidak ditemukan scroll horizontal, teks terpotong, gambar rusak, atau target navigasi yang hilang.
- Area interaksi utama minimal 44 × 44px; teks utama HP 16px.
- Navigasi produk serta buka-tutup FAQ diperiksa.
- Preferensi reduced motion aktif pada browser pemeriksaan dan dihormati.

Pengujian perangkat fisik iOS/Android, Lighthouse, dan deployment produksi belum dilakukan. Jalur animasi penuh tanpa reduced motion belum ditinjau visual.

[Hasil pemeriksaan HP](docs/mobile-check.md) · [Penyempurnaan antarmuka](docs/design-polish.md)

## Aset dan panduan desain

- [Logo AVI final](public/brand/arthavera-avi.png): PNG berlatar hitam; belum berupa master vektor.
- [Visual hero](public/images/arthavera-connected-world.png): gambar konseptual, bukan foto kantor perusahaan.
- [Prompt generasi aset](docs/image-prompts.md).
- [Design system](design-system/arthavera/MASTER.md).

Panduan yang digunakan: [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Impeccable](https://github.com/pbakaus/impeccable), [Transitions.dev](https://transitions.dev/skill.html), [GSAP Skills](https://github.com/greensock/gsap-skills), dan [Make Interfaces Feel Better](https://github.com/jakubkrehel/make-interfaces-feel-better).

Instalasi skill di `.agents/skills` merupakan alat bantu lokal dan tidak disertakan dalam repositori. Skill tidak diperlukan untuk menjalankan atau membangun website.
