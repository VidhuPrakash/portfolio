"use client";

import { Fragment, useEffect, useRef, type CSSProperties, type PointerEvent } from "react";

export const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// One frame for everything that follows the scroll: all boxes are read first, then all styles written.
// Mixing the two made the browser lay the page out once per element.
type Job = (now: number) => () => void;
const jobs = new Set<Job>();
let queued = 0;
function schedule(job: Job) {
  jobs.add(job);
  queued ||= requestAnimationFrame((now) => {
    queued = 0;
    const run = [...jobs];
    jobs.clear();
    run.map((j) => j(now)).forEach((write) => write());
  });
}

/** Writes scroll progress (0..1) to --p on the element. With no JS, --p is unset and CSS shows the finished state. */
export function useProgress<T extends HTMLElement>(
  measure: (rect: DOMRect, vh: number) => number,
  onChange?: (p: number) => void,
) {
  const ref = useRef<T>(null);
  const fns = useRef({ measure, onChange });
  fns.current = { measure, onChange };
  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    let last = 0, current = -1;
    // Ease --p toward the scroll position so wheel ticks do not show as jumps.
    const step: Job = (now) => {
      const target = clamp(fns.current.measure(el.getBoundingClientRect(), innerHeight));
      return () => {
        // The first frame places the element; later wake-ups ease from where it rests.
        const k = current < 0 ? 1 : 1 - Math.exp(-(last ? Math.min(now - last, 50) : 16) / 110);
        current = current < 0 ? target : current + (target - current) * k;
        if (Math.abs(target - current) < 0.0005) current = target;
        el.style.setProperty("--p", current.toFixed(4));
        fns.current.onChange?.(current);
        const done = current === target;
        last = done ? 0 : now;
        if (!done) schedule(step);
      };
    };
    const wake = () => schedule(step);
    wake();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      jobs.delete(step);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
    };
  }, []);
  return ref;
}

/** 0 when the element's top enters the viewport, 1 once it has travelled most of the way up. */
export const entering = (r: DOMRect, vh: number) => (vh - r.top) / (vh * 0.7);

export const magnet = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || still()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.4;
    e.currentTarget.style.translate = `${x}px ${y}px`;
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.translate = "";
  },
};

/** Words of letters that rise in and stretch toward the pointer. With `onView`, they rise when scrolled to. */
export function Stretch({ text, className, onView }: { text: string; className: string; onView?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    const letters = [...el.querySelectorAll<HTMLElement>("[data-l]")];
    let io: IntersectionObserver | undefined;
    if (onView) {
      el.classList.add("wait");
      io = new IntersectionObserver(([e]) => e.isIntersecting && el.classList.remove("wait"), { threshold: 0.6 });
      io.observe(el);
    }
    const move = (e: globalThis.PointerEvent) => {
      const box = el.getBoundingClientRect();
      const near = e.clientY > box.top - 160 && e.clientY < box.bottom + 160;
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        l.style.scale = `1 ${near ? 1 + 0.14 * clamp(1 - d / 260) : 1}`;
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      io?.disconnect();
      removeEventListener("pointermove", move);
    };
  }, [onView]);
  let i = 0;
  return (
    <span ref={ref} className={`stretch ${className}`} aria-hidden="true">
      {text.split(" ").map((word) => (
        <span key={word} className="word">
          {[...word].map((ch) => (
            <span key={i} data-l style={{ "--i": i++ } as CSSProperties}>{ch}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function Head({ children }: { children: string }) {
  const ref = useProgress<HTMLHeadingElement>((r, vh) => (vh - r.top) / (vh * 0.45));
  let i = 0;
  return (
    <h2 ref={ref} className="head" aria-label={children}>
      <span aria-hidden="true">
        {children.split(" ").map((word, w) => (
          <Fragment key={w}>
            {w > 0 && " "}
            <span className="w">
              {[...word].map((ch) => <span key={i} className="l" style={{ "--i": i++ } as CSSProperties}>{ch}</span>)}
            </span>
          </Fragment>
        ))}
      </span>
    </h2>
  );
}
