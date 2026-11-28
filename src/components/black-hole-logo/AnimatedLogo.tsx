"use client";

import { useRef, useEffect } from "react";
import {
  center,
  accretionDisk,
  outerRing,
  innerRing,
  eventHorizon,
} from "./logo-paths";
import { useLogoAnimation } from "@/components/black-hole-logo/use-logo-animation";
import { gsap } from "gsap";

export default function AnimatedLogo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { onEnter, onLeave } = useLogoAnimation(svgRef);

  // Set initial GSAP transforms on mount to prevent React/GSAP conflicts
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const slash = svg.querySelector("#slash");
    if (slash) {
      gsap.set(slash, {
        rotation: accretionDisk.rotation,
        transformOrigin: "50% 50%",
      });
    }
    const orbit = svg.querySelector("#orbit");
    if (orbit) {
      gsap.set(orbit, {
        transformOrigin: "50% 50%",
      });
    }
    const ring = svg.querySelector("#ring");
    if (ring) {
      gsap.set(ring, {
        transformOrigin: "50% 50%",
      });
    }
  }, []);

  return (
    <div className=" items-center ">
      <div className="relative group">
        {/*
           ========================================================================
           GLOW COLOR:
           - Change 'bg-white/5' to modify the hover backdrop glow color.
           - e.g., 'bg-blue-500/10' for a blue glow, 'bg-violet-500/10' for violet.
           ========================================================================
        */}
        <div className="absolute inset-0 bg-zinc-500/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <svg
          ref={svgRef}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          viewBox="0 0 512 512"
          className="w-8 aspect-square cursor-pointer text-white overflow-visible select-none relative z-50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/*
               ========================================================================
               METALLIC / FILL GRADIENT COLOR:
               - Change the 'stopColor' values inside 'logoGradient' to alter the main color of the logo.
               - offset="0%": Start color (top-left)
               - offset="50%": Midpoint color
               - offset="100%": End color (bottom-right)
               - e.g., for a purple theme: stopColor="#c084fc", stopColor="#a855f7", stopColor="#7e22ce"
               ========================================================================
            */}
            {/* Soft linear gradient that transitions via CSS variables between themes */}
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="var(--logo-color-1)" />
              <stop offset="50%" stopColor="var(--logo-color-2)" />
              <stop offset="100%" stopColor="var(--logo-color-3)" />
            </linearGradient>

            {/* Mask to cut out the central event horizon (void) from the accretion disk */}
            <mask id="blackHoleMask">
              <rect x="-100" y="-100" width="712" height="712" fill="white" />
              <circle
                cx={center.x}
                cy={center.y}
                r={eventHorizon.r}
                fill="black"
              />
            </mask>

            {/* Premium soft glow filter */}
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ── Layer 1: Accretion Disk (Rotated Ellipse, Masked) ── */}
          {/*<ellipse
            id="slash"
            cx={center.x}
            cy={center.y}
            rx={accretionDisk.rx}
            ry={accretionDisk.ry + 40}
            fill="url(#logoGradient)"
            mask="url(#blackHoleMask)"
            className="origin-center "
          />*/}

          {/* ── Layer 2: Outer Ring (Thick Circle) ── */}
          <circle
            id="orbit"
            cx={center.x}
            cy={center.y}
            r={outerRing.r}
            stroke="url(#logoGradient)"
            strokeWidth={outerRing.strokeWidth + 10}
            fill="none"
            className="origin-center "
          />

          {/* ── Layer 3: Central Event Horizon (Black Hole Void) ──
              Renders over the accretion disk and outer ring.
              ========================================================================
              EVENT HORIZON (VOID) COLOR:
              - 'fill="#0d0d0d"' sets the solid color of the black hole center.
              - In light mode, it transitions to '#fafafa'. You can change these hex values.
              ========================================================================
          */}
          <circle
            cx={center.x}
            cy={center.y}
            r={eventHorizon.r}
            fill="#0d0d0d"
            className="transition-colors duration-300 dark:fill-[#000000] fill-[#fafafa] "
          />

          {/* ── Layer 4: Thin Inner Ring (At the very top) ──
              Renders above all other elements so it remains perfectly crisp and visible. */}
          <circle
            id="ring"
            cx={center.x}
            cy={center.y}
            r={innerRing.r}
            stroke="url(#logoGradient)"
            strokeWidth={innerRing.strokeWidth + 50}
            fill="none"
            className="origin-center fill-white dark:fill-black  "
          />
        </svg>
      </div>
    </div>
  );
}
