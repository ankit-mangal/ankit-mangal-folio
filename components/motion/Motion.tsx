"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, SplitText);

// The motion budget: one hero sequence, the experience line, and the contact underline.
export default function Motion() {
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia();

    const run = contextSafe!(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-hero]", { autoAlpha: 1, animation: "none" });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        const title = document.querySelector<HTMLElement>("[data-hero-title]");

        if (title) {
          const split = SplitText.create(title, { type: "lines", mask: "lines" });
          tl.from(split.lines, {
            yPercent: 110,
            duration: 1,
            stagger: 0.09,
            onComplete: () => split.revert(),
          });
        }

        tl.from("[data-hero-fade]", { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.08 }, 0.25)
          .from("[data-hero-avatar]", { autoAlpha: 0, y: 16, duration: 1 }, 0.35)
          .from("[data-hero-note] path", { drawSVG: 0, duration: 0.5, stagger: 0.15, ease: "power1.inOut" }, 1.1)
          .from("[data-hero-note-text]", { autoAlpha: 0, x: -6, duration: 0.5 }, 1.35);

        gsap.from("[data-timeline-line]", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 70%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        });

        gsap.from("[data-contact-underline] path", {
          drawSVG: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: "power2.inOut",
          scrollTrigger: { trigger: "[data-contact-underline]", start: "top 85%", once: true },
        });
      });
    });

    // Split lines only after the web fonts settle, or line breaks will be wrong.
    document.fonts.ready.then(run);

    return () => mm.revert();
  });

  return null;
}
