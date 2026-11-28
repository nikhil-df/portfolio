"use client";

import React from "react";
import Marquee from "@/components/8starlabs-ui/marquee";
import {
  SiAndroidstudio,
  SiDart,
  SiExpo,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiKotlin,
  SiReact,
  SiSupabase,
  SiSwift,
  SiTypescript,
  SiXcode,
} from "react-icons/si";
import type { IconType } from "react-icons";

const SKILLS: { name: string; Icon: IconType }[] = [
  { name: "React Native", Icon: SiReact },
  { name: "Expo", Icon: SiExpo },
  { name: "Flutter", Icon: SiFlutter },
  { name: "Dart", Icon: SiDart },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Swift", Icon: SiSwift },
  { name: "Kotlin", Icon: SiKotlin },
  { name: "Firebase", Icon: SiFirebase },
  { name: "Supabase", Icon: SiSupabase },
  { name: "Git", Icon: SiGit },
  { name: "Android Studio", Icon: SiAndroidstudio },
  { name: "Xcode", Icon: SiXcode },
];

export default function SkillsMarquee() {
  return (
    <div className="flex flex-col gap-2 w-full relative z-3 overflow-hidden">
      {/* Header */}
      <div className="flex items-center lowercase dark:text-zinc-100 text-black justify-between rounded-sm px-3 dark:bg-zinc-800/40 bg-zinc-300/50 p-3 backdrop-blur-2xl font-excon font-light">
        <h2 className="text-[16px] lowercase font-excon font-medium flex items-center gap-1.5 justify-center cursor-default select-none">
          Technologies Stack
        </h2>
        <span className="text-[10px] tracking-wider">
          {SKILLS.length} core tools
        </span>
      </div>

      {/* Skills Marquee container */}
      <div className="relative w-full dark:bg-zinc-300/10 bg-zinc-900/10 border border-zinc-200/5 dark:border-zinc-800/5 rounded-2xl py-5 overflow-hidden">
        <Marquee
          // direction="left"
          pauseOnHover={true}
          fade={true}
          className="py-1 flex justify-center items-center"
          speed={80}
        >
          {SKILLS.map(({ name, Icon }) => (
            <div
              key={name}
              className="flex items-center gap-1 bg-zinc-200/60 dark:bg-zinc-800/85 border border-zinc-300/20 dark:border-zinc-700/25 px-6 py-3 rounded-xl backdrop-blur-2xl hover:bg-zinc-300/80 dark:hover:bg-zinc-800/30 hover:border-zinc-400/30 dark:hover:border-zinc-600/30 transition-all duration-300 shadow-sm cursor-pointer shrink-0 w-40 h-40 flex-col"
            >
              <Icon
                aria-hidden
                className="w-28 h-28 select-none pointer-events-none grayscale text-zinc-800 dark:text-zinc-200"
              />
              <span className="text-sm font-excon font-semibold tracking-tight text-zinc-800 dark:text-zinc-200 select-none">
                {name}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
