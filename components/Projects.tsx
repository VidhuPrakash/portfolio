"use client";

import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { personalProjects, companyProjects, featuredProjects } from "@/lib/data";
import { Head, useProgress } from "./fx";

type Project = (typeof personalProjects)[number] | (typeof companyProjects)[number];


const all: Project[] = [...companyProjects, ...personalProjects];
// A title that matches no project is skipped, so a rename in data.ts cannot break the page.
const featured = featuredProjects.flatMap((f) => {
  const project = all.find((p) => p.title === f.title);
  return project ? [{ ...f, project }] : [];
});
const rest = all.filter((p) => !featured.some((f) => f.title === p.title));
const filters = ["All", ...[...new Set(rest.map((p) => p.type))].sort((a, b) => a.localeCompare(b))];
const label = (f: string) => f[0].toUpperCase() + f.slice(1);

function Links({ project }: { project: Project }) {
  return (
    <p className="links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">
          Visit<span className="sr-only"> {project.title}</span>
        </a>
      )}
      {project.github?.map((url, i) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {project.github!.length > 1 ? `Code ${i ? "(back end)" : "(front end)"}` : "Code"}
          <span className="sr-only"> for {project.title}</span>
        </a>
      ))}
    </p>
  );
}

// Pinned on roomy screens: scrolling wipes from one project to the next. Otherwise a plain stack.
function Stage() {
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const last = featured.length - 1;
  const ref = useProgress<HTMLDivElement>(
    (r, vh) => -r.top / (r.height - vh),
    (p) => setActive(Math.round(p * last)),
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 60rem) and (min-height: 38rem) and (prefers-reduced-motion: no-preference)");
    const set = () => setPinned(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (i / (last || 1)) * (el.offsetHeight - innerHeight), behavior: "smooth" });
  };

  return (
    <div ref={ref} className={pinned ? "stage pinned" : "stage"} style={{ "--last": last } as CSSProperties}>
      <div className="stage-view">
        {pinned && (
          <div className="stage-nav wrap-x">
            <p className="counter" aria-hidden="true">{active + 1}<span>/{featured.length}</span></p>
            {featured.map((f, i) => (
              <button key={f.title} type="button" aria-current={i === active} onClick={() => go(i)}>{f.title}</button>
            ))}
          </div>
        )}
        <div className="slides">
          {featured.map(({ title, status, summary, kind, steps, project }, i) => {
            return (
              <article key={title} className="case" data-live={i === active || undefined} inert={pinned && i !== active} style={{ "--i": i } as CSSProperties}>
                <div className="wrap-x case-in">
                  <div className="case-info">
                    <div className="case-name">
                      <h3>{title}</h3>
                      {status && <p className="wip">{status}</p>}
                    </div>
                    <p>{summary}</p>
                    <p className="tech">{project.tech.join(", ")}</p>
                    <details className="full">
                      <summary>Read the full description</summary>
                      <p tabIndex={0} data-lenis-prevent>{project.description}</p>
                    </details>
                    <Links project={project} />
                  </div>
                  <ol className={`viz ${kind}`}>
                    {steps.map(([name, note], n) => (
                      <li key={name} style={{ "--n": n } as CSSProperties}>
                        <b>{name}</b>
                        {note && <span>{note}</span>}
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function More() {
  const [filter, setFilter] = useState("All");
  const [changed, setChanged] = useState(false); // no entrance animation on page load
  const shown = rest.filter((p) => filter === "All" || p.type === filter);
  return (
    <div className="wrap-x more">
      <h3 className="subhead">More projects</h3>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => { setFilter(f); setChanged(true); }}>{label(f)}</button>
        ))}
      </div>
      <ul className="rows">
        {shown.map((project) => (
          // Keyed by filter too, so the list slides in again when the filter changes.
          <li key={`${filter}-${project.type}-${project.id}`} className={changed ? "proj enter" : "proj"}>
            <details className="full">
              <summary>
                <h4>{project.title}</h4>
                <span>{project.subtitle}</span>
              </summary>
              <p>{project.description}</p>
              <p className="tech">{project.tech.join(", ")}</p>
            </details>
            <Links project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap"><Head>Selected work</Head></div>
      <Stage />
      <More />
    </section>
  );
}
