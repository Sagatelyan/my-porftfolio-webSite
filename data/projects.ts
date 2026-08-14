import { getTranslations } from "next-intl/server";
import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiShadcnui,
} from "react-icons/si";

export const projects = [
  {
    id: 1,
    slug: "real-estate-landing-page",
    img: "project_1.png",
    singleImg: "../single_project_1.png",
    skills: [
      {
        title: "HTML5",
        icon: SiHtml5,
        icon_color: "#E34F26",
      },
      {
        title: "CSS3",
        icon: SiCss,
        icon_color: "#1572B6",
      },
      {
        title: "JavaScript",
        icon: SiJavascript,
        icon_color: "#F7DF1E",
      },
    ],
    marks: [
      "Clean and maintainable code",
      "Pixel-perfect",
      "Cross-browser compatibility",
      "responsive design",
      "Dark/Light theme",
    ],
    git: "https://github.com/Sagatelyan/Estatein",
    demo: "https://estatein-orcin.vercel.app/",
  },
  {
    id: 2,
    slug: "modern-admin-dashboard-landing-page",
    img: "project_2.png",
    singleImg: "../single_project_2.png",
    skills: [
      {
        title: "React JS",
        icon: SiReact,
        icon_color: "#E34F26",
      },
      {
        title: "Tailwind CSS",
        icon: SiTailwindcss,
        icon_color: "#06B6D4",
      },
      {
        title: "Shadcn UI",
        icon: SiShadcnui,
        icon_color: "",
      },
    ],
    marks: [
      "Clean and maintainable code",
      "Pixel-perfect",
      "Cross-browser compatibility",
      "responsive design",
      "Dark/Light theme",
    ],
    git: "https://github.com/Sagatelyan/next-dashboard",
    demo: "https://next-dashboard-oehwi17n3-kjvu.vercel.app",
  },
  {
    id: 3,
    slug: "ai-startup-kit-seo-saas-landing-page",
    img: "project_3.png",
    singleImg: "../single_project_3.png",
    skills: [
      {
        title: "HTML5",
        icon: SiHtml5,
        icon_color: "#E34F26",
      },
      {
        title: "CSS3",
        icon: SiCss,
        icon_color: "#1572B6",
      },
      {
        title: "JavaScript",
        icon: SiJavascript,
        icon_color: "#F7DF1E",
      },
    ],
    marks: [
      "Clean and maintainable code",
      "Pixel-perfect",
      "Cross-browser compatibility",
      "responsive design",
      "Dark/Light theme",
    ],
    demo: "https://ai-startup-kit-five.vercel.app/",
    git: "http://github.com/Sagatelyan/AI-Startup-Kit",
  },
  // {
  //   id: 4,
  //   slug: "kropp-crossfit-fitness-gym-landing-page",
  //   img: "project_4.png",
  //   singleImg: "../single_project_4.png",
  //   skills: [
  //     {
  //       title: "HTML5",
  //       icon: SiHtml5,
  //       icon_color: "#E34F26",
  //     },
  //     {
  //       title: "CSS3",
  //       icon: SiCss,
  //       icon_color: "#1572B6",
  //     },
  //     {
  //       title: "JavaScript",
  //       icon: SiJavascript,
  //       icon_color: "#F7DF1E",
  //     },
  //   ],
  //   marks: [
  //     "Clean and maintainable code",
  //     "Pixel-perfect",
  //     "Cross-browser compatibility",
  //     "responsive design",
  //     "Dark/Light theme",
  //   ],
  //   demo: "#",
  //   git: "#",
  // },
  // {
  //   id: 5,
  //   slug: "ui-ux-designer-portfolio-website",
  //   img: "project_5.png",
  //   singleImg: "../single_project_5.png",
  //   skills: [
  //     {
  //       title: "HTML5",
  //       icon: SiHtml5,
  //       icon_color: "#E34F26",
  //     },
  //     {
  //       title: "CSS3",
  //       icon: SiCss,
  //       icon_color: "#1572B6",
  //     },
  //     {
  //       title: "JavaScript",
  //       icon: SiJavascript,
  //       icon_color: "#F7DF1E",
  //     },
  //   ],
  //   marks: [
  //     "Clean and maintainable code",
  //     "Pixel-perfect",
  //     "Cross-browser compatibility",
  //     "responsive design",
  //     "Dark/Light theme",
  //   ],
  //   demo: "#",
  //   git: "#",
  // },
];
