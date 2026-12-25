"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { pitches } from "@/lib/data";
import { IdeaLink } from "./Socials";

/** Phones only: the idea button as a side drawer. First screen only: opens as the page shows, shuts after 3s, reopens from the thumb. */
export default function IdeaPop() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(max-width: 48rem)").matches) return;
    // Opens as the opening card leaves, or at once when there is no card (reload, reduced motion). A tap that skips the card ends it early.
    const card = document.querySelector(".loader")?.getAnimations().find((x) => (x as CSSAnimation).animationName === "loader-done");
    let live = true;
    const show = () => { if (live) setOpen(true); };
    if (card) card.finished.then(show, show);
    else show();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!open) return;
    // Stays open while a keyboard user is inside it.
    const id = setTimeout(() => {
      if (!box.current?.querySelector(":focus-visible")) setOpen(false);
    }, 3000);
    return () => clearTimeout(id);
  }, [open]);

  // Gone once the first screen is scrolled away, so it never covers what comes after.
  useEffect(() => {
    const check = () => setAway(scrollY > innerHeight / 2);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  return (
    <div ref={box} className="idea-pop" data-open={open || undefined} data-away={away || undefined}>
      <button type="button" className="idea-thumb" aria-expanded={open} aria-label={open ? "Close" : pitches[0]?.[0]} onClick={() => setOpen(!open)}>
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
      </button>
      <IdeaLink />
    </div>
  );
}
