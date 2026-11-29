"use client";

import { useEffect } from "react";

const selectors = [
  ".section-heading",
  ".intro > div",
  ".project-card",
  ".journal-card",
  ".faq-item",
  ".service",
  ".atelier-copy",
  ".quiet-quote",
  ".article-heading",
  ".article-image",
  ".article-body section",
  ".article-signoff",
  ".detail-title > div",
  ".detail-hero",
  ".project-facts > div",
  ".story-content",
  ".story-columns > div",
  ".detail-gallery > *",
  ".next-project",
  ".contact-intro",
  ".contact-photo",
  ".contact-note",
  ".contact-form",
];

export function ScrollEffects() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${Math.min(progress, 1)}`);
      if (hero && window.scrollY < window.innerHeight) {
        hero.style.setProperty("--hero-shift", `${Math.min(window.scrollY * 0.08, 28)}px`);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateParallax();

    const elements = document.querySelectorAll<HTMLElement>(selectors.join(","));
    elements.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
