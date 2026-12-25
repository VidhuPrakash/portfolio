"use client";

import { experiences } from "@/lib/data";
import { Head, useProgress } from "./fx";

export default function Experience() {
  const ref = useProgress<HTMLDivElement>((r, vh) => (vh * 0.75 - r.top) / r.height);
  return (
    <section id="experience" className="wrap">
      <Head>Experience</Head>
      <div ref={ref} className="rows timeline">
        {experiences.map((job, i) => (
          <details key={job.id} className="job" open={i === 0}>
            <summary>
              <h3 className="job-title">{job.title}</h3>
              <span>{job.company}</span>
              <span className="tech">{job.period}</span>
            </summary>
            <p>{job.description}</p>
            <ul>
              {job.achievements.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
