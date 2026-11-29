"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
const nav = [
  ["Projekte", "/projekte?filter=Wohnen"],
  ["Leistungen", "/#leistungen"],
  ["Das Atelier", "/#atelier"],
  ["Journal", "/journal"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab") {
        const items = [
          toggle.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <header className={`site-header ${pathname === "/" ? "hero-header" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" className="wordmark" aria-label="Vérune Startseite">
        Persian Interior<span>INTERIOR ATELIER</span>
      </Link>
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        {nav.map(([label, url]) => (
          <Link
            key={url}
            href={url}
            aria-current={pathname === url ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/kontakt" className="button header-cta">
        Dein Projekt starten
      </Link>
      <LanguageSwitcher />
      <button
        ref={toggle}
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav
          ref={panel}
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile Navigation"
        >
          {nav.map(([label, url]) => (
            <Link key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/kontakt" onClick={() => setOpen(false)}>
            Dein Projekt starten
          </Link>
          <p>
            Räume mit Gefühl.
            <br />
            Gestaltet für dich.
          </p>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="wordmark footer-logo">
            Persian Interior<span>INTERIOR ATELIER</span>
          </Link>
          <p>
            Räume mit Gefühl.
            <br />
            Gestaltet für dich.
          </p>
        </div>
        <div>
          <span className="eyebrow">Entdecken</span>
          <Link href="/projekte?filter=Wohnen">Unsere Projekte</Link>
          <Link href="/#leistungen">Unsere Leistungen</Link>
          <Link href="/#atelier">Das Atelier</Link>
          <Link href="/journal">Journal</Link>
        </div>
        <div>
          <span className="eyebrow">Ins Gespräch kommen</span>
          <Link href="/kontakt">Dein Projekt starten</Link>
          <span>bonjour@verune.example</span>
          <span>Mo – Fr · 09:00 – 18:00 Uhr</span>
        </div>
        <div>
          <span className="eyebrow">Unser Atelier</span>
          <span>Leinenbogen 12</span>
          <span>00000 Lichtenau am See</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Persian Interior</span>
        <div>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <a href="#top">Nach oben</a>
        </div>
      </div>
    </footer>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <span className="eyebrow">Hier beginnt dein neues Wohngefühl</span>
      <h2>
        Dein Zuhause hat eine Geschichte.
        <br /> <em>Schreiben wir sie weiter.</em>
      </h2>
      <Link href="/kontakt" className="button button-light">
        Lass uns kennenlernen
      </Link>
      <p>Unverbindlich. Persönlich. Mit Raum für deine Ideen.</p>
    </section>
  );
}
