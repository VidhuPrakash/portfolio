import { Head } from "./fx";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="wrap calm">
      <Head>Education</Head>
      <ul className="rows">
        {education.map((e) => (
          <li key={e.id} className="row">
            <h3>{e.degree}</h3>
            <p>{e.institution}</p>
            <p className="tech">{[e.period, e.gpa].filter(Boolean).join(", ")}</p>
            {e.description && (
              <details className="full">
                <summary>Details</summary>
                <p>{e.description}</p>
                {e.achievements && <ul>{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>}
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
