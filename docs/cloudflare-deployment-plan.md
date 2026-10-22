# Rencana deployment Cloudflare

Tanggal: 22 Oktober 2026. Status: rencana saja; belum mengubah konfigurasi runtime, membuat proyek Cloudflare, menghubungkan domain, atau menjalankan deployment.

## Keputusan

Gunakan **Cloudflare Pages dengan Next.js static export** untuk company profile saat ini.

Aplikasi hanya berisi konten perusahaan, ilustrasi produk, FAQ, dan animasi klien. Tidak ada Server Actions, autentikasi, API aplikasi, atau akses database saat request. Karena itu hasil HTML/CSS/JS statis cukup untuk kebutuhan sekarang. Ini merupakan keputusan berdasarkan kondisi kode, bukan klaim bahwa semua aplikasi Next.js dapat diekspor statis.

Cloudflare mendokumentasikan jalur static export di Pages. Untuk aplikasi Next.js di Workers, rekomendasi Cloudflare saat ini adalah vinext; dokumentasinya menyebut status beta dan pemeriksaan kompatibilitas. Migrasi framework tidak diperlukan untuk rencana website statis ini. Jika kebutuhan backend muncul, evaluasi Workers secara terpisah.

## Kondisi yang sudah tersedia

- Source Next.js, React, Tailwind, TypeScript, dan GSAP.
- pnpm-lock.yaml dan packageManager pnpm@12.4.2.
- Build Next.js biasa, lint, serta pemeriksaan responsif sudah lolos.
- Repositori tujuan: https://github.com/arthaveravisiinternasional-star/company-profile
- Konten dan aset tersimpan di repository, tanpa ketergantungan file lokal di luar proyek untuk build.

Build statis yang sukses, proyek Pages, koneksi GitHub–Cloudflare, URL produksi, dan custom domain **belum tersedia**.

## Tahap 1 — Siapkan static export dalam perubahan terpisah

1. Buat branch persiapan deployment dari main.
2. Sesuaikan next.config.ts:
   - Tambahkan output: "export".
   - Hapus konfigurasi cacheComponents: true dan partialPrefetching: true dari jalur static export; pertahankan aturan Tailwind/Turbopack yang dibutuhkan.
   - Gunakan images.unoptimized: true sebagai jalur awal yang tidak membutuhkan server image optimizer. Alternatifnya adalah custom loader yang benar-benar disiapkan.
3. Optimalkan file hero/logo sebelum produksi jika image optimization runtime dimatikan. Tetapkan dimensi dan preload hero yang sudah ada; periksa ukuran transfer nyata.
4. Jangan menambahkan adapter SSR atau endpoint API untuk website statis ini.
5. Tambahkan skrip preview statis hanya jika dibutuhkan. Setelah output export aktif, gunakan server statis untuk out; jangan menganggap pnpm start sebagai preview static export.
6. Perbarui README sesuai konfigurasi yang benar-benar diterapkan.

next/image dengan loader default memerlukan layanan optimasi saat request; itu tidak ikut di folder ekspor. Mengaktifkan output export saja belum cukup.

## Tahap 2 — Verifikasi artefak

