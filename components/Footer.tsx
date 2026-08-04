"use client";

import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { FaVk } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      className="border-t-1 border-[#9fa1a1] dark:border-[#2e2e2f] w-full"
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto py-5 flex max-w-7xl items-center flex-col gap-5 sm:flex-row justify-between p-6 lg:px-8">
        <div>
          <h5 className="text-2xl font-bold">
            <Link href="/">
              <img src="../logo.png" alt="logo" className="w-15 select-none" />
            </Link>
          </h5>
        </div>
        <div>
          <p className="text-sm italic text-[#9e9d9d]">
            {lang("footer_subtitle")}
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="#"
            className="w-8 h-8 border-1 flex items-center justify-center text-gray-600 dark:text-gray-300 transition duration-300 hover:border-blue-600/90 hover:text-blue-600/90 dark:hover:border-cyan-400/70 dark:hover:text-cyan-400/70"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="#"
            className="w-8 h-8 border-1 flex items-center justify-center text-gray-600 dark:text-gray-300 transition duration-300 hover:border-blue-600/90 hover:text-blue-600/90 dark:hover:border-cyan-400/70 dark:hover:text-cyan-400/70"
          >
            <FaVk size={20} />
          </a>
          <a
            href="#"
            className="w-8 h-8 border-1 flex items-center justify-center text-gray-600 dark:text-gray-300 transition duration-300 hover:border-blue-600/90 hover:text-blue-600/90 dark:hover:border-cyan-400/70 dark:hover:text-cyan-400/70"
          >
            <AiFillTikTok size={20} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
