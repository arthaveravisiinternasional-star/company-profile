# Deployment Cloudflare Workers

Diperbarui: 23 Oktober 2026. Jalur aktif sekarang Workers dengan OpenNext, mengikuti setup Cloudflare yang digunakan. Rencana awal Pages static export digantikan oleh konfigurasi ini. URL produksi dan custom domain belum diverifikasi.

## Konfigurasi repository

- `@opennextjs/cloudflare` 1.20.13 dan Wrangler 4.151.3 dikunci di package.json dan pnpm-lock.yaml.
- `wrangler.jsonc` menunjuk `.open-next/worker.js`, aset `.open-next/assets`, dan Worker bernama `company-profile`.
- `open-next.config.ts` memakai read-only Static Assets incremental cache dan cache interception untuk konten prerender yang tidak direvalidasi saat request.
- Cache Components dan Partial Prefetching dinonaktifkan karena situs ini tidak memerlukan PPR; cache interception OpenNext tidak mendukung PPR.
- `images.unoptimized: true` menyajikan gambar lokal langsung tanpa binding Cloudflare Images. Ukuran transfer gambar asli perlu diperhatikan saat audit performa berikutnya.
- Tidak ada resource R2, D1, Durable Objects, secret aplikasi, atau domain yang dibuat oleh perubahan ini.
- Output `.open-next` dan state `.wrangler` diabaikan Git serta ESLint. Immutable Next.js assets memakai public/_headers.

## Mengapa migrasi otomatis gagal

Instalasi Wrangler di root repository sebelumnya diperbaiki dengan izin `esbuild` dan `workerd` pada `pnpm-workspace.yaml`. Log berikutnya menunjukkan OpenNext diinstal melalui cache `pnpm dlx` yang terpisah, sehingga izin repository tidak mencakup proses tersebut.

Solusinya adalah menyimpan dependency dan konfigurasi OpenNext terlebih dahulu, lalu memakai perintah lokal. Tidak perlu menjalankan `@opennextjs/cloudflare migrate` pada setiap deployment. Pemeriksaan dependency pnpm tetap aktif.

## Verifikasi sebelum deploy

Jalankan pada Linux/WSL atau CI Linux, dengan Node 24.15.0 dan pnpm 12.4.2:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm run build:cloudflare
pnpm exec wrangler deploy --dry-run
```

Dry run tidak menerbitkan Worker. Periksa keberadaan `.open-next/worker.js`, aset halaman, font, logo, dan hero. Periksa ukuran gzip Worker terhadap batas plan akun sebelum menerbitkannya.

Preview lokal memakai `pnpm preview`. Periksa halaman utama, HTTP 404, aset, FAQ, navigasi anchor, serta viewport HP. OpenNext mendokumentasikan keterbatasan dukungan Windows; pada pemeriksaan awal Windows, Next.js build dan TypeScript lolos tetapi tahap penyalinan symbolic link OpenNext gagal dengan EPERM. Gunakan Linux/WSL untuk bundling.

## Hasil verifikasi lokal, 23 Oktober 2026

- `pnpm lint` dan `pnpm install --frozen-lockfile` pada workspace Windows lolos.
- Instalasi terkunci pada salinan bersih Ubuntu 22.04/WSL dengan Node 24.15.0 dan pnpm 12.4.2 lolos, termasuk skrip esbuild/workerd.
- `pnpm run build:cloudflare` pada Linux lolos: Next.js, TypeScript, prerender, dan bundling OpenNext selesai.
- `pnpm exec wrangler deploy --dry-run` lolos, dengan Worker gzip 912.46 KiB. Tidak ada Worker yang diterbitkan oleh dry run.
- Preview OpenNext lokal berhasil mengisi cache Static Assets. Pemeriksaan HTTP berbasis assertion lolos untuk halaman utama 200, halaman hilang 404, konten perusahaan/Pondavo/FAQ, 10 aset font/CSS/JavaScript dengan header immutable, logo, dan hero.
- HTML tidak mengirim request ke `/_next/image`. Server preview dihentikan setelah pemeriksaan.
- Pemeriksaan kali ini mencakup build dan HTTP runtime lokal; URL produksi dan interaksi browser pada domain produksi belum diverifikasi.

## Pengaturan Cloudflare Workers Builds

| Pengaturan | Nilai |
| --- | --- |
| Repository | arthaveravisiinternasional-star/company-profile |
| Production branch | main |
| Project / Worker name | company-profile |
| Root directory | Root repository |
| Build command | pnpm run build:cloudflare |
| Deploy command | pnpm run deploy |
| Non-production / Preview command | pnpm run upload |
| NODE_VERSION | 24.15.0 |
| PNPM_VERSION | 12.4.2 |

Biarkan instalasi dependency bawaan Workers Builds aktif. Commit lockfile dan pnpm-workspace.yaml ikut digunakan. Jangan memakai preset Pages atau output folder `out` untuk konfigurasi Workers ini.

Perintah deploy dan upload mengandalkan build command yang sudah menghasilkan artefak pada job yang sama. `pnpm run upload` menggunakan OpenNext upload / Wrangler versions upload untuk membuat versi tanpa mempromosikannya ke produksi. Aktifkan Version Preview URLs jika membutuhkan URL preview versi.

Jika nama Worker di dashboard berbeda, sesuaikan `name` dan service `WORKER_SELF_REFERENCE` di wrangler.jsonc bersamaan sebelum deploy.

## Produksi dan domain

1. Push commit terbaru dan pastikan pengaturan Build/Deploy di atas dipakai.
2. Tinjau build dan versi preview jika tersedia sebelum promosi produksi.
3. Setelah deployment sukses, buka URL aktual dari dashboard dan periksa halaman, font, gambar, FAQ, serta navigasi HP.
4. Catat URL dan SHA commit yang benar-benar terdeploy. Jangan menebak URL aktif.
5. Tambahkan custom domain setelah nama domain diberikan dan DNS/sertifikat tersedia. Sesuaikan metadataBase/canonical dengan domain final.

## Rollback

Gunakan deployment Worker sebelumnya yang sukses melalui dashboard Workers. Verifikasi halaman utama, aset, FAQ, dan HTTPS. Selaraskan source dengan commit revert lalu deploy ulang; jangan force push. Pada deployment pertama belum ada baseline sukses untuk rollback.

## Referensi resmi

- [Setup OpenNext](https://opennext.js.org/cloudflare/get-started)
- [Cache Static Assets untuk situs SSG](https://opennext.js.org/cloudflare/caching)
- [Dukungan Next.js dan Windows](https://opennext.js.org/cloudflare)
- [OpenNext pada Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)
- [Build dependency pnpm](https://github.com/pnpm/pnpm/blob/main/pnpm/docs/settings/build.md)
