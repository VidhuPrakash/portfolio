"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft, Play } from "lucide-react";
import type { Chapter, journeyPage } from "@/lib/data";
import { useProgress } from "./fx";

const when = (c: Chapter) => (c.month ? `${c.month} ${c.year}` : String(c.year));

/** Words as the picture: stretched to fill the box, like the name on the first screen. */
const Giant = ({ text, className }: { text: string; className: string }) => (
  <svg className={className} viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
    <text x="0" y="100" textLength="400" lengthAdjust="spacingAndGlyphs">{text}</text>
  </svg>
);

/** One line on wide screens, stacked on phones so the letters are not squeezed. */
const Title = ({ parts }: { parts: [string, string] }) => (
  <>
    <Giant text={parts.join(" ")} className="giant wide" />
    <Giant text={parts[0]} className="giant narrow first" />
    <Giant text={parts[1]} className="giant narrow" />
  </>
);

/** The stretch of road beside one chapter. Each starts and ends mid-gutter, so they join up. */
function Road({ flip, stop }: { flip: boolean; stop: boolean }) {
  const x = flip ? 104 : 24;
  const d = `M64 0 C64 190 ${x} 250 ${x} 450 C${x} 650 64 710 64 900`;
  return (
    <div className="road" aria-hidden="true">
      <svg viewBox="0 0 128 900" preserveAspectRatio="none">
        <path className="tar" d={d} />
        <path className="dash" d={d} />
        <path className="dash lit" d={d} />
      </svg>
      {stop && <i style={{ left: `${(x / 128) * 100}%` }} />}
    </div>
  );
}

function Shot({ c, flip }: { c: Chapter; flip: boolean }) {
  // 0 as the chapter comes into view from below, 1 once it has left at the top.
  const ref = useProgress<HTMLLIElement>((r, vh) => (vh - r.top) / (r.height + vh));
  return (
    <li ref={ref} id={c.id} className={`shot${flip ? " flip" : ""}${c.cut ? " cut" : ""}${c.year ? "" : " interlude"}`}>
      <Road flip={flip} stop={!!c.year} />
      <article>
        {(c.image || (c.year && !c.cut)) && (
          <div className="frame" style={c.image ? ({ "--r": c.ratio } as CSSProperties) : undefined}>
            {c.image ? (
              <Image src={c.image} alt={c.alt ?? c.title} fill sizes="(max-width: 48rem) 90vw, 45vw" />
            ) : (
              <Giant text={String(c.year)} className="year" />
            )}
          </div>
        )}
        <div className="words">
          {c.act && <p className="act">{c.act}</p>}
          {c.year && <p className="date"><time dateTime={String(c.year)}>{when(c)}</time></p>}
          <h2>{c.title}</h2>
          {c.place && <p className="place">{c.place}</p>}
          <p className="story">{c.story}</p>
        </div>
      </article>
    </li>
  );
}

export default function Journey({ chapters, page, name }: { chapters: Chapter[]; page: typeof journeyPage; name: string }) {
  const [current, setCurrent] = useState("");
  // The first chapter of each year, for the year rail.
  const dated = chapters.filter((c) => c.year);
  const years = dated.filter((c, i) => c.year !== dated[i - 1]?.year);
  const year = chapters.find((c) => c.id === current)?.year;

  useEffect(() => {
    // Going back to the first screen from here should not replay the loading screen.
    document.documentElement.dataset.seen = "";
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-50% 0px -50%" },
    );
    document.querySelectorAll(".shot, .title-card").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="journey">
      <Link className="back" href="/">
        <span aria-hidden="true"><ArrowLeft size={18} /></span>
        Back
      </Link>
      <nav className="bar bottom" aria-label="Years">
        {years.map((c) => (
          <a key={c.year} href={`#${c.id}`} aria-current={c.year === year ? "true" : undefined}>{c.year}</a>
        ))}
      </nav>
      <main>
        <section className="title-card" id="start">
          <h1 className="sr-only">My journey</h1>
          <div className="lettering" aria-hidden="true">
            <Title parts={["MY", "JOURNEY"]} />
          </div>
          <p>{page.intro}</p>
          <a className="play" href={`#${chapters[0].id}`}>
            <span aria-hidden="true"><Play size={18} fill="currentColor" /></span>
            Play
          </a>
        </section>
        <ol>
          {chapters.map((c, i) => (
            <Shot key={c.id} c={c} flip={i % 2 === 1} />
          ))}
        </ol>
        <section className="title-card end">
          <Image src="/hero-1.webp" alt={`${name} today`} width={1228} height={1281} sizes="(max-width: 48rem) 80vw, 30rem" />
          <h2 className="sr-only">To be continued</h2>
          <div className="lettering" aria-hidden="true">
            <Title parts={["TO BE", "CONTINUED"]} />
          </div>
          <p>{page.outro}</p>
          <div>
            <Link className="pill" href="/#contact" onClick={() => sessionStorage.setItem("goto", "contact")}>Get in touch</Link>
            <Link className="plain" href="/">Back to home</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
