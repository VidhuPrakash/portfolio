"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { still } from "./fx";

/** The running smooth scroll, so the scrollbar rail can drive it. */
export let lenis: Lenis | null = null;

/** Inertial scrolling, a velocity lean on the tech band, section openings and, on phones, scroll reveals. */
export default function Motion() {
  useEffect(() => {
    if (still()) return;
    const smooth = (lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085 }));
    const band = document.querySelector<HTMLElement>(".band");
    smooth.on("scroll", ({ velocity }: Lenis) => {
      band?.style.setProperty("--v", `${Math.max(-7, Math.min(7, velocity * 0.18))}deg`);
    });
    // Progress is read from the section's top, so a jump to a section lands with it fully open.
    const gates = [...document.querySelectorAll<HTMLElement>(".gates > section:not(.calm), .contact")];
    const open = () => {
      // Read every box before writing any, so the browser lays out once and not once per section.
      const boxes = gates.map((el) => [el, el.getBoundingClientRect().top, el.offsetHeight] as const);
      for (const [el, top, height] of boxes) {
        const travel = Math.min(innerHeight * 0.7, height * 0.9);
        const o = Math.min(1, Math.max(0, (innerHeight - top) / travel));
        el.toggleAttribute("data-gate", o < 1);
        if (o < 1) el.style.setProperty("--open", o.toFixed(3));
      }
    };
    // Phones: each block arrives as it scrolls into view. The hidden state is added here,
    // so without JS (or with reduced motion) everything simply shows.
    let io: IntersectionObserver | undefined;
    if (matchMedia("(max-width: 48rem)").matches) {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          // Anything already scrolled past (a jump, a restored position) counts as seen.
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          e.target.setAttribute("data-in", "");
          io!.unobserve(e.target);
        }
      }, { rootMargin: "0px 0px -12% 0px" });
      document.querySelectorAll(".case-info, .viz, .subhead, .proj, .skill-row, .orbit, .job, .row, .contact address, .contact form, .faq").forEach((el) => {
        el.setAttribute("data-reveal", "");
        io!.observe(el);
      });
    }

    const first = requestAnimationFrame(open); // its own task, not part of hydration
    addEventListener("scroll", open, { passive: true });
    addEventListener("resize", open);
    return () => {
      cancelAnimationFrame(first);
      removeEventListener("scroll", open);
      removeEventListener("resize", open);
      smooth.destroy();
      io?.disconnect();
      lenis = null;
    };
  }, []);

  return null;
}
