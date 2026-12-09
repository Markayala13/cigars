"use client";
/* eslint-disable @next/next/no-img-element -- intrinsic-width images in a horizontal rail */

import { useRef } from "react";
import { links, nights } from "./content";
import { LoopVideo } from "./loop-video";
import { usePinnedSlide } from "./use-pinned-slide";

export function Nights() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  usePinnedSlide(sectionRef, trackRef, { ease: 0.09, snap: 0.5 });

  return (
    <section className="nights" id="gallery" ref={sectionRef}>
      <div className="nights-pin">
        <div className="wrap nights-head">
          <h2>
            Moments we&apos;ve <em>crafted</em>.
          </h2>
        </div>
        <div className="nights-track" ref={trackRef}>
          {nights.map((n) => (
            <figure className="night-card" key={n.caption}>
              {n.kind === "video" ? (
                <LoopVideo src={n.src} poster={n.poster} aria-label={n.label} lazy />
              ) : (
                <img src={n.src} alt={n.alt} loading="lazy" width={n.width} height={n.height} />
              )}
              <figcaption>
                <span>{n.caption}</span>
              </figcaption>
            </figure>
          ))}
          <a className="night-card night-more" href={links.inquire}>
            <span>
              Plan your
              <br />
              <em>own event</em>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
