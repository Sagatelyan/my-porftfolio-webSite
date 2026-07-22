"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function Main() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="home"
      className="max-w-360 m-auto pt-60 px-2 lg:pt-90 mb-10 xl:mb-40 2xl:mb-70"
    >
      <motion.div
        className="max-w-300 flex gap:0 sm:gap-15 flex-col items-center px-10
        dark:bg-[linear-gradient(232.96deg,_#17171A_27.06%,_rgba(23,23,26,0)_92.12%)] relative lg:flex-row lg:gap-0 lg:h-80"
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="relative pt-10 absolute left-0 top-[-120px] sm:top-[-90px] lg:top-[-120px]">
          <h1 className="text-3xl lg:text-5xl lg:leading-16 leading-12">
            {lang("title")} <br />
            <span className="text-[#0e63b8] dark:text-[#0022ca] font-bold">
              {lang("title_span")}
            </span>
          </h1>
          <p className="text-base text-[#a9a9a9] mb-6">{lang("subtitle")}</p>
          <div className="flex items-center flex-col pt-5 sm:flex-row gap-8">
            <button
              className="text-sm font-bold sm:text-[16px] cursor-pointer
              bg-[linear-gradient(93.66deg,_#194BFD_-15.33%,_#AD13FB_139.21%)]
              px-6 py-3 rounded-3xl duration-300 hover:opacity-[0.75] text-white"
            >
              {lang("main_button")}
            </button>
            <a
              href="#"
              className="flex font-bold items-center justify-center text-sm sm:text-[16px] gap-3 duration-400 hover:gap-5 p-3"
            >
              {lang("main_link")} <ArrowRight />
            </a>
          </div>
        </div>
        <div className="max-w-140 w-full relative">
          <div className="relative w-full aspect-square">
            <img
              src="main-me.png"
              alt="Me"
              className="
              absolute
              w-full
              h-auto
              left-0
              top-[-33%]
              select-none
              "
            />
            <motion.div
              className="w-[50px] h-[50px] sm:h-[80px] sm:w-[70px] bg-[#3b80c5] dark:bg-[#2845b8]
         [mask:radial-gradient(#0000_71%,#000_72%)_10000%_10000%/99.5%_99.5%] absolute right-0 top-0"
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
            ></motion.div>
            <motion.div
              className="h-[80px] w-[70px] bg-[#3b80c5] dark:bg-[#2845b8]
         [mask:radial-gradient(#0000_71%,#000_72%)_10000%_10000%/99.5%_99.5%] absolute bottom-45 left-[-50px] hidden sm:block
         "
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            ></motion.div>
            <motion.div
              className="w-[50px] h-[50px] sm:h-[80px] sm:w-[70px] bg-[#3b80c5] dark:bg-[#2845b8]
         [mask:radial-gradient(#0000_71%,#000_72%)_10000%_10000%/99.5%_99.5%] absolute left-0 top-[-30px] "
              ref={ref}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 1 }}
            ></motion.div>
            <img
              src="shape.png"
              alt="shape"
              className="select-none absolute left-15 bottom-35 hidden sm:block"
            />
            <div className="flex items-center justify-center items-center absolute top-15 right-[-100px]  sm:right-[-40px] sm:top-40 z-10">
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
                  bg-[#ffffff]
                  [mask:radial-gradient(#0000_71%,#000_72%)_10000%_10000%/99.5%_99.5%]
                  "
                ></div>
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
      bg-[#dad9d9]
      shadow-lg shadow-[#4550EE]/15
      [mask:radial-gradient(#0000_71%,#000_72%)_10000%_10000%/99.5%_99.5%]
    "
                ></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
