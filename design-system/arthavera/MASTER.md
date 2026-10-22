# Arthavera design system

## Context and source

PT Arthavera Visi Internasional company profile. Indonesian language. Pondavo is a financial tracking product in development. Do not invent release dates, licensing, customers, company premises, testimonials, or finalized product capabilities.

UI/UX Pro Max is installed at `.agents/skills/ui-ux-pro-max`. Its Minimalism & Swiss Style guidance informed the structure, semantic color tokens, keyboard accessibility, and responsive layout. The user's subsequently supplied brand references replace the initial warm green direction: use the AVI identity, carbon black, electric blue, Sora headings, and Inter body text.

## Brand

- Primary monogram: `public/brand/arthavera-avi.png`.
- Original sketch: `public/logo-coret-coret.jpeg`, preserved.
- Hero artwork: `public/images/arthavera-connected-world.png`.
- Final assets were generated with built-in Imagegen. Prompts and limitations are in `docs/image-prompts.md`.
- Company name: PT Arthavera Visi Internasional.
- Pondavo monogram is an illustrative concept; do not imply that product design is final.

## Tokens

- Background: #0b0f14
- Foreground: #f5f7fb
- Muted text: #a3adbc
- Primary button: #0066ff with white text
- Text accent: #5595ff
- Deep blue: #0a1e3b
- Surface: #10161f
- Border: #27303c
- Heading font: Sora, weight 500/600
- Body font: Inter
- Content width: 1280px maximum; 20px mobile gutters
- Section spacing: 104px desktop, 64px mobile
- Interactive transitions: 200ms; disabled under reduced motion

## Structure

Header, generated Earth hero, company story, principles, Pondavo coming-soon feature, launch FAQ, footer. Product visuals display sample-data disclaimers. Use native anchor navigation and FAQ disclosures, visible keyboard focus, skip link, semantic landmarks, and responsive layouts. No unconnected forms or invented contact addresses. Generated imagery is conceptual, not evidence of company offices.

## Perapian berikutnya

Arah disetujui pengguna: tenang dan premium. Hindari label heading dan nomor dekoratif; gunakan hierarki tipografi dan komposisi editorial. Body utama ponsel 16px, tracking heading tidak lebih rapat dari -0.04em. Gunakan token gerakan di globals.css. Satu timeline GSAP pada diagram produk, sekali jalan; tidak ada pinning, loop, atau penghalang navigasi. FAQ menggunakan grid native details dan fallback instan pada browser lama. Reduced motion mempertahankan konten dan umpan balik warna. Lihat docs/design-polish.md.
