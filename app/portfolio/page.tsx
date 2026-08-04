"use client";

import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioProject, {
  PoPortfolioProjectProps,
} from "@/components/PortfolioProject";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { projects } from "@/data/projects";

const icons = {
  html: <SiHtml5 />,
  css: <SiCss />,
  js: <SiJavascript />,
  next: <SiNextdotjs />,
  react: <SiReact />,
  tailwind: <SiTailwindcss />,
  typescript: <SiTypescript />,
};

export default function page() {
  const lang = useTranslations("HomePage");

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.4,
      },
    },
  };

  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div className="flex-auto px-3">
      <PortfolioHeader />
      <motion.div
        className="pt-30 max-w-360 mx-auto flex-wrap flex items-center justify-center gap-5 mb-10 sm:mb-20"
        ref={ref}
        variants={container}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
      >
        {projects.map((e) => (
          <PortfolioProject
            key={e.slug}
            slug={e.slug}
            skills={e.skills}
            img={e.img}
            git={e.git}
            demo={e.demo}
          />
        ))}
      </motion.div>
    </div>
  );
}
