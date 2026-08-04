"use client";

import { motion } from "framer-motion";
import { HeaderMenuItemProps } from "./HeaderNavItem";
import HeaderMenu from "./HeaderNav";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function Header() {
  const l = useTranslations("Header");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "100px" });

  const menuItems: HeaderMenuItemProps[] = [
    { id: 1, title: `${l("headeritem_1")}`, path: "#home" },
    { id: 3, title: `${l("headeritem_3")}`, path: "#about" },
    { id: 2, title: `${l("headeritem_2")}`, path: "#skills" },
    { id: 5, title: `${l("headeritem_5")}`, path: "#portfolio" },
    { id: 4, title: `${l("headeritem_4")}`, path: "#contact" },
  ];

  return (
    <motion.header
      ref={ref}
      initial={{ opacity: 0, y: -60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="dark:bg-[#0e0d0d] border-b-1 border-[#E0E4E9] bg-white dark:border-[#2e2e2f] w-full fixed z-50 left-1/4096"
    >
      <div>
        <HeaderMenu navItems={menuItems} />
      </div>
    </motion.header>
  );
}
