"use client";
import ReusableComponent from "@/components/reusable-component/page";
import { portfolioData } from "@/lib/information";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

export default function SocialMedia() {
  return (
    <ReusableComponent
      className={cn(
        "w-full h-auto justify-start pt-0.5 pl-1 pr-0 pb-0 bg-transparent! backdrop-blur-none!",
      )}
    >
      <div className="flex flex-col justify-start gap-2 w-full">
        {portfolioData.personalInfo.socials.map((social, id) => (
          <SocialsBox
            href={
              social.url === "Shaunikhil11@gmail.com"
                ? `mailto:${social.url}`
                : social.url
            }
            platform={social.platform}
            icon={social.icon}
            key={id}
            className={cn(
              social.platform === "Mail" &&
                "dark:bg-[#ECEADC]! dark:text-[#282428]! text-[#ecadc] bg-[#282428] font-extrabold mail",
            )}
          />
        ))}
      </div>
    </ReusableComponent>
  );
}

interface SocialsBoxProps {
  href: string;
  platform: string;
  icon: React.ReactNode;
  className?: string;
}

interface AnimatableSVGElement extends SVGSVGElement {
  startAnimation?: () => void;
  stopAnimation?: () => void;
}

function SocialsBox({ href, platform, icon, className }: SocialsBoxProps) {
  const iconRef = React.useRef<AnimatableSVGElement>(null);

  // Dynamically clone the icon element to attach our ref
  const renderedIcon = React.isValidElement(icon)
    ? React.cloneElement(
        icon as React.ReactElement<{
          ref: React.RefObject<AnimatableSVGElement | null>;
        }>,
        { ref: iconRef },
      )
    : icon;

  const handleMouseEnter = () => {
    if (
      iconRef.current &&
      typeof iconRef.current.startAnimation === "function"
    ) {
      iconRef.current.startAnimation();
    }
  };

  const handleMouseLeave = () => {
    if (
      iconRef.current &&
      typeof iconRef.current.stopAnimation === "function"
    ) {
      iconRef.current.stopAnimation();
    }
  };

  return (
    <Link
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "flex group animated-hover items-center dark:text-zinc-100 text-zinc-900 justify-between px-4 py-4 rounded-sm bg-zinc-200/80 backdrop-blur-2xl font-excon text-sm lg:text-[15px] dark:bg-zinc-800/40",
        className,
      )}
      target="_blank"
    >
      <span className="animated-navbar-line">{platform}</span>
      <span className="text-[12px] lg:text-sm ">{renderedIcon}</span>
    </Link>
  );
}
