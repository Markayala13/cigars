import type { CSSProperties } from "react";
import { slatsImage } from "./content";

export function MatchCta() {
  return (
    <section className="light match-cta" id="inquire">
      <div className="wrap split">
        <div>
          <span className="label" data-reveal="">
            The Perfect Match
          </span>
          <h2 data-reveal="">
            Think we&apos;re the perfect match to <em>light up your night?</em>
          </h2>
          <p className="match-copy" data-reveal="">
            Share your event, your date, and your guest list, and we&apos;ll help you plan the right cigar experience,
            from handmade cigars to live rolling for your guests.
          </p>
          <a className="btn solid" href="#contact-form" data-reveal="">
            Get in Touch
          </a>
          <p className="match-note" data-reveal="">
            Phoenix, Arizona · Handcrafted since 1999
          </p>
        </div>
        <div
          className="slats"
          data-stagger=""
          aria-hidden="true"
          style={{ "--slats-image": `url(${slatsImage})` } as CSSProperties}
        >
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}

export function Signoff() {
  return (
    <section className="signoff">
      <div className="wrap">
        <p data-reveal="">
          Handcrafted <em>for the moment.</em>
        </p>
      </div>
    </section>
  );
}
