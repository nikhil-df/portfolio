"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface AtomIconProps {
  size?: number;
  className?: string;
}

export function BlackHoleIcon({ size = 40, className = "" }: AtomIconProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Refs for the nucleus protons/neutrons
  const nucleusRef = useRef<SVGGElement>(null);
  const protonRefs = useRef<SVGCircleElement[]>([]);

  useEffect(() => {
    if (!svgRef.current) return;

    // 1. Continuous subtle pulsing of the nucleus
    const nucleusPulse = gsap.to(nucleusRef.current, {
      scale: 1.08,
      duration: 1.2,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      transformOrigin: "50% 50%",
    });

    // Subtle individual vibration of protons/neutrons in the nucleus
    protonRefs.current.forEach((proton, index) => {
      if (!proton) return;
      gsap.to(proton, {
        x: () => (Math.random() - 0.5) * 2,
        y: () => (Math.random() - 0.5) * 2,
        duration: 0.2 + index * 0.1,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    });

    // 2. Hover Animation: Intensify nucleus pulse, scale up, and add glow
    const tlHover = gsap.timeline({ paused: true });

    tlHover.to(
      nucleusPulse,
      {
        timeScale: 2.0,
        duration: 0.5,
        ease: "power2.out",
      },
      0,
    );

    tlHover.to(
      svgRef.current,
      {
        scale: 1.1,
        filter: "drop-shadow(0 0 16px rgba(255, 255, 255, 0.4))",
        duration: 0.4,
        ease: "power2.out",
      },
      0,
    );

    const onMouseEnter = () => tlHover.play();
    const onMouseLeave = () => tlHover.reverse();

    const svgElement = svgRef.current;
    svgElement.addEventListener("mouseenter", onMouseEnter);
    svgElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      svgElement.removeEventListener("mouseenter", onMouseEnter);
      svgElement.removeEventListener("mouseleave", onMouseLeave);
      nucleusPulse.kill();
      tlHover.kill();
    };
  }, []);

  // Helper to store proton refs
  const addToProtonRefs = (el: SVGCircleElement | null) => {
    if (el && !protonRefs.current.includes(el)) {
      protonRefs.current.push(el);
    }
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center select-none",
        className,
      )}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 200 200"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible origin-center"
      >
        {/* ── Orbit 1 (0° Rotation) ── */}
        <g transform="translate(100, 100) rotate(0) scale(1, 0.35) translate(-100, -100)">
          {/* Orbital path */}
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="currentColor"
            strokeWidth="3"
            className=" dark:text-zinc-800 text-zinc-200"
          />
        </g>

        {/* ── Orbit 2 (60° Rotation) ── */}
        <g transform="translate(100, 100) rotate(60) scale(1, 0.35) translate(-100, -100)">
          {/* Orbital path */}
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="currentColor"
            strokeWidth="3"
            className=" dark:text-zinc-800 text-zinc-200"
          />
        </g>

        {/* ── Orbit 3 (120° Rotation) ── */}
        <g transform="translate(100, 100) rotate(120) scale(1, 0.35) translate(-100, -100)">
          {/* Orbital path */}
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="currentColor"
            strokeWidth="3"
            className=" dark:text-zinc-800 text-zinc-200"
          />
        </g>

        {/* ── Nucleus (Proton/Neutron Cluster at Center) ── */}
        <g ref={nucleusRef} className="origin-center">
          {/* Central glow */}
          <circle
            cx="100"
            cy="100"
            r="16"
            fill="currentColor"
            className="dark:text-zinc-200/20 text-zinc-800/20 blur-sm"
          />
          {/* Proton 1 (Center) */}
          <circle
            ref={addToProtonRefs}
            cx="100"
            cy="100"
            r="8"
            fill="currentColor"
            className="dark:text-zinc-300 text-zinc-500"
          />
          {/* Protons/Neutrons clustered around */}
          <circle
            ref={addToProtonRefs}
            cx="94"
            cy="96"
            r="7.5"
            fill="currentColor"
            className="dark:text-zinc-400 text-zinc-400"
          />
          <circle
            ref={addToProtonRefs}
            cx="106"
            cy="96"
            r="7.5"
            fill="currentColor"
            className="dark:text-zinc-200 text-zinc-600"
          />
          <circle
            ref={addToProtonRefs}
            cx="96"
            cy="106"
            r="7.5"
            fill="currentColor"
            className="dark:text-zinc-300 text-zinc-500"
          />
          <circle
            ref={addToProtonRefs}
            cx="105"
            cy="105"
            r="7.5"
            fill="currentColor"
            className="dark:text-zinc-400 text-zinc-400"
          />
        </g>
      </svg>
    </div>
  );
}
