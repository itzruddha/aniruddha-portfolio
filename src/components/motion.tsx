"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PageMotion() {
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    const frame = requestAnimationFrame(() => {
      match.add("(prefers-reduced-motion: no-preference)", () => {
        const enter = document.querySelectorAll(".hero-enter");
        if (enter.length) gsap.from(enter, { y: 25, opacity: 0, duration: .7, stagger: .07, ease: "power3.out", clearProps: "all" });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
          gsap.from(section, { y: 23, opacity: 0, duration: .65, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 96%", once: true }, clearProps: "all" });
        });
      });
      ScrollTrigger.refresh();
    });
    return () => { cancelAnimationFrame(frame); match.revert(); };
  }, [pathname]);
  return null;
}

