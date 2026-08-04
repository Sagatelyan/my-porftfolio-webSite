"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const top_cards = [
  { id: 1, img: "project_1.png" },
  { id: 2, img: "project_2.png" },
  { id: 3, img: "project_3.png" },
  { id: 4, img: "project_4.png" },
  { id: 5, img: "project_5.png" },
  { id: 6, img: "project_6.png" },
];
const bottom_cards = [
  { id: 1, title: "7" },
  { id: 2, title: "8" },
  { id: 3, title: "9" },
  { id: 4, title: "10" },
  { id: 5, title: "11" },
  { id: 6, title: "12" },
];

const groups = Array.from({ length: 4 });

export default function InfiniteCarousel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-20 pointer-events-none" />
      <div className="relative z-10 space-y-12">
        <motion.div
          className="flex overflow-hidden gap-6 bg-[#FAFAFB] dark:bg-card/20"
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          {groups.map((e, groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 gap-6 animate-carousel"
            >
              {top_cards.map((card) => (
                <div
                  key={card.id}
                  className="flex h-40 w-60 sm:h-70 sm:w-100 items-center justify-center rounded-md bg-blue-500 text-4xl font-bold text-white"
                >
                  <img
                    src={card.img}
                    alt="project image"
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex overflow-hidden gap-6"
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          {groups.map((e, groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 gap-6 animate-carousel-reverse"
            >
              {bottom_cards.map((card) => (
                <div
                  key={card.id}
                  className="flex h-50 w-60 sm:h-70 sm:w-100 items-center justify-center rounded-md bg-blue-500 text-4xl font-bold text-white"
                >
                  {card.title}
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
