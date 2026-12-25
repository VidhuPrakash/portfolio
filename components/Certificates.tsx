import { Head } from "./fx";
import { certificates } from "@/lib/data";

export default function Certificates() {
  return (
    <section id="certificates" className="wrap calm">
      <Head>Certificates</Head>
      <ul className="rows">
        {certificates.map((c) => (
          <li key={c.id} className="row">
            <h3>{c.title}</h3>
            <p>{c.issuer}, {c.issueDate}</p>
            <p className="links">
              <a href={c.verificationLink} target="_blank" rel="noopener noreferrer">
                Verify<span className="sr-only"> {c.title}</span>
              </a>
            </p>
            <details className="full">
              <summary>What it covered</summary>
              <p>{c.description}</p>
              <p className="tech">{c.skills.join(", ")}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
