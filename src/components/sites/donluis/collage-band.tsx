"use client";
/* eslint-disable @next/next/no-img-element -- decorative collage + framed rotator, sized by CSS */

import { useEffect, useState } from "react";
import { collageImages, rotatorImages } from "./content";
import { prefersReducedMotion } from "./use-reduced-motion";

export function CollageBand() {
  const [active, setActive] = useState(0);

  // One event moment at a time, crossfading every 3.8s
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % rotatorImages.length), 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="band light collage-band">
      <div className="collage" aria-hidden="true">
        {collageImages.map((src) => (
          <img key={src} src={src} alt="" loading="lazy" />
        ))}
      </div>
      <div className="wrap band-split">
        <div className="rotator" aria-hidden="true">
          {rotatorImages.map((src, i) => (
            <img key={src} src={src} alt="" className={i === active ? "on" : undefined} loading={i === 0 ? undefined : "lazy"} />
          ))}
        </div>
        <h2 data-reveal="">
          Anyone can hand out cigars. We roll them in front of your guests: the leaves unfold, the cigar takes
          shape, and <em>the conversation begins</em>.
        </h2>
      </div>
    </section>
  );
}
