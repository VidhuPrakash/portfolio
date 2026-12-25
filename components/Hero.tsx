"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { personalInfo } from "@/lib/data";
import { still, useProgress } from "./fx";
import Matrix from "./Matrix";
import Handwriting from "./Handwriting";
import About from "./About";
import { Intro } from "./Socials";

const Smoke = dynamic(() => import("./Smoke"), { ssr: false });

export default function Hero() {
  const [pinned, setPinned] = useState(false);
  const [second, setSecond] = useState(false);
  const ref = useProgress<HTMLDivElement>(
    (r, vh) => -r.top / Math.max(1, r.height - vh),
    (p) => setSecond(p > 0.18), // where the first screen's copy has faded out
  );
  const [smoke, setSmoke] = useState(""); // the portrait file the smoke draws with

  // The smoke only shows after scrolling, so three.js loads on the first sign of it.
  useEffect(() => {
    if (still()) return;
    setPinned(true); // without JS or with reduced motion the two screens simply stack
    // Reuse whichever portrait the browser picked, so phones never download both.
    const wake = () => setSmoke(ref.current?.querySelector<HTMLImageElement>(".person img")?.currentSrc || "/hero-1.webp");
    const signs = ["scroll", "wheel", "touchstart", "keydown"];
    signs.forEach((e) => addEventListener(e, wake, { once: true, passive: true }));
    return () => signs.forEach((e) => removeEventListener(e, wake));
  }, []);

  // From the journey page: the pinned screen adds its height after the jump to Contact, so jump again.
  useEffect(() => {
    const id = pinned && sessionStorage.getItem("goto");
    if (!id) return;
    sessionStorage.removeItem("goto");
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [pinned]);

  // Name and portrait drift opposite ways with the pointer, and the light follows it.
  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    const step = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      frame ||= requestAnimationFrame(step);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
    };
  }, [ref]);

  return (
    <div ref={ref} className={pinned ? "hero-track pinned" : "hero-track"}>
    <div className="pin">
    <section id="top" className="hero">
      {smoke && <Smoke src={smoke} />}
      <Matrix />
      <Handwriting />
      <h1 className="sr-only">{personalInfo.name}, {personalInfo.role}, {personalInfo.location}</h1>
      <div className="wordmark" aria-hidden="true">
        <span className="name">
          {personalInfo.name.toUpperCase().split(" ").map((word) => (
            <svg key={word} className="word" viewBox="0 0 1000 100" preserveAspectRatio="none">
              <text x="0" y="100" textLength="1000" lengthAdjust="spacingAndGlyphs">{word}</text>
            </svg>
          ))}
        </span>
      </div>
      <div className="person-pos">
        <div className="person">
          <picture>
            <source media="(max-width: 48rem)" type="image/avif" srcSet="/hero-1-828.avif" />
            <source media="(max-width: 48rem)" srcSet="/hero-1-828.webp" />
            <source type="image/avif" srcSet="/hero-1.avif" />
            <img src="/hero-1.webp" alt={`Portrait of ${personalInfo.name}, ${personalInfo.title}`} width={1228} height={1281} fetchPriority="high" />
          </picture>
          <div className="grade" aria-hidden="true" />
        </div>
      </div>
      <p className="tag">
        <span>{personalInfo.title}</span>
        <span>{personalInfo.location}</span>
      </p>
      <div className="hero-copy" inert={pinned && second}>
        <Intro />
      </div>
      <a className="mail" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
    </section>
    <About hidden={pinned && !second} />
    </div>
    </div>
  );
}
