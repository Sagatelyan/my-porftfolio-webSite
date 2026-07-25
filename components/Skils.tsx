"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiReact,
} from "react-icons/si";
import HeadTitle from "./HeadTitle";

const SKILLS = [
  {
    name: "HTML5",
    icon: SiHtml5,
    level: 99,
    color: "#E34F26",
    icon_color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: SiCss,
    level: 95,
    color: "#1572B6",
    icon_color: "#1572B6",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    level: 92,
    color: "#F7DF1E",
    icon_color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    level: 88,
    color: "#3178C6",
    icon_color: "#3178C6",
  },
  {
    name: "TailwindCSS",
    icon: SiTailwindcss,
    level: 90,
    color: "#06B6D4",
    icon_color: "#06B6D4",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    level: 87,
    color: "#ffffff",
    icon_color: "",
  },
  {
    name: "React",
    icon: SiReact,
    level: 84,
    color: "#61DAFB",
    icon_color: "#61DAFB",
  },
];

export function Skills() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-15 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <HeadTitle value="stack" />
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--app-font-display)" }}
          >
            {lang("skill_title")}{" "}
            <span className="text-[#0e63b8] dark:text-[#0022ca]">
              {lang("skill_title_span")}{" "}
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            {lang("skill_subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-card border border-border/60 p-5 hover:border-[#0c5fbf] transition-all duration-300 group"
                data-testid={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center border border-border/60 group-hover:border-[#0c5fbf] transition-colors"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <Icon size={22} style={{ color: skill.icon_color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-sm tracking-wide">
                        {skill.name}
                      </span>
                      <motion.span
                        className="text-xs font-mono text-primary"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.08 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="h-1 bg-border/60 overflow-hidden">
                      <motion.div
                        className="h-full"
                        style={{
                          background: `linear-gradient(90deg,  #3b82f6, ${skill.color})`,
                        }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.3 + i * 0.08,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
