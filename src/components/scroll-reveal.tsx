"use client";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/motion";
import { usePathname } from "next/navigation";
export function ScrollReveal() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const html = document.documentElement;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    html.classList.add("reveal-ready");
    return () => {
      observer.disconnect();
      html.classList.remove("reveal-ready");
    };
  }, [pathname, reduced]);
  return null;
}
