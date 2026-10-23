import Image from "next/image";
import { ProductMotion } from "./product-motion";
import { ProductVideo } from "./product-video";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">{diagonal ? <path d="M6 18 18 6M6 6h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}</svg>;
}


function Brand() {
  return <a className="brand" href="#beranda" aria-label="Arthavera Visi Internasional, kembali ke beranda"><span className="brand-symbol" aria-hidden="true"><Image src="/brand/arthavera-avi.png" alt="" width={1774} height={887} sizes="160px" /></span><span className="brand-name">Arthavera<span>Visi Internasional</span></span></a>;
}

function PondavoMark() {
  return <svg className="pondavo-mark" width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M10 29V11h10a9 9 0 1 1 0 18H10Z" fill="currentColor" /><path d="M17 29V18h6a5.5 5.5 0 0 1 0 11h-6Z" fill="var(--mint)" /></svg>;
}

function ProductIllustration() {
  return <figure className="product-preview">
    <div className="visual-orbit orbit-one" aria-hidden="true" /><div className="visual-orbit orbit-two" aria-hidden="true" />
    <div className="demo-window" aria-hidden="true">
      <div className="demo-toolbar"><span className="demo-brand"><PondavoMark />pondavo</span><span className="demo-avatar">P</span></div>
      <div className="demo-greeting">RUANG UNTUK LEBIH PAHAM</div><div className="demo-title">Keuanganmu,<br />lebih terarah.</div>
      <div className="balance-card">
        <div className="balance-label">Ringkasan keuangan<Arrow diagonal /></div>
        <div className="balance-amount">Rp8.450.000<span>DATA CONTOH</span></div>
        <svg className="balance-chart" viewBox="0 0 360 100" fill="none"><path d="M0 95H360M0 50H360M0 5H360" stroke="currentColor" strokeOpacity=".12" strokeDasharray="3 6" /><path className="balance-trend" d="m0 89 30-9 30 4 30-23 30 8 30-19 30 4 30-22 30 9 30-19 30 2 30-18 30 3" stroke="var(--lime)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><circle className="balance-dot" cx="360" cy="9" r="5" fill="var(--lime)" /></svg>
        <div className="chart-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></div>
      </div>
      <div className="demo-summary"><span><span className="summary-icon incoming"><Arrow diagonal /></span> Pemasukan<strong>Rp12.000.000</strong></span><span><span className="summary-icon out"><Arrow diagonal /></span> Pengeluaran<strong>Rp3.550.000</strong></span></div>
    </div>
    <figcaption><span className="status-dot" />Ilustrasi konsep Pondavo · Data contoh</figcaption>
  </figure>;
}

const principles = [
  { title: "Berawal dari kebutuhan.", description: "Kami memulai dari hal yang dekat: kebutuhan sehari-hari yang dapat dibuat lebih sederhana melalui teknologi." },
  { title: "Dibangun dengan tujuan.", description: "Setiap ide kami arahkan pada kegunaan yang jelas. Bukan sekadar hadir, tetapi memberi arti bagi penggunanya." },
  { title: "Bertumbuh, bersama.", description: "Kami percaya produk yang baik terus berkembang, dengan mendengarkan dan belajar dari orang yang menggunakannya." },
];

