"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./use-reduced-motion";

/** Page-wide behavior: js flag, first-scroll flag, scroll reveals. */
export function PageEffects() {
  useEffect(() => {
    document.documentElement.classList.remove("no-js");

    const markScrolled = () => document.body.classList.add("has-scrolled");
    window.addEventListener("scroll", markScrolled, { once: true, passive: true });

    const revealables = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
      ...document.querySelectorAll<HTMLElement>("[data-stagger]"),
    ];
    const revealAll = () =>
      revealables.forEach((el) => {
        el.classList.add("revealed");
        [...el.children].forEach((c) => c.classList.add("revealed"));
      });

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      revealAll();
      return () => window.removeEventListener("scroll", markScrolled);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          if (el.hasAttribute("data-stagger")) {
            [...el.children].forEach((c, i) => {
              (c as HTMLElement).style.transitionDelay = i * 0.08 + "s";
              c.classList.add("revealed");
            });
          } else {
            el.classList.add("revealed");
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    revealables.forEach((el) => io.observe(el));

    // Failsafe: reveal anything still hidden after 3s
    const failsafe = window.setTimeout(() => {
      document
        .querySelectorAll("[data-reveal]:not(.revealed), [data-stagger] > *:not(.revealed)")
        .forEach((el) => el.classList.add("revealed"));
    }, 3000);

    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
      window.removeEventListener("scroll", markScrolled);
    };
  }, []);

  return null;
}
