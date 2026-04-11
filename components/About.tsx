"use client";

import { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { Code, Coffee, Lightbulb, Monitor, Rocket, Zap } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

const AboutStars = dynamic(() => import("./three/AboutStars"), { ssr: false });

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function About() {
  const { resolvedTheme } = useTheme();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(resolvedTheme !== "light");
  }, [resolvedTheme]);

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      <Suspense fallback={null}>
        <AboutStars isDark={isDark} />
      </Suspense>

      <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={0}
            variants={fadeUp}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-mono text-vintage-text mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-vintage-accent mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0.1}
              variants={fadeUp}
            >
              <p className="text-lg text-vintage-muted leading-relaxed hover:text-vintage-text transition-colors">
                {personalInfo.aboutOne}
              </p>
              <p className="text-lg text-vintage-muted leading-relaxed hover:text-vintage-text transition-colors">
                {personalInfo.aboutTwo}
              </p>

              <div className="flex space-x-4 pt-4">
                <Monitor className="w-6 h-6 text-vintage-accent interactive-scale cursor-pointer hover:rotate-on-hover" />
                <Coffee className="w-6 h-6 text-vintage-accent interactive-scale cursor-pointer pulse-on-hover" />
                <Rocket className="w-6 h-6 text-vintage-accent interactive-scale cursor-pointer animate-float" />
                <Zap className="w-6 h-6 text-vintage-accent interactive-scale cursor-pointer hover:rotate-on-hover" />
              </div>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  icon: Code,
                  title: "Clean Code",
                  desc: "Writing maintainable, scalable, and efficient code",
                  delay: 0.15,
                },
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  desc: "Always exploring new technologies and methodologies",
                  delay: 0.25,
                },
                {
                  icon: Coffee,
                  title: "Collaboration",
                  desc: "Working effectively with teams to deliver great products",
                  delay: 0.35,
                },
              ].map(({ icon: Icon, title, desc, delay }) => (
                <motion.div
                  key={title}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-vintage-card border border-vintage-border hover:border-vintage-accent transition-all duration-300 hover-lift interactive-scale glow-effect"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  custom={delay}
                  variants={fadeUp}
                >
                  <Icon className="w-8 h-8 text-vintage-accent mt-1" />
                  <div>
                    <h3 className="font-semibold text-vintage-text font-mono mb-2">
                      {title}
                    </h3>
                    <p className="text-vintage-muted">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
      </div>
    </section>
  );
}

