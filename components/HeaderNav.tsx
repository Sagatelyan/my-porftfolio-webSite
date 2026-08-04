"use client";

import HeaderMenuItem, { HeaderMenuItemProps } from "./HeaderNavItem";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { PopoverGroup } from "@headlessui/react";
import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import LocaleSwitcher from "./LocaleSwitcher";
import ModeToggle from "./ModeToggle";
import { changeLocaleAction } from "@/app/actions";
import { useLocale, useTranslations } from "next-intl";

interface NavProps {
  navItems: HeaderMenuItemProps[];
}

export default function HeaderMenu({ navItems }: NavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lang = useTranslations("Header");
  const locale = useLocale();

  const menuItems: HeaderMenuItemProps[] = [
    { id: 1, title: `${lang("headeritem_1")}`, path: "#home" },
    { id: 3, title: `${lang("headeritem_3")}`, path: "#about" },
    { id: 2, title: `${lang("headeritem_2")}`, path: "#skills" },
    { id: 5, title: `${lang("headeritem_5")}`, path: "#portfolio" },
    { id: 4, title: `${lang("headeritem_4")}`, path: "#contact" },
  ];

  return (
    <>
      <nav
        aria-label="Global"
        className={
          locale === "arm"
            ? "mx-auto h-20 flex max-w-7xl items-center justify-between p-6 lg:px-8 sm:gap-5"
            : locale === "ru"
              ? "mx-auto h-20 flex max-w-7xl items-center justify-between p-6 lg:px-8 sm:gap-20"
              : "mx-auto h-20 flex max-w-7xl items-center justify-between p-6 lg:px-8 sm:gap-40"
        }
      >
        <div className="flex text-black dark:text-white lg:flex-1">
          <a href="#home">
            <img
              src="logo.png"
              alt="logo"
              className="max-w-16 min-w-16 select-none"
            />
          </a>
        </div>
        <PopoverGroup
          className={
            locale === "en"
              ? "hidden lg:flex lg:gap-x-10"
              : "hidden lg:flex lg:gap-x-5"
          }
        >
          {navItems.map((e) => (
            <HeaderMenuItem key={e.id} title={e.title} path={e.path} />
          ))}
        </PopoverGroup>

        <div className="flex gap-4">
          <div className="flex gap-4">
            <div className="flex justify-center items-center">
              <LocaleSwitcher changeLocaleAction={changeLocaleAction} />
            </div>
            <div>
              <ModeToggle />
            </div>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
            >
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </nav>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel
          className="fixed w-50 inset-y-0 right-0 z-50 overflow-y-auto
          border-l
          bg-[#FAFAF8]
          dark:bg-[#1d1a1a]
          p-6 sm:max-w-100 sm:ring-1 sm:ring-gray-100/10"
        >
          <div className="flex items-center justify-between">
            <div className="flex text-white lg:flex-1">
              <img
                src="logo.png"
                alt="logo"
                className="max-w-10 min-w-10 select-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-400"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-white/10">
              <div className="space-y-2 py-6">
                {menuItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.path}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold
                    dark:text-white dark:hover:bg-white/5 hover:bg-black/5"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </>
  );
}
