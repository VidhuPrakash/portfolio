"use client";

import { useEffect, useRef } from "react";
import { still } from "./fx";

// Each column types this downward.
const CODE = [
  "const app = express();",
  "export default function Page() {}",
  "const [data, setData] = useState([]);",
  "await db.query(sql);",
  "useEffect(() => fetchData(), []);",
  "return res.json({ ok: true });",
  "items.map((item) => item.id);",
  "import React from 'react';",
  "const sum = (a, b) => a + b;",
].join("  ");
const CELL = 14;

/** Falling JavaScript, visible inside the hero name, never over the portrait. */
export default function Matrix() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (still()) return;
    const hero = canvas.closest<HTMLElement>(".hero")!;
    const ctx = canvas.getContext("2d")!;
    const rain = document.createElement("canvas"), rctx = rain.getContext("2d")!;
    const photo = hero.querySelector<HTMLImageElement>(".person img")!;
    // The cut-out (name minus portrait) is redrawn only when one of them moves, not on every frame.
    const mask = document.createElement("canvas"), mctx = mask.getContext("2d")!;
    let drops: number[] = [], at: number[] = [], frame = 0, last = 0, visible = true, drawn = "";

    const step = () => {
    // Fade old glyphs to leave trails, then add one new glyph per column.
    rctx.globalCompositeOperation = "destination-out";
    rctx.fillStyle = "rgb(0 0 0 / 0.14)";
    rctx.fillRect(0, 0, rain.width, rain.height);
    rctx.globalCompositeOperation = "source-over";
    rctx.font = `600 ${CELL}px ui-monospace, monospace`;
    const light = document.documentElement.dataset.theme === "light";
    drops.forEach((row, i) => {
      rctx.fillStyle = Math.random() > 0.93 ? (light ? "#170b04" : "#fff4e6") : light ? "#b83f00" : "#ff8a2a";
      rctx.fillText(CODE[at[i]++ % CODE.length], i * CELL, row * CELL);
      drops[i] = row * CELL > rain.height && Math.random() > 0.96 ? 0 : row + 1;
    });
    };

    const resize = () => {
      canvas.width = rain.width = mask.width = hero.clientWidth;
      canvas.height = rain.height = mask.height = hero.clientHeight;
      drawn = "";
      drops = Array.from({ length: Math.ceil(rain.width / CELL) }, () => Math.floor(Math.random() * (rain.height / CELL)));
      at = drops.map(() => (Math.random() * CODE.length) | 0);
      // Start with trails already on screen.
      for (let i = 0; i < 30; i++) step();
    };

    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || t - last < 55) return; // about 18 steps a second
      last = t;
      // Scrolling hands the hero over to the smoke.
      const fade = 1 - (Number(hero.closest<HTMLElement>(".hero-track")!.style.getPropertyValue("--p")) || 0) * 2.6;
      canvas.style.opacity = String(Math.max(0, fade));
      if (fade <= 0) return;

      step();

      const host = canvas.getBoundingClientRect();
      const words = [...hero.querySelectorAll<SVGSVGElement>(".name .word")];
      const ready = photo.complete && photo.naturalWidth > 0;
      const now = [...words, photo].map((el) => {
        const r = el.getBoundingClientRect();
        return `${Math.round(r.left - host.left)},${Math.round(r.top - host.top)},${Math.round(r.width)},${Math.round(r.height)}`;
      }).join() + ready;
      if (now !== drawn) {
        drawn = now;
        mctx.clearRect(0, 0, mask.width, mask.height);
        mctx.globalCompositeOperation = "source-over";
        mctx.fillStyle = "#000";
        words.forEach((svg) => {
          const r = svg.getBoundingClientRect(), word = svg.textContent!;
          mctx.save();
          mctx.font = `800 125px ${getComputedStyle(svg.querySelector("text")!).fontFamily}`;
          mctx.translate(r.left - host.left, r.bottom - host.top);
          mctx.scale(r.width / mctx.measureText(word).width, r.height / 100);
          mctx.fillText(word, 0, 0);
          mctx.restore();
        });
        if (ready) {
          const r = photo.getBoundingClientRect();
          const box = [r.left - host.left, r.top - host.top, r.width, r.height] as const;
          // Three passes clear the soft edges too, so no glyph sits on the photo.
          mctx.globalCompositeOperation = "destination-out";
          for (let i = 0; i < 3; i++) mctx.drawImage(photo, ...box);
        }
      }
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(rain, 0, 0);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(hero);
    addEventListener("resize", resize);
    // The name font can arrive late, which changes the shape of the cut-out.
    document.fonts.ready.then(() => (drawn = ""));
    // Draw nothing until the intro card has finished opening: the two together made it stutter.
    let gone = false;
    const boot = setTimeout(async () => {
      // Decode the portrait off the main thread first, or the first cut-out stalls the page.
      await photo.decode().catch(() => {});
      if (gone) return;
      resize();
      canvas.classList.add("on");
      frame = requestAnimationFrame(draw);
    }, "seen" in document.documentElement.dataset ? 2100 : 3300); // after the signature and the card
    return () => {
      gone = true;
      clearTimeout(boot);
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="matrix" aria-hidden="true" />;
}
