import About from "@/components/About";
import Contact from "@/components/Contact";
import Main from "@/components/Main";
import Portfolio from "@/components/Portfolio";
import { Skills } from "@/components/Skils";
import { useTranslations } from "next-intl";

export default function HomePage() {
  const lang = useTranslations("HomePage");

  return (
    <>
      <Main />
      <About />
      <Skills />
      <Portfolio />
      <Contact />
    </>
  );
}
