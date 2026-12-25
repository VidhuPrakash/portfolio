"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { journeyPage } from "@/lib/data";
import { useProgress } from "./fx";
import Rail from "./Rail";

const links = [["top", "Home"], ["projects", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

/** A fine ring that appears at the bottom right once you scroll. It fills with the page and opens the sections. */
export default function Nav() {
  const [current, setCurrent] = useState("top");
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useProgress<HTMLElement>(() => scrollY / (document.documentElement.scrollHeight - innerHeight));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50%" },
    );
    document.querySelectorAll("section[id], footer[id]").forEach((el) => io.observe(el));
    const scroll = () => setShown(scrollY > innerHeight * 0.5);
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("keydown", close);
    addEventListener("pointerdown", close);
    return () => {
      io.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("keydown", close);
      removeEventListener("pointerdown", close);
    };
  }, [ref]);

  return (
    <>
      <Rail sections={links} />
      <nav ref={ref} className="dial" aria-label="Sections" data-shown={shown || open || undefined} data-open={open || undefined}>
        <button type="button" aria-expanded={open} aria-label="Sections menu" onClick={() => setOpen(!open)}>
          <svg aria-hidden="true" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="25" />
            <circle className="done" cx="26" cy="26" r="25" pathLength="1" />
          </svg>
          <i aria-hidden="true" />
        </button>
        <ul inert={!open} data-lenis-prevent>
          {links.map(([id, text], i) => (
            <li key={id} style={{ "--i": i } as CSSProperties}>
              <a href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => setOpen(false)}>{text}</a>
            </li>
          ))}
          <li style={{ "--i": links.length } as CSSProperties}>
            <Link className="dial-journey" href="/journey" onClick={() => setOpen(false)}>
              {journeyPage.label}
              <span aria-hidden="true"><Play size={12} fill="currentColor" /></span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
