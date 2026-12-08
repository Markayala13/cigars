"use client";
/* eslint-disable @next/next/no-img-element -- intrinsic-width images in a horizontal rail */

import { useRef } from "react";
import { experiences, links } from "./content";
import { usePinnedSlide } from "./use-pinned-slide";

export function Experiences() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  usePinnedSlide(sectionRef, stageRef, { ease: 0.1, snap: 0.4 });

  return (
    <section className="exp light" id="services" ref={sectionRef}>
      <div className="exp-pin">
        <div className="exp-stage" ref={stageRef}>
          <div className="exp-intro">
            <span className="label">The Experiences</span>
            <h2>
              Choose your
              <br />
              <em>experience</em>.
            </h2>
            <p>Three ways to share cigars rolled by hand, each crafted with the same care since 1999.</p>
          </div>
          {experiences.map((x) => (
            <article className="exp-item" key={x.no}>
              <img src={x.img.src} alt={x.img.alt} loading="lazy" width={x.img.width} height={x.img.height} />
              <div className="exp-meta">
                <div>
                  <span className="exp-no">{x.no}</span>
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                </div>
                <div className="exp-side">
                  <span className="exp-price">{x.note}</span>
                  <a className="exp-link" href={x.href}>
                    {x.cta}<i>⟶</i>
                  </a>
                </div>
              </div>
            </article>
          ))}
          <div className="exp-outro">
            <p>Not sure which fits your event? Tell us and we&apos;ll guide you.</p>
            <a className="btn solid" href={links.inquire}>
              Inquire
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
