export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    link: "",
  },
  {
    id: 2,
    title: "About",
    link: "about",
  },
  {
    id: 3,
    title: "Education",
    link: "education",
  },
  {
    id: 4,
    title: "Skills",
    link: "skill",
  },
  {
    id: 5,
    title: "Projects",
    link: "project",
  },
];

export const EducationData = [
  {
    id: 1,
    degree: "MCA",
    university: "Savitribai Phule Pune University",
    marks: "8.08 SGPA",
    year: "2024 - 2026",
    icon: "grad",
    delay: 1.2,
  },
  {
    id: 2,
    degree: "BCA",
    university: "Shivaji University, Kolhapur",
    marks: "84.41%",
    year: "2021 - 2024",
    icon: "graduation",
    delay: 0.9,
  },
  {
    id: 3,
    degree: "HSC",
    university: "Shivaji University, Kolhapur",
    marks: "75.83%",
    year: "2019 - 2021",
    icon: "school",
    delay: 0.6,
  },
  {
    id: 4,
    degree: "SSC",
    university: "Shivaji University, Kolhapur",
    marks: "82.80%",
    year: "2018 - 2019",
    delay: 0.3,
  },
];

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaBootstrap,
  FaGithub,
} from "react-icons/fa";
import {
  SiExpress,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
export const skills = [
  {
    id: 1,
    name: "HTML",
    icon: FaHtml5,
    color: "text-orange-600",
  },
  {
    id: 2,
    name: "CSS",
    icon: FaCss3Alt,
    color: "text-sky-600",
  },
  {
    id: 3,
    name: "JS",
    icon: SiJavascript,
    color: "text-yellow-400",
  },
  {
    id: 4,
    name: "React",
    icon: FaReact,
    color: "text-sky-500",
  },
  {
    id: 5,
    name: "Node",
    icon: FaNodeJs,
    color: "text-green-600",
  },
  {
    id: 6,
    name: "Express",
    icon: SiExpress,
    color: "text-green-500",
  },
  {
    id: 7,
    name: "Java",
    icon: FaJava,
    color: "text-red-600",
  },
  {
    id: 8,
    name: "MySQL",
    icon: SiMysql,
    color: "text-blue-500",
  },
  {
    id: 9,
    name: "Mongodb",
    icon: SiMongodb,
    color: "text-green-500",
  },
  {
    id: 10,
    name: "Bootstrap",
    icon: FaBootstrap,
    color: "text-purple-600",
  },
  {
    id: 11,
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-sky-400",
  },
  {
    iid: 12,
    name: "VS Code",
    icon: VscVscode,
    color: "text-sky-400",
  },
  {
    id: 13,
    name: "Git",
    icon: FaGitAlt,
    color: "text-orange-600",
  },
  {
    id: 14,
    name: "GitHub",
    icon: FaGithub,
    color: "text-gray",
  },
  {
    id: 15,
    name: "Postman",
    icon: SiPostman,
    color: "text-orange-500",
  },
];

import fashionHub from "../assets/project/fashionHub.png";
import bookly from "../assets/project/bookly.png"
import finditnow from "../assets/project/finditnow.png"
export const projects = [
  {
    id: 1,
    title: "FashionHub",
    description:
      "FashionHub is a modern UI-Based fashion website designed to showcase clothing products with a clean, responsive, and user-friendly interface for browsing different fashion collections.",
    techStack:["React", "Bootstrap", "Javascript"],
    img: fashionHub,
    github: "https://github.com/samruddhi1206/FashionHub",
    livelink: "https://fashion-hub-azure.vercel.app/",
   
  },
  {
    id: 2,
    title: "FindItNow",
    description: "FindItNow is a MERN stack web application that helps users report and find lost items. Users can post items with images, search listings, and respond to posts. It includes JWT authentication, an approval system for secure contact sharing, and a dashboard to manage listings and responses.",
    techStack:["React", "Node.js", "Express", "MongoDB", "Bootstrap"],
    img: finditnow,
    github:"https://github.com/samruddhi1206/FindItNow",
    livelink: "https://find-it-now-xi.vercel.app/",
   
  },
  {
    id: 3,
    title: "Bookly",
    description: "Bookly is an online bookstore web application that allows users to browse, search, and view books through a simple and user-friendly interface.",
    techStack:["Java","Spring Boot","Thymeleaf","MySQL", "Bootstrap"],
    img: bookly,
    github:"https://github.com/samruddhi1206/Bookly",
    livelink: "#",
  },
];
