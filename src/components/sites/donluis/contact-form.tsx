"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BRAND, CONTACT, privacyHref, WEB3FORMS_ACCESS_KEY } from "./content";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Contact form: name, phone, email.
 * Submissions are delivered to the business inbox through Web3Forms (web3forms.com).
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (data.name ?? "").trim();

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Event inquiry from ${name}`,
          from_name: `${BRAND} website`,
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("Web3Forms rejected the submission");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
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
          {status === "sent" ? (
            <div className="contact-sent" role="status">
              <p className="form-success">
                Thank you. We received your details and will reach out soon.
                <span className="spark" aria-hidden="true" />
              </p>
              <button type="button" className="contact-again" onClick={() => setStatus("idle")}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit} aria-busy={status === "sending"}>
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
              {/* Spam trap: people never see or check this box */}
              <input type="checkbox" name="botcheck" className="form-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <button type="submit" className="btn solid" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send"}
              </button>
              {status === "error" && (
                <p className="contact-fallback" role="alert">
                  Something went wrong and your details were not sent. Please try again, or write to us at{" "}
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                </p>
              )}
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
