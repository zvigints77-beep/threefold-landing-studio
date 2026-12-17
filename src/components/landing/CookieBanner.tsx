import { useEffect, useState } from "react";

import { needsAnswer, onConsentChange, saveChoices, type Choice, type Purpose } from "@/lib/consent";
import { cookies } from "./content";

const PURPOSES: Purpose[] = ["analytics"];
const OPEN_EVENT = "cookie-settings-open";

const choiceButton =
  "inline-flex h-9 flex-1 items-center justify-center rounded-full border border-brand bg-foreground/10 px-4 text-[13px] font-medium text-foreground transition-shadow duration-300 hover:shadow-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

/** Small opt-in plate in the bottom-right corner; nothing is granted until the visitor accepts. */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);

  useEffect(() => {
    let active = true;
    const ask = () =>
      void needsAnswer(PURPOSES).then((needed) => {
        if (active) setOpen(needed);
      });
    const reopen = () => {
      setPrivacySignal(
        (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
      );
      setOpen(true);
    };
    ask();
    const stop = onConsentChange(ask);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      active = false;
      stop();
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const answer = (choice: Choice) => {
    saveChoices({ analytics: choice });
    setOpen(false);
  };

  return (
    <section
      aria-label={cookies.label}
      className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-[300px] rounded-card border border-border bg-card p-4 shadow-halo"
    >
      <p className="text-[13px] leading-snug text-muted-foreground">
        {privacySignal ? cookies.privacySignal : cookies.text}
      </p>
      <div className="mt-3 flex gap-2">
        {privacySignal ? (
          <button type="button" className={choiceButton} onClick={() => setOpen(false)}>
            {cookies.close}
          </button>
        ) : (
          <>
            <button type="button" className={choiceButton} onClick={() => answer("denied")}>
              {cookies.reject}
            </button>
            <button type="button" className={choiceButton} onClick={() => answer("granted")}>
              {cookies.accept}
            </button>
          </>
        )}
      </div>
    </section>
  );
}

/** Permanent link that brings the plate back so the visitor can change the answer. */
export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
    >
      {cookies.settings}
    </button>
  );
}
