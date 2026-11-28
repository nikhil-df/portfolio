"use client";

import React, { useState } from "react";
import { portfolioData } from "@/lib/information";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
}

function ExperienceCard({ exp }: { exp: ExperienceItem }) {
  const [isHovered, setIsHovered] = useState(false);
  const shortDesc = exp.description[0] || "";

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex-1 dark:bg-zinc-800/5 bg-zinc-300/80 backdrop-blur-md rounded-lg p-4 flex flex-col justify-between hover:bg-zinc-300/60 dark:hover:bg-zinc-800/80 transition-all duration-300 group shadow-md relative overflow-hidden font-excon!"
    >
      {/* Header Row: Role, Company and Period */}
      <div className="flex justify-between items-start gap-2 font-excon w-full">
        <div className="flex flex-col min-w-0 pr-16">
          <span className="text-base lg:text-lg font-bold dark:text-white leading-tight text-zinc-900 transition-colors truncate">
            {exp.role}
          </span>
          <span className="text-[9px] dark:text-zinc-400 text-zinc-700 font-medium mt-0.5 truncate font-bold">
            {exp.company}
          </span>
        </div>
        <span className="text-[8px] absolute top-4 right-4 text-zinc-500 font-mono whitespace-nowrap shrink-0">
          {exp.period}
        </span>
      </div>

      {/* Content area: switches between short + tags and full list */}
      <div className="flex-1 min-h-0 relative mt-2 w-full">
        {/* Normal State */}
        <div
          className={`absolute inset-0 flex flex-col justify-between transition-all duration-300 ${
            isHovered
              ? "opacity-0 pointer-events-none transform -translate-y-2"
              : "opacity-100 transform translate-y-0"
          }`}
        >
          <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400 font-light line-clamp-1 mt-0.5">
            {shortDesc}
          </p>
          <div className="flex flex-wrap gap-1 mt-auto">
            {exp.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[9px] font-semibold text-excon lowercase px-1.5 py-0.5 rounded dark:bg-zinc-800/60 bg-zinc-200/70 dark:text-zinc-300 text-zinc-800 border dark:border-zinc-700/30 border-zinc-600/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Hovered State: Full description */}
        <div
          className={`absolute inset-0 flex flex-col transition-all duration-300 ${
            isHovered
              ? "opacity-100 transform translate-y-0"
              : "opacity-0 pointer-events-none transform translate-y-2"
          }`}
        >
          <div className="flex-1 overflow-y-auto no-scrollbar text-[10px] leading-snug text-zinc-600 dark:text-zinc-300 font-light pr-1 pt-0.5">
            <ul className="list-disc pl-3.5 space-y-1">
              {exp.description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  // Grab the first two experience items to fit the layout
  const experiences = portfolioData.experience.slice(0, 2);

  return (
    <div className="flex flex-col gap-2 w-full h-full relative">
      {experiences.map((exp) => (
        <ExperienceCard key={exp.id} exp={exp} />
      ))}
    </div>
  );
}