export default function Home() {
  return <>
    <a className="skip-link" href="#konten">Langsung ke konten</a>
    <header className="site-header" id="beranda"><div className="shell header-inner">
      <Brand />
      <nav aria-label="Navigasi utama"><a href="#tentang">Tentang kami</a><a href="#pendekatan">Pendekatan</a><a href="#pondavo">Produk <span className="nav-dot" /></a></nav>
      <a className="button button-small button-outline" href="#pondavo">Kenali Pondavo <Arrow diagonal /></a>
    </div></header>
    <main id="konten">
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-art" aria-hidden="true"><Image src="/images/arthavera-connected-world.png" alt="" fill sizes="100vw" preload /><div className="hero-shade" /></div>
        <div className="shell hero">
          <div className="hero-copy">
            <h1 id="hero-heading">Teknologi untuk<br />masa depan<br /><span className="text-accent">yang lebih baik.</span></h1>
            <p className="hero-description">Dari ide menjadi dampak. Kami membangun produk digital yang membantu kehidupan bergerak maju, dimulai dari hal yang dekat dengan Anda.</p>
            <div className="hero-actions"><a className="button button-primary" href="#pondavo">Jelajahi produk kami <Arrow /></a><a className="hero-about" href="#tentang">Tentang Arthavera <Arrow diagonal /></a></div>
          </div>
          <div className="hero-bottom"><span className="hero-manifesto">BUILD. INNOVATE. CONNECT.</span><a className="hero-product-link" href="#pondavo"><span className="status-dot" /><span>Kenalkan, Pondavo</span><span className="hero-product-status">COMING SOON</span><Arrow diagonal /></a></div>
        </div>
      </section>
      <section className="shell about section-space" id="tentang" aria-labelledby="about-heading">
        <div className="about-content"><h2 id="about-heading">Visi besar.<br />Dimulai dari hal<br />yang <span className="text-accent">dekat.</span></h2>
          <div className="about-text"><p className="large-copy">Teknologi terasa berarti ketika membuat kehidupan sedikit lebih baik.</p><p>PT Arthavera Visi Internasional mengembangkan produk digital dengan semangat tersebut. Kami ingin menjembatani ide dan kebutuhan nyata melalui pengalaman yang sederhana, relevan, dan mudah dipahami.</p><p>Langkah awal kami adalah Pondavo: produk pencatatan keuangan yang sedang kami bangun untuk membantu Anda lebih mengenali keuangan sehari-hari.</p><a className="text-link" href="#pendekatan">Kenali cara kami berpikir <Arrow diagonal /></a></div>
        </div>
      </section>
      <section className="principles-section" id="pendekatan" aria-labelledby="principles-heading"><div className="shell section-space">
        <div className="section-heading"><div><h2 id="principles-heading">Tujuan jelas.<br />Langkah <span className="text-accent">bermakna.</span></h2></div><p className="section-intro">Prinsip sederhana yang menjadi<br className="desktop-break" /> arah di balik setiap ide kami.</p></div>
        <div className="principles-grid">{principles.map((principle) => <article className="principle" key={principle.title}><h3>{principle.title}</h3><p>{principle.description}</p></article>)}</div>
      </div></section>
      <section className="shell product-section section-space" id="pondavo" aria-labelledby="product-heading">
        <div className="product-card">
          <div className="product-copy"><div className="product-identity"><div className="product-wordmark"><PondavoMark />pondavo</div><span className="coming-soon"><span className="status-dot" />COMING SOON</span></div><h2 id="product-heading">Lebih kenal uangmu.<br />Lebih tenang<br />menjalani <span className="text-accent">harimu.</span></h2><p>Pondavo adalah aplikasi pencatatan keuangan yang sedang kami kembangkan. Berawal dari satu tujuan: membantu Anda memahami ke mana uang pergi, agar langkah berikutnya lebih terarah.</p><a className="button button-light" href="#kabar">Kabar pengembangan <Arrow diagonal /></a><span className="product-category">FINANCIAL TRACKING · OLEH ARTHAVERA</span></div>
          <ProductMotion><ProductIllustration /></ProductMotion>
        </div>
        <ProductVideo />
      </section>
      <section className="shell updates section-space" id="kabar" aria-labelledby="updates-heading">
        <div className="updates-intro"><h2 id="updates-heading">Hal baik<br />sedang <span className="text-accent">disiapkan.</span></h2><p>Kami sedang membangun Pondavo dengan penuh perhatian. Kenali perjalanan awalnya di sini.</p><span className="development-status"><span className="status-dot" />Dalam pengembangan</span></div>
        <div className="faq"><details open><summary>Apa itu Pondavo?<svg className="faq-chevron" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6.5 8 10.5 12 6.5" /></svg></summary><div className="faq-panel"><p>Pondavo adalah produk financial tracking dari PT Arthavera Visi Internasional yang berfokus pada pencatatan keuangan sehari-hari. Saat ini Pondavo masih dalam pengembangan.</p></div></details><details><summary>Kapan Pondavo bisa digunakan?<svg className="faq-chevron" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6.5 8 10.5 12 6.5" /></svg></summary><div className="faq-panel"><p>Tanggal peluncuran belum diumumkan. Informasi ketersediaan Pondavo akan kami perbarui di halaman ini saat sudah siap.</p></div></details><details><summary>Apakah tampilan di atas sudah final?<svg className="faq-chevron" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6.5 8 10.5 12 6.5" /></svg></summary><div className="faq-panel"><p>Belum. Tampilan dan angka di halaman ini merupakan ilustrasi konsep dengan data contoh. Desain serta cakupan produk dapat berkembang selama proses pengembangan.</p></div></details></div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell"><div className="footer-top"><div><Brand /><p>Ide yang berarti.<br />Untuk keseharian yang lebih baik.</p></div><div className="footer-links"><a href="#tentang">Tentang kami</a><a href="#pendekatan">Pendekatan</a><a href="#pondavo">Pondavo <Arrow diagonal /></a></div><a className="back-top" href="#beranda" aria-label="Kembali ke atas"><Arrow diagonal /></a></div><div className="footer-bottom"><span>© 2026 PT Arthavera Visi Internasional</span><span>Dibangun dengan tujuan. Tumbuh dengan makna.</span></div><div className="footer-wordmark" aria-hidden="true">arthavera<span>.</span></div></div></footer>
  </>;
}
