import "./donluis.css";
import { AgeGate } from "./age-gate";
import { CollageBand } from "./collage-band";
import { ContactForm } from "./contact-form";
import { Experiences } from "./experiences";
import { Founders } from "./founders";
import { Hero } from "./hero";
import { Marquee } from "./marquee";
import { MatchCta, Signoff } from "./match-cta";
import { Nights } from "./nights";
import { PageEffects } from "./page-effects";
import { AppNav, SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { FilmBand } from "./film-band";

/** Don Luis Cigars — homepage. */
export function DonLuisHome() {
  return (
    <>
      <AgeGate />
      <SiteHeader />
      <Hero />
      <Marquee />
      <Experiences />
      <CollageBand />
      <Founders />
      <Nights />
      <FilmBand />
      <MatchCta />
      <Signoff />
      <ContactForm />
      <SiteFooter />
      <AppNav />
      <PageEffects />
    </>
  );
}
