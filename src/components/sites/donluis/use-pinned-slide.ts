"use client";

import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./use-reduced-motion";

type Options = {
  /** Lerp factor per frame. */
  ease: number;
  /** Distance under which the animation snaps to target. */
  snap: number;
};

/**
 * Pinned horizontal travel: the section is made
 * `innerHeight + travel` tall, its child pins (CSS sticky) and vertical scroll
 * drives a smoothed translateX of the track.
 */
export function usePinnedSlide(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
  { ease, snap }: Options,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;

    let travel = 0;
    let target = 0;
    let current = -1;
    let raf: number | null = null;

    const measure = () => {
      travel = Math.max(0, track.scrollWidth + track.offsetLeft * 2 - window.innerWidth);
      section.style.height = window.innerHeight + travel + "px";
    };

    const paint = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < snap) current = target;
      track.style.transform = "translate3d(" + -current + "px,0,0)";
      if (current !== target) raf = requestAnimationFrame(paint);
      else raf = null;
    };

    const onScroll = () => {
      target = Math.min(travel, Math.max(0, -section.getBoundingClientRect().top));
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const refresh = () => {
      measure();
      onScroll();
    };

    refresh();
    // Media without intrinsic size (videos) widen the track as metadata arrives
    const ro = new ResizeObserver(refresh);
    ro.observe(track);
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      section.style.height = "";
      track.style.transform = "";
    };
  }, [sectionRef, trackRef, ease, snap]);
}
