"use client";

import { useEffect, useRef, useState } from "react";
import { films, type Film } from "./content";
import { LoopVideo } from "./loop-video";

/** One muted loop with its progress line; clicking it asks the section to open the full film. */
function FilmPlayer({ film, paused, onOpen }: { film: Film; paused: boolean; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const bar = progressRef.current;
    if (!video || !bar) return;
    const onTime = () => {
      if (video.duration) bar.style.width = (video.currentTime / video.duration) * 100 + "%";
    };
    video.addEventListener("timeupdate", onTime);
    return () => video.removeEventListener("timeupdate", onTime);
  }, []);

  // Pause the loops while the lightbox plays a film with sound
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) video.pause();
    else video.play().catch(() => {});
  }, [paused]);

  return (
    <figure className="film-video" data-reveal="">
      <button className="film-expand" type="button" aria-label={`Watch ${film.title} with sound`} onClick={onOpen}>
        <span className="player-tag">{film.tag}</span>
        <span className="player-frame">
          <LoopVideo
            ref={videoRef}
            src={film.src}
            poster={film.poster}
            preload="metadata"
            aria-label={film.label}
            style={{ aspectRatio: film.ratio }}
          />
        </span>
      </button>
      <span className="progress" aria-hidden="true">
        <i ref={progressRef} />
      </span>
      <span className="player-bar">
        <span className="pl-title">{film.title}</span>
        <span className="pl-watch">▶&nbsp;Watch with sound</span>
      </span>
    </figure>
  );
}

/** "Rolled live" section: two films side by side; each opens with sound in a lightbox. */
export function FilmBand() {
  const fullRef = useRef<HTMLVideoElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  useEffect(() => {
    const full = fullRef.current;
    if (!full) return;
    if (openIndex !== null) {
      document.body.style.overflow = "hidden";
      full.src = films[openIndex].src;
      full.currentTime = 0;
      full.play().catch(() => {});
    } else {
      document.body.style.overflow = "";
      full.pause();
      full.removeAttribute("src");
      full.load();
    }
  }, [openIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <section className="band film-band" id="film">
        <div className="wrap film-stage">
          <div className="film-head">
            <h2 className="film-title" data-reveal="">
              Rolled live, <em>before your eyes.</em>
            </h2>
            <div className="quote film-quote">
              <span className="label" data-reveal="">
                Live Cigar Rolling
              </span>
              <blockquote data-reveal="">Each cigar is shaped by hand, leaf by leaf, while your guests look on.</blockquote>
              <cite data-reveal="">Don Luis Cigars · Phoenix, Arizona</cite>
            </div>
          </div>
          <div className="film-grid">
            {films.map((film, i) => (
              <FilmPlayer key={film.src} film={film} paused={isOpen} onOpen={() => setOpenIndex(i)} />
            ))}
          </div>
        </div>
      </section>

      <div className={isOpen ? "vlb open" : "vlb"} role="dialog" aria-label="Video player">
        <div className="lb-veil" onClick={() => setOpenIndex(null)} />
        <video ref={fullRef} controls playsInline preload="none" />
        <button className="lb-close" aria-label="Close video" onClick={() => setOpenIndex(null)}>
          Close
        </button>
      </div>
    </>
  );
}
