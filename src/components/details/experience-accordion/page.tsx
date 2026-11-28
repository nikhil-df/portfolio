"use client";

import React, { useState } from "react";
import { portfolioData } from "@/lib/information";
import { motion, AnimatePresence } from "motion/react";
import { PlusIcon, MinusIcon } from "@animateicons/react/lucide";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
}

function AccordionItem({
  exp,
  index,
  isOpen,
  onToggle,
}: {
  exp: ExperienceItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`group relative flex flex-col p-5 rounded-xl bg-zinc-200/80 dark:bg-zinc-800/40 backdrop-blur-2xl border transition-all duration-300 ease-out ${
        isOpen
          ? "  shadow-[0_0_20px_-5px_rgba(139,92,246,0.25)]"
          : "border-zinc-300/20 dark:border-zinc-700/25 hover:border-zinc-400/40 dark:hover:border-zinc-600/40 hover:bg-zinc-300/40 dark:hover:bg-zinc-800/60"
      }`}
    >
      {/* Header Row */}
      <div
        onClick={onToggle}
        className="flex items-center justify-between gap-4 cursor-pointer select-none"
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Index Badge */}
          <div className="size-7 sm:size-8 shrink-0 flex items-center justify-center rounded-lg text-xs font-bold bg-zinc-300/70 dark:bg-zinc-700/50 text-zinc-800 dark:text-zinc-200">
            {index}
          </div>
          {/* Title: Company and Role */}
          <h3 className="font-excon text-[14px] sm:text-[15px] lg:text-[16px] dark:text-zinc-50 text-zinc-900 tracking-tight transition-colors duration-300 group-hover:text-zinc-950 dark:group-hover:text-white font-medium text-start truncate">
            <span className="font-bold">{exp.company}</span>
            <span className="mx-2 text-zinc-400 dark:text-zinc-600 font-light">
              |
            </span>
            <span className="font-normal text-zinc-600 dark:text-zinc-300">
              {exp.role}
            </span>
          </h3>
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close details" : "Open details"}
          className={`size-8 sm:size-9 shrink-0 flex items-center justify-center rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 stroke-2 ${
            isOpen
              ? "bg-white dark:bg-zinc-900 text-black dark:text-white border  "
              : "bg-black text-white dark:bg-white dark:text-black"
          }`}
        >
          {isOpen ? (
            <MinusIcon size={16} duration={1} />
          ) : (
            <PlusIcon size={16} duration={1} />
          )}
        </button>
      </div>

      {/* Expandable Content Panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.25, delay: 0.05 },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.2 },
              },
            }}
            className="overflow-hidden"
          >
            <div className="pt-4 pb-1 pl-10 sm:pl-12 text-left font-excon space-y-4">
              {/* Period */}
              <div className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                {exp.period}
              </div>

              {/* Bullet points */}
              <ul className="list-disc pl-4 space-y-2 text-[12px] sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 font-light">
                {exp.description.map((desc, idx) => (
                  <li
                    key={idx}
                    className="marker:text-zinc-400 dark:marker:text-zinc-600"
                  >
                    {desc}
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-md bg-zinc-300/50 dark:bg-zinc-700/35 text-zinc-700 dark:text-zinc-300 border border-zinc-400/10 dark:border-zinc-600/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ExperienceAccordion() {
  const [openId, setOpenId] = useState<string | null>(
    portfolioData.experience[0]?.id || null,
  );

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-2 w-full font-excon relative z-3">
      {/* Title block matching the style of Selected Projects */}
      <div className="flex items-center font-light lowercase dark:text-zinc-100 text-black justify-between rounded-sm px-2 lg:px-3 dark:bg-zinc-800/40 bg-zinc-300/50 p-3 backdrop-blur-2xl">
        <h2 className="text-[12px] lg:text-[18px] font-medium flex items-center gap-1 justify-center">
          Work History
        </h2>
        <span className="text-[11.8px] tracking-wider">
          {portfolioData.experience.length} experiences
        </span>
      </div>

      {/* Accordion list */}
      <div className="flex flex-col gap-2 pr-0">
        {portfolioData.experience.map((exp, index) => (
          <AccordionItem
            key={exp.id}
            exp={exp}
            index={index + 1}
            isOpen={openId === exp.id}
            onToggle={() => handleToggle(exp.id)}
          />
        ))}
      </div>
    </div>
  );
}
