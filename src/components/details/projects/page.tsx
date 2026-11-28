"use client";
import { portfolioData } from "@/lib/information";
import Link from "next/link";
import {
  ChevronsDownIcon,
  ChevronsDownIconHandle,
  GitBranchIconHandle,
  GithubIcon,
  LinkIcon,
  LinkIconHandle,
} from "@animateicons/react/lucide";
import { useRef } from "react";

type ProjectType = (typeof portfolioData.projects)[number];

function ProjectCard({ project }: { project: ProjectType }) {
  const githubRef = useRef<GitBranchIconHandle>(null);
  const LinkIconRef = useRef<LinkIconHandle>(null);

  return (
    <div
      className="group relative flex flex-col justify-between p-4 sm:p-6  rounded-2xl bg-zinc-200/80 backdrop-blur-2xl dark:bg-zinc-800/40 border border-zinc-300/20 dark:border-zinc-700/25 hover:border-zinc-400/40 dark:hover:border-zinc-600/40 hover:bg-zinc-300/40 dark:hover:bg-zinc-800/60 transition-all duration-350 ease-out
      h-80 w-full"
      onMouseEnter={() => {
        githubRef.current?.startAnimation();
        LinkIconRef.current?.startAnimation();
      }}
      onMouseLeave={() => {
        githubRef.current?.stopAnimation();
        LinkIconRef.current?.stopAnimation();
      }}
    >
      <div className=" ">
        <div className="flex justify-between items-center h-full w-full gap-1.5 ">
          <h3 className="text-[15px] lg:text-[16px] font-excon dark:text-zinc-50 text-zinc-900 tracking-tight transition-colors duration-300 group-hover:text-zinc-950 dark:group-hover:text-white font-medium text-start">
            {project.title}
            </h3>
          <div className="flex items-center gap-2">


          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              className="p-2 w-8 h-8 rounded-full bg-zinc-300/60 dark:bg-zinc-700/30 hover:bg-zinc-400/80 dark:hover:bg-zinc-700/60 text-zinc-800 dark:text-zinc-200 transition-all duration-300 "
              aria-label={`${project.title} GitHub repository`}
            >
              <GithubIcon className="w-4 h-4" ref={githubRef} />
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              className="p-2 w-8 h-8 rounded-full bg-zinc-300/40 dark:bg-zinc-700/30 hover:bg-zinc-300/80 dark:hover:bg-zinc-700/60 text-zinc-800 dark:text-zinc-200 transition-all duration-300 hover:scale-105 group-hover:text-zinc-950 dark:group-hover:text-white"
              aria-label={`Live demo of ${project.title}`}
            >
              <LinkIcon className="w-4 h-4 " ref={LinkIconRef} />
            </Link>
            )}
            </div>
        </div>
      </div>

      <div className="flex justify-start items-start">
        <p className="text-[12px] lg:text-sm leading-relaxed font-excon text-zinc-600 dark:text-zinc-300 font-extralight text-left flex mt-4">
          {project.description.slice(0, 150)}...
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="text-[9px] lg:text-[10px] font-semibold tracking-wide uppercase px-2 p-[3.5] lg:px-2.5 lg:py-1 rounded-md bg-zinc-300/50 dark:bg-zinc-700/35 text-zinc-700 dark:text-zinc-300 font-excon border border-zinc-400/10 dark:border-zinc-600/10"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<ChevronsDownIconHandle>(null);
  return (
    <div className="flex flex-col gap-2 w-full font-excon relative z-3">
      <div className="flex items-center font-light lowercase dark:text-zinc-100 text-black justify-between rounded-sm px-2 lg:px-3 dark:bg-zinc-800/40 bg-zinc-300/50 p-3 backdrop-blur-2xl">
        <h2
          className="text-[16px] lg:text-[18px] font-bold flex items-center gap-1 justify-center "
          onMouseEnter={() => ref.current?.startAnimation()}
          onMouseLeave={() => ref.current?.stopAnimation()}
        >
          Selected Projects
          <ChevronsDownIcon
            size={16}
            duration={1}
            // color="#ffffff"
            className="font-bold dark:text-white text-black"
            ref={ref}
          />
        </h2>
        <span className="text-[11.8px]   tracking-wider">
          {portfolioData.projects.length} projects
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 lg:gap-3 relative">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
