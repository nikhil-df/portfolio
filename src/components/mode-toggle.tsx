"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

export function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  const svgRef = React.useRef<SVGSVGElement>(null);
  const maskCircleRef = React.useRef<SVGCircleElement>(null);

  React.useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  const isDark = resolvedTheme === "dark";

  React.useEffect(() => {
    if (!mounted) return;

    // Create a timeline for synchronized, smooth morphing
    const tl = gsap.timeline({
      defaults: { duration: 0.7, ease: "power3.out" },
    });

    if (isDark) {
      // Transition to DARK (Moon)
      // 1. Rotate the SVG slightly for a dynamic feel
      tl.to(svgRef.current, { rotate: 360 }, 0);

      // 2. Slide the mask circle in to cut the center circle into a crescent moon
      tl.to(
        maskCircleRef.current,
        {
          attr: { cx: 17, cy: 7 },
        },
        0,
      );
    } else {
      // Transition to LIGHT (Sun)
      // 1. Rotate back
      tl.to(svgRef.current, { rotate: 0 }, 0);

      // 2. Slide the mask circle completely out of view to reveal the full sun circle
      tl.to(
        maskCircleRef.current,

        {
          attr: { cx: 32, cy: -8 },
        },
        0,
      );
    }

    // 3. Smoothly transition the global theme background & text colors
    const targetBg = isDark ? "#0d0d0d" : "#fafafa";
    const targetText = isDark ? "#f4f4f5" : "#09090b";
    const targetBorder = isDark
      ? "rgba(63, 63, 70, 0.4)"
      : "rgba(228, 228, 231, 0.8)";

    gsap.to("body", {
      backgroundColor: targetBg,
      color: targetText,
      duration: 0.8,
      ease: "power2.out",
    });

    const globalHeader = document.getElementById("global-header");
    if (globalHeader) {
      gsap.to(globalHeader, {
        borderColor: targetBorder,
        duration: 0.8,
        ease: "power2.out",
      });

      const nav = globalHeader.querySelector("nav");
      if (nav) {
        gsap.to(nav, {
          backgroundColor: isDark ? "#0a0a0a" : "#fcfcfc",
          duration: 0.8,
          ease: "power2.out",
        });
      }
    }
  }, [isDark, mounted]);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-zinc-900/10 dark:bg-zinc-800/40 animate-pulse" />
    );
  }

  return (
    <button
      id="theme-toggle-btn"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "w-5 h-5 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-300 focus:outline-none",
        " text-zinc-800 dark:text-zinc-200",
      )}
      aria-label="Toggle theme"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 24 24"
        className="w-6 h-6 stroke-none fill-current"
        style={{ transformOrigin: "center" }}
      >
        <defs>
          {/* Mask to cut out the crescent moon shape */}
          <mask id="moon-mask">
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <circle ref={maskCircleRef} cx="32" cy="-8" r="8" fill="black" />
          </mask>
        </defs>

        {/* Center Circle (morphes between a full sun circle and crescent moon) */}
        <circle cx="12" cy="12" r="8" mask="url(#moon-mask)" />
      </svg>
    </button>
  );
}
