import Link from "next/link";
import { Play } from "lucide-react";
import { builds, journeyPage, personalInfo } from "@/lib/data";
import Socials from "./Socials";

/** The second screen: the details beside the portrait. */
export default function About({ hidden }: { hidden: boolean }) {
  return (
    <section id="about" className="scene" inert={hidden}>
      <h2 className="sr-only">About</h2>
      <p className="big rise-1">{personalInfo.headline}</p>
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
