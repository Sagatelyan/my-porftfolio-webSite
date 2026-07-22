"use client";

import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { IoIosSend } from "react-icons/io";
import { motion } from "framer-motion";

export default function ContactInputs() {
  const lang = useTranslations("HomePage");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const inputs = [
    { id: 1, text: lang("contact_name_input") },
    { id: 2, text: lang("contact_email_input") },
  ];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const isDisabled = !name.trim() || !email.trim() || !message.trim();

  return (
    <motion.form
      className="w-full flex flex-col gap-6"
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7 }}
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor={"name"}
          className="text-[#7c7979] text-[14px] sm:text-[16px] font-bold"
        >
          {lang("contact_name_input")}
        </label>
        <input
          type="text"
          id={"name"}
          placeholder={lang("contact_name_input")}
          className="border-1 px-5 py-3 max-w-150 text-[14px] sm:text-[16px] outline-none transition duration-300 dark:text-white focus:border-blue-600/90 dark:focus:border-cyan-400/70"
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor={"email"}
          className="text-[#7c7979] text-[14px] sm:text-[16px] font-bold"
        >
          {lang("contact_email_input")}
        </label>
        <input
          type="email"
          id={"email"}
          placeholder={lang("contact_email_input")}
          className="border-1 px-5 py-3 max-w-150 text-[14px] sm:text-[16px] outline-none transition duration-300 dark:text-white focus:border-blue-600/90 dark:focus:border-cyan-400/70"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="Message"
          className="text-[#7c7979] text-[14px] sm:text-[16px]  font-bold"
        >
          {lang("contact_textarea")}
        </label>
        <textarea
          id="Message"
          placeholder={lang("contact_textarea")}
          onChange={(e) => setMessage(e.target.value)}
          className="border-1 h-30 px-5 py-3 max-w-150 text-[14px] sm:text-[16px] outline-none resize-none transition duration-300 dark:text-white focus:border-blue-600/90 dark:focus:border-cyan-400/70"
        ></textarea>
      </div>
      <button
        disabled={isDisabled}
        type="submit"
        className={`max-w-150 flex items-center justify-center text-white  dark:text-black gap-2 py-3 rounded-none font-bold text-[14px] sm:text-[16px] transition duration-300 ${
          isDisabled
            ? "bg-[#1da4bf84] dark:bg-[#298da184] cursor-not-allowed"
            : "bg-[#30c6e4] dark:bg-[#0dccf2] dark:hover:bg-[#14c8ecd0]"
        }`}
      >
        {lang("contact_button")}
        <IoIosSend />
      </button>
    </motion.form>
  );
}
