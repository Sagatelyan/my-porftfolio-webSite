"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="home"
      className="max-w-360 m-auto px-2 pt-60 lg:pt-90 pb-0 sm:pb-40"
    >
      <motion.div
        className="max-w-340 min-h-205 lg:min-h-80 flex gap:0 sm:gap-15 flex-col items-center px-3 sm:px-10
        dark:bg-[linear-gradient(232.96deg,_#17171A_27.06%,_rgba(23,23,26,0)_92.12%)]
        relative lg:flex-row lg:gap-0 lg:h-80"
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="relative lg:max-w-[55%] max-w-full pt-10 z-30 left-0 top-[-120px] sm:top-[-90px] lg:top-[-110px]">
          <h1 className="text-3xl flex items-center gap-1 font-bold lg:text-5xl lg:leading-16 leading-12">
            {lang("title—hello")}
            <span className="text-5xl lg:text-7xl text-[#0e63b8] dark:text-[#0022ca] font-bold animate-caret-blink">
              !
            </span>
          </h1>
          <h1 className="text-2xl lg:text-5xl lg:leading-16 leading-12">
            {lang("title")} <br />
            <span className="text-[#0e63b8] dark:text-[#0022ca] font-bold">
              {lang("title_span")}
            </span>
          </h1>
          <p className="text-[14px] sm:text-[16px] text-[#a9a9a9] mb-2 sm:mb-6">
            {lang("subtitle")}
          </p>
          <div className="flex items-center flex-col pt-5 sm:flex-row gap-3 sm:gap-8">
            <Link
              href="/portfolio"
              className="flex font-bold items-center justify-center text-sm sm:text-[16px] gap-3 duration-400 hover:gap-5 p-3"
            >
              {lang("main_link")} <ArrowRight />
            </Link>
            <a
              href="#contact"
              className="text-sm font-bold sm:text-[16px] cursor-pointer
              bg-[linear-gradient(93.66deg,_#194BFD_-15.33%,_#AD13FB_139.21%)]
              px-6 py-3 rounded-3xl duration-300 hover:opacity-[0.75] text-white"
            >
              {lang("main_button")}
            </a>
          </div>
        </div>
        <div className="w-full lg:w-[40%] lg:min-w-150 md:min-w-130 sm:min-w-110 min-w-100 aspect-video rounded-t-full flex items-center justify-center bg-[#ebeaeab4] absolute right-0 bottom-[0%] dark:bg-transparent sm:bg-[#ebeaeab4] md:bg-transparent lg:bg-[#ebeaeab4]">
          <div
            className="
            w-[60%] lg:w-full md:min-w-130 sm:min-w-110 min-w-100 aspect-square
            bg-center bg-no-repeat bg-cover bg-[url('/main-me.png')] absolute bottom-0"
          >
            <motion.div
              className="w-15 aspect-square bg-center bg-no-repeat bg-cover bg-[url('/romb_icon_dark.png')] absolute sm:left-0 left-10 sm:top-20 top-40"
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
            ></motion.div>
            <motion.div
              className="w-15 aspect-square bg-center bg-no-repeat bg-cover bg-[url('/romb_icon_dark.png')] absolute right-2 sm:right-10 bottom-50 sm:bottom-60"
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            ></motion.div>
            <motion.div
              className="w-15 aspect-square bg-center bg-no-repeat bg-cover bg-[url('/romb_icon_dark.png')] absolute right-20 sm:right-30 top-3 sm:top-10"
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            ></motion.div>
            <motion.div
              className="w-20 aspect-square bg-center bg-no-repeat bg-cover bg-[url('/figure.png')] absolute left-13 sm:left-20 bottom-10"
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 2 }}
            ></motion.div>
            <motion.div
              className="flex justify-center items-center absolute right-[-30px] bottom-[-40px]"
              ref={ref}
              initial={{ opacity: 0, rotate: 360 }}
              animate={inView ? { opacity: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 2 }}
            >
              <div className="relative hidden dark:block">
                <svg viewBox="0 0 300 300" className="w-72 h-72">
                  <radialGradient
                    id="circleGradient"
                    cx="50%"
                    cy="12.94%"
                    r="87.06%"
                  >
                    <stop offset="0%" stopColor="#AD13FB" />
                    <stop offset="47.4%" stopColor="#3313FB" />
                    <stop offset="100%" stopColor="#AF11FF" />
                  </radialGradient>

                  <circle
                    cx="150"
                    cy="150"
                    r="80"
                    fill="none"
                    stroke="url(#circleGradient)"
                    strokeWidth="2"
                  />

                  <defs>
                    <path
                      id="circlePath"
                      d="
                    M150 150
                    m-60 0
                    a60 60 0 1 1 120 0
                    a60 60 0 1 1 -120 0
                  "
                    />
                  </defs>

                  <text
                    fill="white"
                    fontSize="16"
                    letterSpacing="5.8"
                    transform="rotate(-70 150 150)"
                  >
                    <textPath href="#circlePath">
                      {lang("circle_text")}
                    </textPath>
                  </text>
                </svg>
                <div
                  className="
                  absolute left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  h-[50px] w-[50px]
                  "
                >
                  <img src="romb_icon_dark.png" alt="icon" />
                </div>
              </div>
              <div className="relative dark:hidden block">
                <svg viewBox="0 0 300 300" className="w-72 h-72">
                  <defs>
                    <radialGradient id="circleGrad" cx="50%" cy="15%" r="90%">
                      <stop offset="0%" stopColor="#AAB6FF" />
                      <stop offset="45%" stopColor="#6E7CFF" />
                      <stop offset="100%" stopColor="#4550EE" />
                    </radialGradient>
                    <path
                      id="circlePath"
                      d="
          M150 150
          m-60 0
          a60 60 0 1 1 120 0
          a60 60 0 1 1 -120 0
        "
                    />
                  </defs>

                  <circle
                    cx="150"
                    cy="150"
                    r="80"
                    fill="white"
                    stroke="url(#circleGrad)"
                    strokeWidth="2"
                  />

                  <text
                    fill="black"
                    fontSize="16"
                    fontWeight="600"
                    letterSpacing="5.8"
                    transform="rotate(-70 150 150)"
                  >
                    <textPath href="#circlePath">
                      {lang("circle_text")}
                    </textPath>
                  </text>
                </svg>

                <div
                  className="
                  absolute left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  h-[50px] w-[50px]
                "
                >
                  <img src="romb_icon.png" alt="icon" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
