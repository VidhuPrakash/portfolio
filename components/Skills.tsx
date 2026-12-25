"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { skillCategories } from "@/lib/data";
import { Head, still } from "./fx";

const SkillsOrbit = dynamic(() => import("./three/SkillsOrbit"), { ssr: false });

export default function Skills() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Load the 3D scene only when it is near, and stop drawing it when it is not.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { rootMargin: "200px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="wrap">
      <Head>Skills</Head>
      <div className="toolbox">
        <dl className="rows">
          {skillCategories.map((c, i) => (
            <div key={c.title} className="skill-row">
              <dt>
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{c.title}</button>
              </dt>
              <dd>{c.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <div ref={box} className="orbit" aria-hidden="true">
          {seen && <SkillsOrbit key={active} skills={skillCategories[active].skills} running={visible} spin={!still()} />}
          <p className="tech">Drag to spin. Pick a group to change it.</p>
        </div>
      </div>
    </section>
  );
}
