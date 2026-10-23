"use client";

import { useEffect, useRef, useState } from "react";

export function ProductVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    // Putar otomatis hanya saat terlihat, supaya file tidak diunduh sebelum section dibuka.
    // Dengan reduced motion, video menunggu tombol putar.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // isIntersecting tetap true saat rasio turun di bawah threshold, jadi pakai rasionya.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) element.pause();
      else if (!pausedByUser.current && !reducedMotion.matches) element.play().catch(() => {});
    }, { threshold: [0, 0.35] });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const element = video.current;
    if (!element) return;
    pausedByUser.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  }

  return <figure className="product-video">
    <video ref={video} muted loop playsInline preload="none" poster="/videos/pondavo-sekilas-poster.jpg" width={1920} height={1080}
      aria-label="Video sekilas Pondavo: perkenalan Arthavera, layar aplikasi, dan status pengembangan"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src="/videos/pondavo-sekilas.webm" type="video/webm" />
      <source src="/videos/pondavo-sekilas.mp4" type="video/mp4" />
      Browser Anda tidak mendukung pemutaran video.
    </video>
    <figcaption>
      <span><span className="status-dot" />Video konsep Pondavo · Tampilan dalam pengembangan, data contoh</span>
      <button type="button" className="video-toggle" onClick={toggle} aria-label={playing ? "Jeda video" : "Putar video"}>
        {playing
          ? <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3h2v10h-2zM9.5 3h2v10h-2z" fill="currentColor" /></svg>
          : <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2.8v10.4L13 8z" fill="currentColor" /></svg>}
      </button>
    </figcaption>
  </figure>;
}
