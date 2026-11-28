// Centralised portfolio information database
// Type-safe and structured for easy access across all pages and components.

import {
  TwitterIcon,
  LinkedinIcon,
  GithubIcon,
  SnowFlakeIcon,
  MailIcon,
} from "@animateicons/react/lucide";

import type { ReactNode } from "react";

export interface SocialLink {
  platform: string;
  url: string;
  icon: ReactNode;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  extendedDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details?: string;
}

export interface PortfolioData {
  personalInfo: {
    firstName: string;
    lastName: string;
    fullName: string;
    headline: string;
    bio: string;
    subBio: string;
    email: string;
    location: string;
    resumeUrl?: string;
    socials: SocialLink[];
  };
  about: {
    story: string;
    highlights: string[];
  };
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    firstName: "Nikhil",
    lastName: "",
    fullName: "Nikhil",
    headline: "Creative Developer & Problem Solver",
    bio: "Building powerful mobile experiences across platforms through clean engineering, thoughtful architecture, and a passion for solving real-world problems.",
    subBio:
      "I focus on building modern mobile applications across Android and iOS, exploring technologies like React Native, Flutter, Swift, and Kotlin. I enjoy learning new technologies, solving complex problems, and turning ideas into reliable, scalable applications.",
    email: "shaunikhil11@gmail.com",
    location: "India",
    resumeUrl: "/resume.pdf",
    socials: [
      {
        platform: "Mail",
        url: "shaunikhil11@gmail.com",
        icon: <MailIcon size={20} />,
      },
      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/nikhil-rn/",
        icon: <LinkedinIcon size={20} />,
      },
      {
        platform: "Twitter",
        url: "https://x.com/NShau11",
        icon: <TwitterIcon size={20} />,
      },
      // {
      //   platform: "Pinterest",
      //   url: "https://in.pinterest.com/",
      //   icon: <SnowFlakeIcon size={20} />,
      // },
      {
        platform: "Github",
        url: "https://github.com/nikhil-df",
        icon: <GithubIcon size={20} />,
      },
    ],
  },
  about: {
    story:
      "I'm Nikhil, a self-taught developer passionate about building applications that solve real-world problems. My journey started with exploring mobile app development and gradually grew into a deeper interest in software engineering, problem-solving, and building products from the ground up. I enjoy turning ideas into functional applications, exploring new technologies, and continuously improving the way I write and structure code. I believe great software is built through thoughtful engineering, simplicity, and a genuine understanding of the problems it aims to solve.",

    highlights: [
      "Hands-on experience building and publishing real-world mobile applications",
      "Experienced in React Native, Expo, Flutter, TypeScript, Dart and modern JavaScript",
      "Skilled in API integration, state management, backend services, and app architecture",
      "Passionate about exploring Swift, Kotlin, and native app development",
      "Focused on clean, maintainable code and practical problem-solving",
      "Enjoy taking projects from initial idea to development and deployment",
    ],
  },
  skills: [
    {
      category: "Mobile App Development",
      skills: [
        "React Native",
        "Expo",
        "React Native CLI",
        "Expo Router",
        "React Navigation",
        "TypeScript",
        "JavaScript (ES6+)",
        "Flutter",
        "Dart",
        "Swift & SwiftUI (Exploring)",
        "Kotlin & Jetpack Compose (Exploring)",
      ],
    },
    {
      category: "State & App Architecture",
      skills: [
        "Redux Toolkit",
        "React Context API",
        "Zustand",
        "Redux Persist",
        "Offline-First Architecture",
        "AsyncStorage",
        "Expo SecureStore",
        "Authentication & Authorization",
      ],
    },
    {
      category: "Backend & Database",
      skills: [
        "REST APIs",
        "Supabase",
        "Firebase",
        "MongoDB",
        "Cloudinary",
        "API Integration",
      ],
    },
    {
      category: "Mobile Features & Integrations",
      skills: [
        "Push Notifications",
        "Firebase Cloud Messaging",
        "Deep Linking",
        "File Handling",
        "Location Services",
        "Third-Party SDK Integration",
        "Payment Gateway Integration",
        "App Performance Optimization",
      ],
    },
    {
      category: "Development & Deployment Tools",
      skills: [
        "Git & GitHub",
        "VS Code",
        "Android Studio",
        "Xcode",
        "Expo EAS",
        "Google Play Console",
        "Apple App Store Connect",
        "Vercel",
        "Render",
        "Docker",
        "npm",
      ],
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Kamal Associates",
      role: "React Native Developer",
      period: "Sep 2025 - Aug 2026",
      description: [
        "Redesigned and enhanced the company's mobile app UI/UX, helping grow Google Play Store downloads from approximately 100 to 1,000+ and improving user engagement.",
        "Improved CRM mobile workflows used daily by 50+ internal employees.",
        "Delivered 20+ new features and resolved multiple critical bugs to improve application stability, performance, and user experience.",
        "Designed and implemented lead lifecycle management, authentication, and role-based access control supporting 10+ user roles.",
        "Leading mobile development of the Kamal Housing app, owning architecture, feature planning, and delivery while coordinating with a small development team."
      ],
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Supabase",
        "MongoDB",
        "REST APIs",
        "Cloudinary"
      ],
    },
    {
      id: "exp-2",
      company: "Devnity Solution",
      role: "Flutter Developer (Contract)",
      period: "March 2025 - Aug 2025",
      description: [
        "Developed and maintained cross-platform mobile application features using Flutter and Dart.",
        "Built reusable widgets and structured application components to improve code maintainability and consistency.",
        "Integrated REST APIs to connect mobile applications with backend services and support business workflows.",
        "Implemented application state management and data handling for reliable user experiences.",
        "Identified and resolved application bugs while improving performance and responsiveness across Android and iOS devices.",
        "Collaborated with backend developers and team members to deliver end-to-end mobile application features."
      ],
      technologies: [
        "Flutter",
        "Dart",
        "REST APIs",
        "Node.js",
        "JavaScript"
      ],
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "imgReady",
      description:
        "A mobile image processing application that helps users convert, compress, and manage images in multiple formats, making document uploads and file sharing easier.",
      extendedDescription:
        "Built using React Native and Expo with a custom Express.js backend for image processing. The app supports formats like JPG, PNG, PDF, HEIC, and more, with features for saving, converting, compressing, and sharing files directly to other applications. Integrated AdMob monetization and optimized the experience for Android devices.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Express.js",
        "Node.js",
        "REST APIs",
        "Image Processing",
        "AdMob",
      ],
      githubUrl: "https://github.com/nikhil-df/ImgReady",
      liveUrl:
        "https://play.google.com/store/apps/details?id=com.nikhil_9_11.imgReady",
      featured: true,
    },
    {
      id: "proj-2",
      title: "CircleUp",
      description:
        "A cross-platform social meetup application that helps users discover, create, and manage local events and connect with people in their communities.",
      extendedDescription:
        "Developed using React Native and TypeScript with Supabase powering authentication, database operations, and real-time synchronization. Features include personalized event feeds, event creation, bookmarking, filtering, and pull-to-refresh. Built with NativeWind for a responsive and consistent mobile experience.",
      technologies: [
        "React Native",
        "TypeScript",
        "Supabase",
        "NativeWind",
        "Real-time Database",
        "Authentication",
      ],
      githubUrl: "https://github.com/nikhil-df/CircleUp",
      liveUrl: "",
      featured: true,
    },
    {
      id: "proj-3",
      title: "MultiCalc",
      description:
        "A multi-calculator mobile application that allows users to perform different calculations simultaneously while maintaining separate calculation histories.",
      extendedDescription:
        "Built with React Native and Expo, MultiCalc features independent calculator instances, editable calculation histories, and the ability to transfer results between calculators. It supports automatic light and dark themes and works completely offline without collecting user data.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Redux",
        "AsyncStorage",
        "Offline-First",
      ],
      githubUrl: "https://github.com/nikhil-df/MultiCalc",
      liveUrl: "",
      featured: true,
    },
    {
      id: "proj-4",
      title: "GetAPro",
      description:
        "A mobile application for an early-stage startup connecting users with verified legal and financial professionals for expert consultations.",
      extendedDescription:
        "Developed core mobile application architecture and features using React Native and Expo. Integrated Redux for state management, NativeWind for styling, and React Navigation for application navigation. Also contributed to product development and professional onboarding for the early-stage startup.",
      technologies: [
        "Flutter",
        "Dart",
        "Firebase",
        "Mobile App Development",
        "Product Development",
      ],

      githubUrl: "",
      liveUrl: "https://www.getapro.in/",
      featured: false,
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "Indira Gandhi National Open University",
      degree: "Bachelor in Computer Application",
      period: "2025 - 2028",
      details:
        "Focused on Software Engineering, Data Structures, and Human-Computer Interaction.",
    },
    {
      id: "edu-2",
      institution: "Government Co-ed Sarvodhya Vidhyalya",
      degree: "12th Senior High School",
      period: "2022 - 2023",
      details:
        "Focused on Software Engineering, Data Structures, and Human-Computer Interaction.",
    },
  ],
};
