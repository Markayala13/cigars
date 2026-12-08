import { heroMedia, links } from "./content";
import { LoopVideo } from "./loop-video";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-media">
        <LoopVideo src={heroMedia.video} poster={heroMedia.poster} aria-hidden="true" />
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="wrap">
        <span className="label" data-hero-label="">
          Handmade Cigars · Live Rolling · Weddings · Events
        </span>
        <h1 data-hero-h="">
          Rolled by hand, <em>crafted for the moment</em>.
        </h1>
        <p className="lead" data-hero-p="">
          Handmade cigars and live cigar rolling for weddings, corporate events, and private celebrations in Phoenix,
          Arizona.
        </p>
        <div className="hero-cta" data-hero-cta="">
          <a className="btn solid" href={links.inquire}>
            Inquire
          </a>
          <a className="btn ghost" href={links.services}>
            Our Services
          </a>
        </div>
      </div>
      <span className="hero-hint" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
