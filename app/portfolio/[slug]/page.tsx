import PortfolioHeader from "@/components/PortfolioHeader";
import { projects } from "@/data/projects";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";
import { IoIosCheckmarkCircleOutline, IoMdCloseCircle } from "react-icons/io";
import { LuCalendarRange } from "react-icons/lu";
import { MdOutlineTimer } from "react-icons/md";

import "react-photo-view/dist/react-photo-view.css";
import { PhotoProvider, PhotoView } from "react-photo-view";
import ImageViewer from "@/components/ImageViewer";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PortfolioSingle({ params }: Props) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  const t = await getTranslations("Projects");

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-auto">
      <PortfolioHeader />
      <div className="pt-25 max-w-360 mx-auto flex-wrap flex items-centergap-5 mb-5 px-4">
        <div className="max-w-340 min-h-200 border rounded-2xl flex flex-col gap-5 relative">
          <Link href="/portfolio" className="absolute right-2 top-2">
            <IoMdCloseCircle className="w-8 sm:w-10 h-8 sm:h-10" />
          </Link>
          <div className="flex flex-col items-center sm:items-start justify-center lg:flex-row gap-10 px-5 sm:px-10 pt-5 sm:pt-10">
            <div className="">
              <div
                className="flex w-fit items-center justify-center mb-3 sm:mb-5 rounded-xl bg-accent cursor-pointer
              transition duration-200 hover:opacity-90"
              >
                <span className="text-[12px] sm:text-sm px-4 py-2 text-blue-600 dark:text-cyan-400">
                  {t(`${project.slug}.category`)}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-5">
                {" "}
                {t(`${project.slug}.title`)}
              </h2>
              <span className="text-[16px] sm:text-[18px] font-semibold text-[#545454] dark:text-[#9e9e9e]">
                {t(`${project.slug}.subtitle_span`)}
              </span>
              <p
                className="max-w-160 h-50 overflow-auto mt-5 text-[14px] sm:text-sm leading-6 text-[#545454] dark:text-[#9e9e9e]
              [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-stone-100
            [&::-webkit-scrollbar-thumb]:bg-stone-300
            dark:[&::-webkit-scrollbar-track]:bg-neutral-700
            dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500"
              >
                {t(`${project.slug}.description`)}
              </p>
              <div className="flex flex-col gap-4 py-4">
                <span className="text-sm sm:text-[18px] font-semibold">
                  {t("technalogies")}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {project.skills.map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={skill.title}
                        className="flex items-center gap-1 sm:gap-3 py-2 px-3 sm:px-4 rounded-md bg-accent cursor-pointer
                        transition duration-200 hover:opacity-70"
                      >
                        <Icon
                          className="w-3 sm:w-4 h-3 sm:h-4"
                          style={{ color: skill.icon_color }}
                        />
                        <span className="text-[10px] sm:text-xs">
                          {skill.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-4 mb-2 py-4">
                <span className="font-semibold text-sm sm:text-[18px] ">
                  {t("features")}{" "}
                </span>
                <div className="flex items-center gap-y-4 gap-x-8 flex-wrap max-w-140">
                  {project.marks.map((mark, index) => {
                    return (
                      <div key={index} className="w-55 flex gap-2 items-center">
                        <IoIosCheckmarkCircleOutline className="text-[20px] text-blue-600 dark:text-cyan-400" />
                        <span className="text-[14px] text-[#545454] dark:text-[#9e9e9e]">
                          {mark}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex sm:items-center flex-col sm:flex-row gap-6">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 rounded text-[15px] text-white bg-blue-600 dark:bg-cyan-600 flex items-center justify-center gap-2
                transition duration-300 hover:opacity-70"
                >
                  {t("demo")} <HiMiniArrowTopRightOnSquare size={20} />
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.demo}
                  className="px-4 py-2 text-[15px] rounded border-2 shadow-2xs flex items-center justify-center gap-2
                transition duration-300 hover:scale-105"
                >
                  {t("git")} <FaGithub size={16} />
                </a>
              </div>
            </div>
            <div className="max-w-150">
              <ImageViewer src={project.singleImg} alt="project img" />
            </div>
          </div>
          <div className="h-15 flex items-center justify-between border-t px-10">
            <div className="text-[14px] sm:text-[18px] flex items-center gap-1 sm:gap-1.5 font-light text-[#545454] dark:text-[#9e9e9e]">
              <LuCalendarRange className="w-4 sm:w-5 h-4 sm:h-5" />
              {t(`${project.slug}.date`)}
            </div>
            <div className="text-[#545454] dark:text-[#9e9e9e]"></div>
            <div className="text-[14px] sm:text-[18px] flex items-center gap-1 sm:gap-1.5 font-light text-[#545454] dark:text-[#9e9e9e]">
              <MdOutlineTimer className="w-4 sm:w-5 h-4 sm:h-5" />
              {t(`${project.slug}.time`)}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
