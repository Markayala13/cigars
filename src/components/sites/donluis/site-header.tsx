"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { emailHref, emailLabel, menuLinks } from "./content";

export function Logo() {
  return (
    <Link className="logo" href="/">
      Don <em>Luis</em> Cigars <small>Handmade Since 1999</small>
    </Link>
  );
}

/** Fixed header + full-screen menu overlay. Open state lives on <body>. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <Logo />
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      <div className="menu-overlay">
        <button className="menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          Close <span aria-hidden="true">✕</span>
        </button>
        <nav className="menu-inner">
          {menuLinks.map((l) => (
            <Link key={l.no} href={l.href} onClick={() => setOpen(false)}>
              <small>{l.no}</small>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          Phoenix, Arizona · Handcrafted since 1999 · <a href={emailHref}>{emailLabel}</a>
        </div>
      </div>
    </>
  );
}
