import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { builds, journeyPage, personalInfo } from "@/lib/data";
import Socials from "./Socials";

const words = personalInfo.headline.split(" ");

/** The second screen: the details beside the portrait. */
export default function About({ hidden }: { hidden: boolean }) {
  return (
    <section id="about" className="scene" inert={hidden}>
      <h2 className="sr-only">About</h2>
      <p className="big fill rise-1" style={{ "--n": words.length } as CSSProperties}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span style={{ "--i": i } as CSSProperties}>{w}</span>{" "}
          </Fragment>
        ))}
      </p>
      <p className="note rise-2">{personalInfo.aboutTwo}</p>
      <div className="offer rise-2">
        <p>{personalInfo.freelance}</p>
        <p>{builds.join("\u00a0· ")}</p>
      </div>
      <div className="rise-3">
        <Socials />
        <Link className="journey-link" href="/journey">
          <span aria-hidden="true"><Play size={16} fill="currentColor" /></span>
          {journeyPage.label}
        </Link>
      </div>
    </section>
  );
}
