"use client";

import IntvertedCurve from "@/components/reusable-component/inverted-curve";
import ReusableComponent from "@/components/reusable-component/page";
import { ResumeDialog } from "@/components/resume/resume-dialog";
import { portfolioData } from "@/lib/information";
import Image from "next/image";

export default function AboutMe() {
  return (
    <ReusableComponent className="relative w-full h-84 justify-between p-6 rounded-br-xs after:backdrop-blur-2xl pr-0 overflow-hidden">
      <ResumeDialog
        trigger={
          <button
            type="button"
            className="absolute bottom-0  right-0 z-20 cursor-pointer border-0 bg-transparent p-0"
            aria-label="Open resume"
          >
            <IntvertedCurve className="static lg:w-30 w-24   ">
              <div className="relative z-200 w-full h-full lowercase animated-hover ">
                <span className="animated-navbar-line">About me</span>
              </div>
            </IntvertedCurve>
          </button>
        }
      />
      <div className="rounded-2xl gap-2 p-1 flex pt-8 pl-1 shrink-0">
        <div className="avatar h-12 w-12 lg:h-14 lg:w-14 rounded-full overflow-hidden relative">
          <Image
            src="/images/nikhilpfp.jpeg"
            alt="Nikhil"
            fill
            sizes="(min-width: 1024px) 56px, 48px"
            className="object-cover object-center scale-110 "
            priority
          />
        </div>

        <div className="deatils flex flex-col  gap-1 w-2/3 dark:text-zinc-50 text-zinc-900 ">
          <span className="font-semibold text-sm lg:text-lg font-excon">
            {portfolioData.personalInfo.fullName}
          </span>
          <span className="text-[11px] lg:text-[13px]  lowercase text-shadow-2xs -mt-1.5 font-excon font-light">
            {portfolioData.personalInfo.headline}
          </span>
        </div>
      </div>
      <div className="min-h-full flex-1 p-0.5 pr-10 lg:pr-16 pb-10 flex items-start font-excon dark:text-zinc-50 text-zinc-900 font-light text-[13px] lg:text-sm leading-relaxed pt-10 lg:pt-5 xl:pt-20 ">
        {portfolioData.personalInfo.bio}
      </div>
    </ReusableComponent>
  );
}
