"use client";

import { Locale, useLocale } from "next-intl";

type Props = {
  changeLocaleAction: (locale: Locale) => Promise<void>;
};

export default function LocaleSwitcher({ changeLocaleAction }: Props) {
  const locale = useLocale();

  return (
    <div className="sm:w-37 w-28 h-8 flex justify-center items-center gap-1 sm:gap-2 p-2 rounded-2xl border-1 border-blue-300 dark:border-blue-600">
      {["en", "ru", "arm"].map((e) => (
        <span
          key={e}
          onClick={() => changeLocaleAction(e as Locale)}
          className={`px-[5px] sm:px-[8px] py-0.8 rounded-lg text-[12px] sm:text-sm cursor-pointer transition-all duration-200 text-black dark:text-white ${
            locale === e
              ? "bg-blue-300 dark:bg-blue-600 font-semibold"
              : "hover:bg-black/20 dark:hover:bg-white/20"
          }`}
        >
          {e.toUpperCase()}
        </span>
      ))}
    </div>
  );
}
