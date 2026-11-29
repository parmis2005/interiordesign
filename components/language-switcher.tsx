"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate?: { TranslateElement?: new (options: object, element: string) => unknown } };
  }
}

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<"de" | "en">("de");

  useEffect(() => {
    if (document.cookie.includes("googtrans=/de/en")) setLanguage("en");
  }, []);

  const switchLanguage = () => {
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (!select) return;
    const nextLanguage = language === "de" ? "en" : "de";
    if (nextLanguage === "de") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
      window.location.reload();
      return;
    }
    select.value = nextLanguage;
    select.dispatchEvent(new Event("change"));
    setLanguage(nextLanguage);
  };

  return (
    <>
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
        onLoad={() => {
          window.googleTranslateElementInit = () => {
            if (window.google?.translate?.TranslateElement) {
              new window.google.translate.TranslateElement(
                { pageLanguage: "de", includedLanguages: "en,de", autoDisplay: false },
                "google_translate_element",
              );
            }
          };
          window.googleTranslateElementInit();
        }}
      />
      <div id="google_translate_element" aria-hidden="true" />
      <button className="language-switch notranslate" translate="no" type="button" onClick={switchLanguage} aria-label={language === "de" ? "Switch to English" : "Auf Deutsch wechseln"}>
        {language === "de" ? "E" : "D"}
      </button>
    </>
  );
}
