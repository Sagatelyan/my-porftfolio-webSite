import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Portfolio from "@/components/Portfolio";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Skills } from "@/components/Skils";
import { useTranslations } from "next-intl";

export default function HomePage() {
  const lang = useTranslations("HomePage");

  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <div className="flex flex-col overflow-hidden min-h-full">
          <Header />
          <Home />
          <About />
          <Skills />
          <Portfolio />
          <Contact />
        </div>
      </ThemeProvider>
    </>
  );
}
