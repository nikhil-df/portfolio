"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { ResumeDialog } from "@/components/resume/resume-dialog";
import { cn } from "@/lib/utils";
import AnimatedLogo from "./black-hole-logo/AnimatedLogo";
import Link from "next/link";
import "@/app/clip.css";

export function Navbar() {
  return (
    <header
      id="global-header"
      className={cn(
        "fixed top-0 left-0 z-100000000 pointer-events-none border-zinc-100! dark:border-black! border-16 w-full h-full rounded-2xl transition-none!",
      )}
    >
      <nav
        className={cn(
          "p-4 w-50 h-8 z-50 flex justify-between pointer-events-auto bg-zinc-100! dark:bg-black! rounded-br-[18px] relative items-center",

          "after:content-['']",
          "after:absolute",
          "after:-top-2.5",
          "after:-right-17",
          "after:w-20",
          "after:height-[40px]",
          "after:aspect-2/1",
          "dark:after:bg-black",
          "after:bg-zinc-100",
          "after:[clip-path:path('M0,0H80A0,0_0,0,1_80,0V0A10,10_0,0,1_70,10H30A18,18_0,0,0_12,28V28A12,12_0,0,1_0,40H0A0,0_0,0,1_0,40V0A0,0_0,0,1_0,0Z')]",

          "before:content-['']",
          "before:absolute",
          "before:-bottom-7.5",
          "before:-left-7.5",
          "before:w-12.5",
          "before:height-[50px]",
          "before:aspect-square",
          "dark:before:bg-black",
          "before:bg-zinc-100",
          "before:[clip-path:path('M0,0H100A0,0_0,0,1_100,0V0A20,20_0,0,1_80,20H50A20,20_0,0,0_30,40V90A10,10_0,0,1_20,100H0A0,0_0,0,1_0,100V0A0,0_0,0,1_0,0Z')]",
        )}
      >
        <Link
          href={"/"}
          className="flex items-center justify-center font-bold font-lore"
        >
          <AnimatedLogo />
          <div className="text-center hover:font-black flex flex-col leading-2.5 text-[13px]  tracking-tight font-bold  dark:text-white text-black ">
            <span className="">Nikhil.</span>
            <span className="-rotate-180">Nikhil.</span>
          </div>
        </Link>

        <ResumeDialog
          trigger={
            <button
              type="button"
              className="relative font-excon font-bold text-[13px] text-center animated-hover bg-transparent border-0 p-0"
            >
              <span className="animated-navbar-line">resume</span>
            </button>
          }
        />

        {/* Theme Toggle */}
        <div className="flex items-end">
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}
