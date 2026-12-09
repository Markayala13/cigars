"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { AGE_GATE_ATTR, AGE_GATE_KEY } from "./content";

function isVerified(): boolean {
  try {
    return localStorage.getItem(AGE_GATE_KEY) === "yes";
  } catch {
    return false;
  }
}

/**
 * 21+ age confirmation. Visibility is driven by the AGE_GATE_ATTR attribute on <html>,
 * which the inline script in app/layout.tsx sets before first paint, so the page never
 * flashes behind it. Without JavaScript the gate stays hidden.
 */
export function AgeGate() {
  const [declined, setDeclined] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const releaseRef = useRef<(() => void) | null>(null);

  // Re-apply the attribute after client-side navigation and React's dev remount (which resets
  // <html> attributes). While the gate is open, make the rest of the page inert and focus it.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const dialog = dialogRef.current;
    if (isVerified() || !dialog?.parentElement) {
      root.removeAttribute(AGE_GATE_ATTR);
      return;
    }
    root.setAttribute(AGE_GATE_ATTR, "");
    const others = [...dialog.parentElement.children].filter(
      (el): el is HTMLElement => el !== dialog && el instanceof HTMLElement && !el.inert,
    );
    others.forEach((el) => (el.inert = true));
    dialog.querySelector<HTMLButtonElement>("button")?.focus();
    const release = () => {
      others.forEach((el) => (el.inert = false));
      releaseRef.current = null;
    };
    releaseRef.current = release;
    return release;
  }, []);

  const confirm = () => {
    try {
      localStorage.setItem(AGE_GATE_KEY, "yes");
    } catch {
      // Storage blocked: let them in for this visit only
    }
    document.documentElement.removeAttribute(AGE_GATE_ATTR);
    releaseRef.current?.();
  };

  // Swap between the question and the "come back later" view, keeping focus in the dialog
  const answer = (isDeclined: boolean) => {
    setDeclined(isDeclined);
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus());
  };

  // Keep Tab inside the dialog
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = [...dialogRef.current.querySelectorAll<HTMLElement>("button")];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={dialogRef}
      className="age-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-desc"
      onKeyDown={onKeyDown}
    >
      <div className="age-gate-card">
        <p className="age-gate-logo">
          Don <em>Luis</em> Cigars
        </p>
        {declined ? (
          <>
            <h2 id="age-gate-title">
              Come back <em>when you&apos;re 21</em>.
            </h2>
            <p id="age-gate-desc" role="status">
              This site is about tobacco products and is only for adults 21 and older.
            </p>
            <div className="age-gate-actions">
              <button type="button" className="age-gate-back" onClick={() => answer(false)}>
                I answered by mistake
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="label">Adults Only</span>
            <h2 id="age-gate-title">
              Are you <em>21 or older</em>?
            </h2>
            <p id="age-gate-desc">You must be of legal smoking age to enter this site.</p>
            <div className="age-gate-actions">
              <button type="button" className="btn solid" onClick={confirm}>
                Yes, I&apos;m 21+
              </button>
              <button type="button" className="btn ghost" onClick={() => answer(true)}>
                No
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
