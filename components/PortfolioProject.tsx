"use client";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";
import { FaCode } from "react-icons/fa";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { RxArrowTopRight } from "react-icons/rx";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { IconType } from "react-icons";

export interface PoPortfolioProjectProps {
  git: string;
  demo: string;
  slug: string;
  img: string;
  skills: {
    title: string;
    icon: IconType;
    icon_color: string;
  }[];
}

export default function PortfolioProject({
  slug,
  skills,
  img,
  git,
  demo,
}: PoPortfolioProjectProps) {
  const item = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    show: {
      opacity: 1,
      scale: 1,
    },
  };

  const t = useTranslations("Projects");

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "100px" });

  return (
    <motion.div
      variants={item}
      transition={{ duration: 0.6 }}
      className="group w-90 sm:w-100 h-110 sm:h-125 rounded overflow-hidden bg-card border-2 shadow-xl relative"
    >
      <Link href={`/portfolio/${slug}`}>
        <HiMiniArrowTopRightOnSquare className="text-[16px] sm:text-[25px] absolute right-3 top-3" />
      </Link>
      <Link href={`/portfolio/${slug}`}>
        <div className="w-full h-[42%] p-1 sm:p-2">
          <img
            src={img}
            alt={t(`${slug}.title`)}
            className="w-full h-full rounded-md border select-none"
          />
        </div>
      </Link>
      <Link
        href={`/portfolio/${slug}`}
        className="h-[44%] px-3 sm:px-7 sm:py-2 flex flex-col gap-2"
      >
        <div className="flex items-center gap-2">
          <h4 className="text-xl sm:text-2xl font-bold">
            {t(`${slug}.title`)}
          </h4>
          <div className="flex items-center justify-center rounded-xl bg-accent transition duration-200 hover:opacity-70">
            <span className="text-[12px] px-3 py-2 text-blue-600 dark:text-cyan-400">
              {t(`${slug}.category`)}
            </span>
          </div>
        </div>
        <p className="min-h-24 sm:min-h-26 text-[12px] sm:text-[14px] text-[#484848] dark:text-[#bfbfbf]">
          {t(`${slug}.subtitle`)}
        </p>
        <div className="flex flex-col gap-1 border-y py-1 sm:py-2">
          <span className="text-sm italic font-bold text-[#484848] dark:text-[#a9a5a5]">
            {t("technalogies")}
          </span>
          <div className="flex items-center gap-2">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.title}
                  className="flex items-center gap-1 py-2 px-3 rounded-2xl bg-accent cursor-pointer
                  transition duration-200 hover:opacity-70"
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: skill.icon_color }}
                  />
                  <span className="text-[10px] sm:text-xs">{skill.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Link>
      <div className="w-full flex justify-between px-5 absolute bottom-1 sm:bottom-3">
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-1 text-blue-600 dark:text-cyan-400"
        >
          <RxArrowTopRight size={20} />
          {t("card_demo")}
        </a>
        <a
          href={git}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-1 font-bold"
        >
          <FaCode size={20} />
          {t("code")}
        </a>
      </div>
    </motion.div>
  );
}
