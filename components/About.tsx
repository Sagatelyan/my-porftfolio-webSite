"use client";

import { useTranslations } from "next-intl";
import AboutBox from "./AboutBox";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const lang = useTranslations("HomePage");

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const aboutBoxes = [
    {
      id: 1,
      icon: "tec-icon.png",
      title: "7+",
      subtitle: lang("about_box_title_1"),
    },
    {
      id: 2,
      icon: "year-icon.png",
      title: "3+",
      subtitle: lang("about_box_title_2"),
    },
    {
      id: 3,
      icon: "proj-icon.png",
      title: "20+",
      subtitle: lang("about_box_title_3"),
    },
  ];

  return (
    <section
      id="about"
      className="sm:py-30 py-15 px-5 sm:px-8 bg-[#FAFAFB] dark:bg-card/20"
    >
      <motion.div
        className="max-w-360 mx-auto flex flex-col lg:flex-row items-center gap-20"
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="lg:w-[50%] flex flex-col gap-4">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-24 bg-gradient-to-l from-transparent via-blue-600/70 to-blue-600 dark:via-cyan-400/70 dark:to-cyan-400" />
            <span className="dark:text-cyan-400 text-blue-600 uppercase tracking-[0.35em] text-xs font-semibold">
              who i am
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-2 leading-13">
            <span className=" text-[#0e63b8] dark:text-[#0022ca]">
              {lang("about_title_span")}{" "}
            </span>
            {lang("about_title")}
          </h2>
          <p className="text-[#a9a9a9] leading-7">{lang("about_subtitle")}</p>
        </div>
        <div>
          <div className="flex flex-wrap lg:flex-nowrap justify-center items-center gap-10 mb-10">
            {aboutBoxes.map((box) => (
              <AboutBox
                key={box.id}
                icon={box.icon}
                title={box.title}
                subtitle={box.subtitle}
              />
            ))}
          </div>
          <div className="w-full border bg-[#ffffff] dark:bg-gradient-to-b dark:from-[#13161B] dark:via-[#0F1217] dark:to-[#0B0D11] px-5 py-8">
            <div className="flex flex-col gap-1 text-sm sm:text-lg text-[#a39e9e]">
              <p>
                const{" "}
                <span className="text-blue-600 dark:text-white font-bold">
                  developer
                </span>{" "}
                = <span className="text-cyan-400/70">{`{`}</span>
              </p>
              <p>
                skills: [{" "}
                <span className="text-cyan-400/70">'React', 'Next.js'</span> ],
              </p>
              <p>
                loves: <span className="text-cyan-400/70">'clean code'</span>
              </p>
              <p>
                <span className="text-cyan-400/70">{`}`} </span>;
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
