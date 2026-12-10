/* eslint-disable @next/next/no-img-element -- full-width framed photo, sized by CSS */
import { founderPhoto, links } from "./content";

export function Founders() {
  return (
    <section className="founders" id="about">
      <div className="wrap split">
        <figure className="photo keyline" data-reveal="">
          <img
            src={founderPhoto.src}
            alt={founderPhoto.alt}
            loading="lazy"
            width={founderPhoto.width}
            height={founderPhoto.height}
          />
          <figcaption>Luis Martínez · Founder</figcaption>
        </figure>
        <div>
          <span className="label" data-reveal="">
            Handcrafted Since 1999
          </span>
          <h2 data-reveal="">
            Crafted by <em>Luis Martínez</em>.
          </h2>
          <p data-reveal="">
            Originally from Bejucal, Cuba, Luis Martínez has been rolling cigars by hand since 1999. Now based in
            Phoenix, Arizona, he brings that same
            craftsmanship to every cigar he makes, whether it is a handmade order or a live rolling experience at a
            wedding, a corporate event, or a private celebration.
          </p>
          <a className="btn ghost" href={links.inquire} data-reveal="">
            Work With Luis
          </a>
        </div>
      </div>
    </section>
  );
}
