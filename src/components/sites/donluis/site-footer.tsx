import Link from "next/link";
import { CONTACT, emailHref, emailLabel, instagramHref, links, privacyHref } from "./content";
import { Logo } from "./site-header";

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-blurb">
              Handmade cigars and live cigar rolling for weddings, corporate events, and private celebrations. Based in
              Phoenix, Arizona.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <a href={links.services}>Services</a>
              </li>
              <li>
                <a href={links.about}>About Luis Martínez</a>
              </li>
              <li>
                <a href={links.gallery}>Gallery</a>
              </li>
              <li>
                <a href={links.inquire}>Inquire</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li>
                <a href={emailHref}>{emailLabel}</a>
              </li>
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} lang={p.language === "Español" ? "es" : "en"}>
                    {p.label} · {p.language}
                  </a>
                </li>
              ))}
              {instagramHref && (
                <li>
                  <a href={instagramHref} rel="noopener" target="_blank">
                    @{CONTACT.instagram}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Don Luis Cigars. All rights reserved. For adults 21 and older.</span>
          <span className="footer-legal">
            <Link href={privacyHref}>Privacy Policy</Link>
            <span>Crafted in Phoenix, Arizona</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function AppNav() {
  return (
    <nav className="app-nav" aria-label="Quick navigation">
      <Link href="/" aria-current="page">
        Home
      </Link>
      <a href={links.services}>Services</a>
      <a href={links.gallery}>Gallery</a>
      <a href={links.inquire}>Inquire</a>
    </nav>
  );
}
