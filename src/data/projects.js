import csbCover from "../assets/projects/csb/cover.png";
import csbScreen1 from "../assets/projects/csb/screen1.png";
import csbScreen2 from "../assets/projects/csb/screen2.png";
import csbScreen3 from "../assets/projects/csb/screen3.png";

import skishoCover from "../assets/projects/skisho/cover.png";
import skishoScreen1 from "../assets/projects/skisho/screen1.png";
import skishoScreen2 from "../assets/projects/skisho/screen2.png";
import skishoScreen3 from "../assets/projects/skisho/screen3.png";

import investingCover from "../assets/projects/investing-wisely/cover.png";
import investingScreen1 from "../assets/projects/investing-wisely/screen1.png";
import investingScreen2 from "../assets/projects/investing-wisely/screen2.png";
import investingScreen3 from "../assets/projects/investing-wisely/screen3.png";

import clonetCover from "../assets/projects/clonet-pos/cover.png";
import clonetScreen1 from "../assets/projects/clonet-pos/screen1.png";
import clonetScreen2 from "../assets/projects/clonet-pos/screen2.png";
import clonetScreen3 from "../assets/projects/clonet-pos/screen3.png";

export const projects = [
  {
    id: "csb-onboarding",
    title: "CSB Onboarding",
    category: "Banking Application",
    image: csbCover,

    description:
      "A digital banking onboarding application that allows customers to complete account opening and KYC processes through a mobile application.",

    details:
      "Developed a React Native Expo-based banking application with offline-first functionality, customer onboarding workflows, document uploads, authentication and automatic synchronization with backend services.",

    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "SQLite",
      "ServiceNow",
      "Microsoft SSO",
    ],

    features: [
      "Digital customer onboarding",
      "KYC and document submission",
      "Offline-first data storage",
      "Automatic background synchronization",
      "Microsoft Azure authentication",
      "Form validation and reusable components",
    ],

    gallery: [csbScreen1, csbScreen2, csbScreen3],

    role: "React Native Developer",
    type: "Professional Project",
  },

  {
    id: "skisho",
    title: "Skisho",
    category: "Social Media Application",
    image: skishoCover,

    description:
      "An Instagram-inspired social media platform with posts, stories, messaging, reels and video calling capabilities.",

    details:
      "Developed a social media application using the MERN stack and React Native, focusing on interactive user experiences, real-time communication and social networking features.",

    technologies: [
      "React",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],

    features: [
      "User registration and authentication",
      "Create and share posts",
      "Stories and status updates",
      "One-to-one and group chat",
      "Video calling and group video calling",
      "Reels and social interactions",
    ],

    gallery: [skishoScreen1, skishoScreen2, skishoScreen3],

    role: "Full Stack Developer",
    type: "Personal Project",
  },

  {
    id: "investing-wisely",
    title: "Investing Wisely",
    category: "HR Management Application",
    image: investingCover,

    description:
      "An HR management mobile application designed to simplify employee management and organizational workflows.",

    details:
      "Worked as React Native Technical Lead, developing mobile application features, integrating APIs and maintaining reusable application architecture.",

    technologies: [
      "React Native",
      "JavaScript",
      "REST APIs",
      "Redux",
      "Firebase",
    ],

    features: [
      "Employee management",
      "HR-related workflows",
      "API integration",
      "Reusable UI components",
      "Application performance optimization",
    ],

    gallery: [investingScreen1, investingScreen2, investingScreen3],

    role: "React Native Technical Lead",
    type: "Professional Project",
  },

  {
    id: "clonet-pos",
    title: "Clonet CLO-Touch",
    category: "POS & Dashboard Application",
    image: clonetCover,

    description:
      "An Android-based POS and dashboard application supporting sales operations, transaction management and reporting.",

    details:
      "Developed Android applications using Java, integrating REST APIs, implementing offline data storage and building dashboard features for business operations.",

    technologies: [
      "Java",
      "Android",
      "Retrofit",
      "OkHttp",
      "Room Database",
      "Firebase",
    ],

    features: [
      "POS transaction management",
      "Product and sales management",
      "REST API integration",
      "Offline data storage",
      "Sales analytics dashboard",
      "Custom reporting",
    ],

    gallery: [clonetScreen1, clonetScreen2, clonetScreen3],

    role: "Android Developer",
    type: "Professional Project",
  },
];
