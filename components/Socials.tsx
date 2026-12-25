import { useEffect, useState, type CSSProperties } from "react";
import { Facebook, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { builds, personalInfo, pitches } from "@/lib/data";
import { magnet, still } from "./fx";

const socials = [
  ["GitHub", personalInfo.social.github, Github],
  ["LinkedIn", personalInfo.social.linkedin, Linkedin],
  ["Instagram", personalInfo.social.instagram, Instagram],
  ["Facebook", personalInfo.social.facebook, Facebook],
] as const;

// The word sits in three slices that turn like layers of a Rubik's cube, the middle one the other way.
const slices = (word: string, face: "in" | "out") =>
  [0, 1, 2].map((s) => (
    <i key={face + s} className={face} style={{ "--s": s, "--turn": s === 1 ? -1 : 1 } as CSSProperties}>{word}</i>
  ));


// WhatsApp wants the number as digits only, country code first.
const whatsapp = `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}?text=${encodeURIComponent(personalInfo.whatsappMessage)}`;


// One slot per pitch: a 0.9s blend in, then held until the next takes over. Built here so any number of pitches works.
const slot = 100 / pitches.length, fade = 18 / pitches.length;
const blend = `@keyframes pitch{0%,${slot + fade}%,100%{opacity:0;filter:blur(6px)}${fade}%,${slot}%{opacity:1;filter:blur(0)}}`;

export function IdeaLink() {
  return (
    <a className="idea" href={whatsapp} target="_blank" rel="noopener noreferrer">
      <span className="idea-mark">
        <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="idea-text" style={{ "--count": pitches.length } as CSSProperties}>
        {pitches.map(([ask, answer], i) => (
          <span key={ask} className="pitch" aria-hidden={i > 0} style={{ "--n": i } as CSSProperties}>
            <strong>{ask}</strong> {answer}
          </span>
        ))}
      </span>
      <span className="sr-only"> (opens WhatsApp)</span>
      {pitches.length > 1 && <style>{blend}</style>}
    </a>
  );
}

export function Intro() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (still()) return;
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <p className="statement">
        <span className="sr-only">{personalInfo.buildLead} {builds.join(", ")}, {personalInfo.buildTail}</span>
        <span aria-hidden="true">
          <b>{personalInfo.buildLead}</b>
          <b>
            <span key={tick} className="cube">
              {tick > 0 && slices(builds[(tick - 1) % builds.length], "out")}
              {slices(builds[tick % builds.length], "in")}
            </span>
          </b>
          <span>{personalInfo.buildTail}</span>
        </span>
      </p>
      <div className="actions">
        <a className="btn" href="#contact" {...magnet}>Get in touch</a>
        <a className="btn btn-quiet" href={personalInfo.resume} target="_blank" rel="noopener noreferrer" {...magnet}>
          Read my résumé
        </a>
      </div>
      <IdeaLink />
    </>
  );
}

export default function Socials() {
  return (
    <ul className="socials">
      {socials.map(([name, url, Icon]) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} {...magnet}>
            <Icon size={20} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
