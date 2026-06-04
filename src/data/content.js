import {
  Code,
  Brain,
  Smartphone,
  Database,
  Layout,
  Zap,
} from "lucide-react";

import {
  SiReact,
  SiVuedotjs,
  SiFlutter,
  SiLaravel,
  SiFastapi,
} from "react-icons/si";

export const content = {
  // ======================
  // HERO TECH (ORBIT)
  // ======================
  heroTech: [
    { name: "React", icon: SiReact, color: "text-cyan-400" },
    { name: "Vue", icon: SiVuedotjs, color: "text-green-400" },
    { name: "Flutter", icon: SiFlutter, color: "text-sky-400" },
    { name: "Laravel", icon: SiLaravel, color: "text-red-400" },
    { name: "FastAPI", icon: SiFastapi, color: "text-teal-400" },
  ],

  // ======================
  // SERVICES
  // ======================
  services: [
    {
      icon: Layout,
      title: "Frontend Development",
      desc: "Build modern, responsive web applications using React, Vue 3, and TailwindCSS.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      desc: "Cross-platform mobile apps with Flutter for Android and iOS.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Database,
      title: "Backend Development",
      desc: "REST APIs using Laravel and FastAPI with structured databases.",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Brain,
      title: "AI Integration",
      desc: "Integrating basic machine learning features into real-world applications.",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: Zap,
      title: "Full-Stack Applications",
      desc: "End-to-end systems with seamless frontend and backend integration.",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: Code,
      title: "Clean Code Systems",
      desc: "Maintainable, scalable architectures and reusable components.",
      gradient: "from-blue-600 to-indigo-600",
    },
  ],

  // ======================
  // TECH STACK
  // ======================
  techStack: {
    title: "My Technology",
    subtitle:
      "Tools and technologies I use to build modern web and mobile applications.",

    categories: [
      {
        icon: Layout,
        title: "Frontend",
        gradient: "from-blue-500 to-purple-500",
        items: ["React", "Vue 3", "TypeScript", "TailwindCSS"],
      },
      {
        icon: Smartphone,
        title: "Mobile",
        gradient: "from-purple-500 to-pink-500",
        items: ["Flutter", "Dart"],
      },
      {
        icon: Database,
        title: "Backend",
        gradient: "from-indigo-500 to-blue-500",
        items: ["Laravel", "FastAPI", "REST APIs"],
      },
      {
        icon: Brain,
        title: "AI / ML",
        gradient: "from-violet-500 to-purple-500",
        items: ["Python", "Basic ML"],
      },
      {
        icon: Code,
        title: "Languages",
        gradient: "from-blue-600 to-indigo-600",
        items: ["JavaScript", "TypeScript", "PHP", "Python", "Dart"],
      },
      {
        icon: Zap,
        title: "Tools",
        gradient: "from-cyan-500 to-blue-600",
        items: ["Git", "APIs", "Responsive Design"],
      },
    ],
  },

  // ======================
  // FOOTER
  // ======================
  footer: {
    brand:
      "Building modern web and mobile applications with clean design and scalable architecture.",
    links: ["Services", "Tech Stack", "Contact"],
    email: "hajizakaria650@gmail.com",
    website: "https://github.com/Bizabishaka",
    copyright: "© 2026 Zakaria Bizabishaka. All rights reserved.",
  },
};