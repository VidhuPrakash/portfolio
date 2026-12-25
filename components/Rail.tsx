"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { lenis } from "./Motion";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** The main page's scrollbar: a lit rail with a mark per section. Mouse only; keys and the dial cover the rest. */
export default function Rail({ sections }: { sections: string[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const size = useRef({ thumb: 48, max: 1, grab: 0 });
  const [marks, setMarks] = useState<{ name: string; q: number }[]>([]);
  const [here, setHere] = useState(0);

  // Not useProgress: a scrollbar has to move with reduced motion on, and must not lag behind a drag.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let tops: number[] = [], last = scrollY, settle = 0;
    const paint = () => {
      const at = clamp(scrollY / size.current.max);
      el.style.setProperty("--at", at.toFixed(4));
      // Over the orange Contact block the rail turns to dark ink.
      el.toggleAttribute("data-on-block", (document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity) < innerHeight / 2);
      setHere(at > 0.999 ? tops.length - 1 : Math.max(0, tops.findLastIndex((t) => t <= scrollY + innerHeight * 0.45)));
    };
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const thumb = Math.max(48, (el.clientHeight * innerHeight) / (max + innerHeight));
      size.current.max = max;
      size.current.thumb = thumb;
      el.style.setProperty("--thumb", `${thumb}px`);
      const found = sections.flatMap(([id, name]) => {
        const node = document.getElementById(id);
        // The first screen is pinned, so its measured place moves with the scroll. It is always 0.
        return node ? [{ name, top: id === "top" ? 0 : node.getBoundingClientRect().top + scrollY }] : [];
      });
      tops = found.map((f) => f.top);
      setMarks(found.map((f) => ({ name: f.name, q: clamp(f.top / max) })));
      paint();
    };
    const scroll = () => {
      // The tail stretches with the scroll speed and snaps back when it stops.
      el.style.setProperty("--tail", `${Math.max(-72, Math.min(72, (scrollY - last) * 1.5))}px`);
      last = scrollY;
      clearTimeout(settle);
      settle = window.setTimeout(() => el.style.setProperty("--tail", "0px"), 90);
      paint();
    };
    const watch = new ResizeObserver(measure);
    watch.observe(document.body); // the pinned screen and the accordions change the page height
    watch.observe(el);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      watch.disconnect();
      clearTimeout(settle);
      removeEventListener("scroll", scroll);
    };
  }, [sections]);

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const { thumb, max, grab } = size.current;
    const r = e.currentTarget.getBoundingClientRect();
    const top = clamp((e.clientY - r.top - grab) / (r.height - thumb)) * max;
    // Through Lenis, or its running inertia fights the drag.
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else scrollTo({ top, behavior: "instant" });
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.drag = "";
    const { thumb, max } = size.current;
    const r = e.currentTarget.getBoundingClientRect();
    const run = r.height - thumb;
    const y = e.clientY - r.top;
    const from = clamp(scrollY / max) * run;
    // A press on the thumb grabs it, unless it is on a section name.
    if (y >= from && y <= from + thumb && (e.target as Element).tagName !== "B") {
      size.current.grab = y - from;
      return;
    }
    // A press on a section mark lands on that section; anywhere else the thumb comes to the pointer.
    const mark = marks.find((m) => Math.abs(y - thumb / 2 - m.q * run) < 12);
    size.current.grab = mark ? y - mark.q * run : thumb / 2;
    drag(e);
  };

  return (
    <div
      ref={ref}
      className="rail"
      aria-hidden="true"
      onPointerDown={down}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && drag(e)}
      onLostPointerCapture={(e) => delete e.currentTarget.dataset.drag}
    >
      <i className="rail-lit" />
      {marks.map((m, i) => (
        <span key={m.name} className="rail-mark" data-here={i === here || undefined} style={{ "--q": m.q } as CSSProperties}>
          <b>{m.name}</b>
        </span>
      ))}
      <i className="rail-thumb" />
    </div>
  );
}
