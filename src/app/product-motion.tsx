"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProductMotion({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const trend = container.current?.querySelector<SVGPathElement>(".balance-trend");
      if (!trend) return;

      const length = trend.getTotalLength();
      gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: container.current, start: "top 80%", once: true },
      })
        .fromTo(trend,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 0.78, immediateRender: false,
            clearProps: "strokeDasharray,strokeDashoffset" })
        .fromTo(".balance-dot",
          { opacity: 0, scale: 0.6, transformOrigin: "center" },
          { opacity: 1, scale: 1, duration: 0.2, immediateRender: false,
            clearProps: "opacity,transform,transformOrigin" }, 0.62)
        .fromTo(".demo-summary",
          { opacity: 0.45 },
          { opacity: 1, duration: 0.22, immediateRender: false, clearProps: "opacity" }, 0.62);
    });

    return () => media.revert();
  }, { scope: container });

  return <div className="product-stage" ref={container}>{children}</div>;
}
