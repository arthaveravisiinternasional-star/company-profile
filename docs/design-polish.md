# Penyempurnaan antarmuka Arthavera

Arah yang disepakati: tenang dan premium, gerakan singkat, fokus pada produk. Identitas hitam–biru, logo AVI, gambar bumi, fakta perusahaan, dan status Pondavo coming soon dipertahankan.

## Panduan yang diterapkan

- Impeccable: hierarki tampilan, pengurangan label dekoratif, komposisi editorial, batas tracking, dan audit mekanis.
- Transitions.dev: token durasi/easing dan accordion grid, diadaptasi ke elemen native details dengan fallback instan pada browser lama.
- GSAP Skills resmi: useGSAP, timeline, ScrollTrigger sekali jalan, scope lokal, cleanup saat unmount, dan gsap.matchMedia untuk reduced motion.
- Make Interfaces Feel Better: text-wrap balance/pretty, angka tabular, penyelarasan optis tombol, hover/pressed/focus, serta stroke ikon yang konsisten.

Skill tambahan disimpan di .agents/skills dan tersedia pada giliran berikutnya.

## Perubahan

| Area | Sebelumnya | Hasil |
| --- | --- | --- |
| Hero dan bagian halaman | Banyak label kecil dan nomor dekoratif | Judul memimpin; label dan nomor tanpa fungsi dihapus |
| Prinsip perusahaan | Tiga kolom seragam dengan simbol dekoratif | Susunan editorial dengan baris teks yang mudah dibaca |
| Tipografi | Beberapa teks inti 13–14px dan tracking terlalu rapat | Body utama 16px, heading balance, paragraf pretty, tracking dibatasi |
| Tombol | Hover sederhana, tanpa respons tekan | Token gerakan, padding optis, fokus jelas, pressed scale 0.96 ketika motion diizinkan |
| Grafik Pondavo | Diagram statis | Urutan garis, titik akhir, lalu ringkasan; sekali ketika produk terlihat |
| FAQ | Buka-tutup instan | Grid 0fr/1fr dan flip chevron dengan semantik details native |
| Reduced motion | Semua transisi dimatikan | Gerakan spasial dilewati; umpan balik warna tetap singkat |

## Rencana gerakan yang diterapkan

Momen utama hanya pada diagram Pondavo: garis keuangan ditelusuri, titik akhir muncul, kemudian ringkasan ditegaskan. Total sekitar 840ms. Tidak ada pinning, scroll hijacking, loop, animasi setiap section, atau animasi penghitung saldo. Angka tetap data contoh. Konten terlihat tanpa JavaScript.

FAQ menggunakan 250ms untuk membuka dan 150ms untuk menutup. Warna hover dan pressed menggunakan 150ms. Seluruh animasi GSAP terbatas pada komponen ProductMotion; konten halaman utama tetap Server Component.

## Verifikasi

- Build produksi dan TypeScript lolos.
- ESLint lolos pada pemeriksaan akhir setelah perbaikan CSS.
- Pemeriksaan browser pada lebar 320, 375, 768, 1024, dan 1440px: tidak ada overflow horizontal, gambar rusak, atau anchor yang kehilangan target.
- Body utama terbaca 16px pada ponsel, dan 15px pada tablet.
- FAQ dibuka menggunakan Enter; jawaban tampil dan state expanded diumumkan.
- Konsol browser tidak mencatat error/warning.
- Reduced motion aktif pada browser pengujian; grafik tetap terlihat tanpa style animasi.
- Jalur GSAP tanpa reduced motion diperiksa pada kode dan build; belum ditinjau visual pada perangkat dengan preferensi itu.
- Detector Impeccable dijalankan sekali dan melaporkan transisi height FAQ. Temuan diperbaiki menjadi grid-template-rows, mengikuti Transitions.dev.
- Pengambilan screenshot pada pemeriksaan awal gagal. Pemeriksaan HP berikutnya berhasil menyimpan docs/mobile-hero.jpg, docs/mobile-product.jpg, dan docs/mobile-faq.jpg; lihat docs/mobile-check.md. docs/website-preview.jpg tetap merupakan tampilan sebelum penyempurnaan.
- Belum deploy dan belum menjalankan Lighthouse.

## Pilihan yang sengaja tidak dipakai

Pinning dan parallax akan memperbesar gerakan tanpa membantu pengenalan produk. Modal/dropdown baru tidak dibutuhkan alur halaman ini. Bounce, animasi angka keuangan, dan reveal berulang akan mengganggu arah tenang yang disepakati.

## Sumber

https://github.com/pbakaus/impeccable
https://transitions.dev/skill.html
https://github.com/greensock/gsap-skills
https://github.com/jakubkrehel/make-interfaces-feel-better
