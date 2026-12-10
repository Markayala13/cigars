import "./donluis.css";
import { AgeGate } from "./age-gate";
import { BRAND, CONTACT, emailHref, emailLabel } from "./content";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const PRIVACY_UPDATED = "December 9, 2026";

/** Privacy Policy page for Don Luis Cigars. */
export function PrivacyPolicy() {
  return (
    <>
      <AgeGate />
      <SiteHeader />
      <main className="legal">
        <div className="wrap">
          <span className="label">Legal</span>
          <h1>
            Privacy <em>Policy</em>
          </h1>
          <p className="legal-updated">Last updated: {PRIVACY_UPDATED}</p>

          <div className="legal-body">
            <p>
              This policy explains what information {BRAND} (&quot;we,&quot; &quot;us&quot;) collects through this
              website, how we use it, and the choices you have. {BRAND} is a handmade cigar business based in Phoenix,
              Arizona.
            </p>

            <h2>Information you give us</h2>
            <p>
              When you send the contact form, your name, phone number, and email address are delivered to our email
              inbox through Web3Forms, a form delivery service. Web3Forms may keep a copy of each submission for a
              limited time to deliver it and to block spam. We also receive whatever you share when you email or call
              us directly.
            </p>

            <h2>Information collected automatically</h2>
            <p>
              Like most websites, our hosting provider records basic technical data when you visit, such as your IP
              address, browser type, and the pages you request. This data is used to keep the site secure and working.
              We do not use advertising or analytics cookies.
            </p>
            <p>
              We ask every visitor to confirm that they are 21 or older each time they open the site. That answer is
              not saved or sent to us.
            </p>

            <h2>How we use your information</h2>
            <ul>
              <li>To answer your inquiries and plan events with you</li>
              <li>To send quotes, confirmations, and other messages you ask for</li>
              <li>To keep this website secure and working properly</li>
            </ul>
            <p>
              We do not sell or rent your personal information, and we do not share it with others for their marketing.
              We share it only with the service providers that help us run our business, such as our email, form
              delivery, and hosting providers, or when the law requires it.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep inquiry emails and event details for as long as we need them to serve you and to keep normal
              business records.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us at any time to see, correct, or delete the personal information we have about you. Write
              to us at <a href={emailHref}>{emailLabel}</a> and we will respond within a reasonable time.
            </p>

            <h2>Adults only</h2>
            <p>
              This website is about tobacco products and is intended only for adults 21 and older. We do not knowingly
              collect information from anyone under 21. If you believe someone under 21 has sent us their information,
              contact us and we will delete it.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The date at the top of this page shows when it was last
              changed.
            </p>

            <h2>Contact us</h2>
            <p>
              {BRAND} · Phoenix, Arizona
              <br />
              Email: <a href={emailHref}>{emailLabel}</a>
              {CONTACT.phones.map((p) => (
                <span key={p.tel}>
                  <br />
                  Phone ({p.language}): <a href={`tel:${p.tel}`}>{p.label}</a>
                </span>
              ))}
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
