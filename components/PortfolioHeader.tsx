"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { PopoverGroup } from "@headlessui/react";
import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import LocaleSwitcher from "./LocaleSwitcher";
import ModeToggle from "./ModeToggle";
import { changeLocaleAction } from "@/app/actions";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

export default function PortfolioHeader() {
  const lang = useTranslations("Header");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "100px" });

  return (
    <motion.header
      ref={ref}
      initial={{ opacity: 0, y: -60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="dark:bg-[#0e0d0d] border-b-1 border-[#E0E4E9] bg-white dark:border-[#2e2e2f] w-full fixed z-50 left-1/4096"
    >
      <nav
        aria-label="Global"
        className="mx-auto h-20 flex max-w-7xl items-center justify-between p-6 lg:px-8 sm:gap-40"
      >
        <div className="flex text-black dark:text-white lg:flex-1">
          <Link href="/">
            <img
              src="../logo.png"
              alt="logo"
              className="max-w-16 min-w-16 select-none"
            />
          </Link>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-10"></PopoverGroup>
        <div className="flex gap-4">
          <div className="flex gap-4">
            <div className="flex justify-center items-center">
              <LocaleSwitcher changeLocaleAction={changeLocaleAction} />
            </div>
            <div>
              <ModeToggle />
            </div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
