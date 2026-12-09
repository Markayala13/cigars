"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CONTACT, privacyHref } from "./content";

/**
 * Contact form: name, phone, email.
 * No backend yet: on submit it opens the visitor's email app with a message
 * to the business already filled in, so nothing is sent without their action.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = `Event inquiry from ${name}`;
    const body = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="contact" id="contact-form">
      <div className="wrap split">
        <div>
          <span className="label" data-reveal="">
            Get in Touch
          </span>
          <h2 data-reveal="">
            Let&apos;s plan <em>your event</em>.
          </h2>
          <p data-reveal="">
            Leave your name, phone, and email, and we&apos;ll reach out to talk about handmade cigars or live rolling
            for your celebration.
          </p>
        </div>

        <div data-reveal="">
          {sent ? (
            <div className="contact-sent" role="status">
              <p className="form-success">
                Thank you. Your email app should now be open with your details. Just press send.
                <span className="spark" aria-hidden="true" />
              </p>
              <p className="contact-fallback">
                If it didn&apos;t open, write to us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
              <button type="button" className="contact-again" onClick={() => setSent(false)}>
                Edit my details
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required />
              </div>
              <div className="field">
                <label htmlFor="contact-phone">Phone</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(602) 555-0123"
                  minLength={7}
                  title="Enter a phone number"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" required />
              </div>
              <button type="submit" className="btn solid">
                Send
              </button>
              <p className="form-note">
                We only use your details to reply to your inquiry. See our <Link href={privacyHref}>Privacy Policy</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