Jalankan pada lingkungan bersih dengan versi Node/pnpm yang sama:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm build
```

Syarat lulus:

- Folder out berisi index.html, 404.html, aset _next, font, logo, dan gambar yang diperlukan.
- Tidak ada request ke endpoint optimasi /_next/image yang tidak tersedia di static hosting.
- Halaman bisa dibuka melalui server statis, bukan hanya next dev.
- Hero, logo, FAQ, navigasi anchor, metadata, dan ikon termuat.
- Viewport 320–430px, tablet, desktop, serta landscape tidak overflow.
- Reduced motion berfungsi dan konten tetap terlihat jika JavaScript gagal/dimatikan.
- Lakukan audit Lighthouse dan periksa gambar hero, LCP, CLS, serta navigasi keyboard; tetapkan perbaikan berdasarkan hasil nyata.

Jangan menghubungkan branch produksi sebelum artefak statis ini lolos.

## Tahap 3 — Hubungkan GitHub dan Cloudflare Pages

Akses yang diperlukan: akun Cloudflare dengan izin membuat Pages project, akses repository GitHub ini, dan akses pengelolaan domain jika memakai custom domain.

Buat Pages project dari Git repository dan gunakan pengaturan berikut setelah tahap 1–2 selesai:

| Pengaturan | Nilai rencana |
| --- | --- |
| Repository | arthaveravisiinternasional-star/company-profile |
| Production branch | main |
| Root directory | Root repository |
| Framework preset | Next.js (Static HTML Export) |
| Build command | pnpm install --frozen-lockfile && pnpm build |
| Build output | out |
| NODE_VERSION | 24.15.0 |
| PNPM_VERSION | 12.4.2 |
| SKIP_DEPENDENCY_INSTALL | 1 |

SKIP_DEPENDENCY_INSTALL=1 membuat proses instalasi pada build command di atas menjadi satu-satunya instalasi. Pin versi yang sudah diuji; periksa kembali ketersediaannya ketika setup dilakukan. Font Google perlu dapat diunduh pada build pertama.

Batasi akses GitHub integration ke repository yang dibutuhkan. Untuk konfigurasi website saat ini tidak ada secret aplikasi yang perlu diisi. Jika nantinya perlu secret, gunakan fasilitas Cloudflare dan jangan commit nilainya.

Simpan nilai nonrahasia yang disepakati dalam konfigurasi deployment yang dapat direview. Account/project ID dan domain baru diisi setelah tersedia; jangan mengarang nilainya.

## Tahap 4 — Preview dan produksi

1. Deploy branch persiapan sebagai preview terlebih dahulu.
2. Verifikasi URL preview Pages, status HTTP halaman utama/404, semua aset, metadata, dan interaksi.
3. Uji Chrome Android dan Safari iOS pada perangkat fisik, selain simulasi viewport.
4. Tinjau URL preview sebelum merge ke main. Merge/push main akan memicu deploy produksi jika Git integration sudah aktif.
5. Setelah produksi sukses, catat URL aktual dan commit SHA pada dokumentasi. Jangan menulis URL tebakan sebagai situs aktif.

Nama subdomain Pages bergantung pada project yang tersedia. Domain perusahaan belum diberikan dan tidak diasumsikan.

## Tahap 5 — Domain dan operasional

- Tambahkan custom domain dari pengaturan Pages setelah domain dikonfirmasi.
- Ikuti record DNS yang diminta Cloudflare, tunggu sertifikat aktif, lalu periksa HTTPS.
- Tentukan domain kanonis serta perilaku www/apex; tambahkan metadataBase/canonical menggunakan domain final.
- Verifikasi redirect hanya setelah target domain dan sertifikat bekerja.
- Aktifkan pemantauan ketersediaan sederhana dan tinjau kegagalan build.
- Gunakan PR/preview untuk perubahan berikutnya; main tetap branch produksi.

## Rollback

Jika deployment baru bermasalah, rollback ke deployment produksi sebelumnya yang sukses melalui Cloudflare Pages. Setelah itu verifikasi halaman utama, logo/gambar, FAQ, dan domain.

Selaraskan source melalui commit revert pada perubahan yang bermasalah lalu deploy ulang. Jangan force push untuk rollback. Pada deployment pertama belum ada versi sebelumnya; hentikan promosi atau perbaiki di preview sampai ada baseline produksi yang terverifikasi.

## Batas pekerjaan saat ini

README dan rencana ini dipersiapkan untuk dipush ke GitHub. Tidak ada akun Cloudflare yang diakses, biaya/plan yang diubah, domain yang diarahkan, maupun produksi yang diterbitkan pada tahap perencanaan.

## Referensi resmi

- [Static Next.js di Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Versi Node/pnpm dan pengaturan instalasi build](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Static exports Next.js](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js pada Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [Rollback Pages](https://developers.cloudflare.com/pages/configuration/rollbacks/)
