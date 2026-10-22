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
public/
  brand/                Logo final PNG
  images/               Gambar hero hasil generasi
  logo-coret-coret.jpeg  Referensi logo asli
design-system/
  arthavera/MASTER.md    Arah dan token desain
docs/                   Rencana deployment dan catatan verifikasi
```

Konten utama tetap Server Components. FAQ menggunakan `details` sehingga berfungsi tanpa JavaScript tambahan. `ProductMotion` menangani scope, cleanup, ScrollTrigger, dan reduced motion untuk grafik saja.

## Deployment Cloudflare

**Status: rencana tersedia; belum deploy.** Konfigurasi saat ini memakai build Next.js biasa, belum static export Cloudflare Pages.

Rencana yang dipilih untuk kebutuhan company profile saat ini adalah **Cloudflare Pages dengan static export**. Tahap persiapan mencakup konfigurasi `output: "export"`, penyesuaian image loader, validasi folder `out`, Git integration, preview, domain, dan rollback.

Baca [rencana deployment Cloudflare](docs/cloudflare-deployment-plan.md) sebelum menerapkan perubahan. Dokumen tersebut membedakan pekerjaan yang sudah selesai dan langkah yang masih harus dijalankan.

## Verifikasi yang sudah dilakukan

- Build produksi, pemeriksaan TypeScript, dan ESLint lolos.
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
