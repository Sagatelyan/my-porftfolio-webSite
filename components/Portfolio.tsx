"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import HeadTitle from "./HeadTitle";
import InfiniteCarousel from "./InfiniteCarousel";
import Link from "next/link";

export default function Portfolio() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "30px" });
  return (
    <section
      id="portfolio"
      className="py-15 sm:py-28 bg-[#FAFAFB] dark:bg-card/20"
    >
      <motion.div
        className="max-w-150 text-center mx-auto flex flex-col items-center mb-15"
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <HeadTitle value="Portfolios" />
        <h3 className="text-4xl md:text-5xl leading-13 font-bold mb-4">
          <span className="text-[#0e63b8] dark:text-[#0022ca]">
            {lang("portfolio_title_span")}{" "}
          </span>
          {lang("portfolio_title")}
        </h3>
        <p className="text-[#a9a9a9] leading-7">{lang("portfolio_subtitle")}</p>
      </motion.div>
      <div className="relative">
        <InfiniteCarousel />
        <div className="w-full h-full flex justify-center items-center bg-[#eee8e870] dark:bg-[#1414149a] absolute left-0 top-0 z-10">
          <motion.span
            ref={ref}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold sm:text-[16px] cursor-pointer
              bg-[linear-gradient(93.66deg,_#194BFD_-15.33%,_#AD13FB_139.21%)]
              px-6 py-3 rounded-3xl duration-300 hover:brightness-75 text-white"
          >
            <Link href="/portfolio">{lang("portfolio_button")}</Link>
          </motion.span>
        </div>
      </div>
    </section>
  );
}
