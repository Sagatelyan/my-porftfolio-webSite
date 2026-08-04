"use client";

import { useTranslations } from "next-intl";
import HeadTitle from "./HeadTitle";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";
import ContactInputs from "./ContactInputs";

export default function Contact() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const boxes = [
    {
      id: 1,
      icon: "mess-icon.png",
      icon_dark: "mess-icon-dark.png",
      title: lang("contact_box_title_1"),
      subtitle: "hello@developer.com",
    },
    {
      id: 2,
      icon: "loc-icon.png",
      icon_dark: "loc-icon-dark.png",
      title: lang("contact_box_title_2"),
      subtitle: "Yerevan, Armenia",
    },
  ];

  return (
    <section id="contact" className="py-15 sm:py-28 px-6">
      <motion.div
        className="w-full flex flex-col text-center items-center justify-center mb-5 sm:mb-20"
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <HeadTitle value="connect" />
        <h3 className="text-4xl leading-13 md:text-5xl font-bold mb-4">
          {lang("contact_title_span")}{" "}
          <span className="text-[#0e63b8] dark:text-[#0022ca]">
            {lang("contact_title")}
          </span>
        </h3>
      </motion.div>
      <div className="max-w-360 mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="w-full flex flex-col md:flex-row gap-6 sm:gap-15">
          <motion.div
            className="w-full flex flex-col gap-6"
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {boxes.map((box) => (
              <div
                key={box.id}
                className="w-full p-3 sm:p-5 dark:bg-[#0E0E11] border-1 dark:border-[#303035] transition duration-300 hover:border-blue-600/90 dark:hover:border-cyan-400/70"
              >
                <div className="flex items-center gap-5">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#f4f4f4] border-1 dark:border-[#222224] flex justify-center items-center dark:bg-[#0E0E11] dark:border-cyan-400/70">
                    <img
                      src={box.icon}
                      alt="icon"
                      className="w-4 sm:w-5 select-none hidden dark:block"
                    />
                    <img
                      src={box.icon_dark}
                      alt="icon"
                      className="w-4 sm:w-5 select-none block dark:hidden"
                    />
                  </div>
                  <div className="flex flex-col g-1 sm:gap-2">
                    <h6 className="text-[10px] sm:text-[12px] uppercase text-[#7c7979]">
                      {box.title}
                    </h6>
                    <span className="text-[14px] sm:text-sm">
                      {box.subtitle}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          <ContactInputs />
        </div>
      </div>
    </section>
  );
}
