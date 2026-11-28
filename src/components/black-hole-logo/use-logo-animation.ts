"use client";

import { RefObject } from "react";
import { gsap } from "gsap";
import { accretionDisk, outerRing, innerRing } from "./logo-paths";

export function useLogoAnimation(svgRef: RefObject<SVGSVGElement | null>) {
  const onEnter = () => {
    const svg = svgRef.current;
    if (!svg) return;

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
        duration: 0.6,
      },
    });

    // 1. Scale up the entire SVG container slightly
    tl.to(
      svg,
      {
        scale: 1.01,
      },
      0,
    );

    // 2. Rotate and expand the accretion disk (the ellipse)
    const slash = svg.querySelector("#slash");
    if (slash) {
      tl.to(
        slash,
        {
          scale: 1.5,
          rotation: accretionDisk.rotation + 50,
          svgOrigin: "256 256",
        },
        0,
      );
    }

    // 3. Subtle scale and glow on the outer ring (thick circle)
    const orbit = svg.querySelector("#orbit");
    if (orbit) {
      tl.to(
        orbit,
        {
          strokeWidth: outerRing.strokeWidth,
          svgOrigin: "256 256",
          filter: "url(#softGlow)",
        },
        0,
      );
    }

    // 4. Pulse the thin inner ring (rendered on top)
    const ring = svg.querySelector("#ring");
    if (ring) {
      tl.to(
        ring,
        {
          strokeWidth: innerRing.strokeWidth + 10,
          svgOrigin: "256 256",
          duration: 0.4,
          scale: 1.5,
        },
        0,
      );
    }
  };

  const onLeave = () => {
    const svg = svgRef.current;
    if (!svg) return;

    // Smoothly return all elements to their initial states
    gsap.to(svg, {
      scale: 1,
      duration: 0.5,
      ease: "power2.out",
    });

    const slash = svg.querySelector("#slash");
    if (slash) {
      gsap.to(slash, {
        scale: 1,
        rotation: accretionDisk.rotation,
        attr: { ry: accretionDisk.ry + 40 },
        duration: 0.6,
        ease: "power3.out",
      });
    }

    const orbit = svg.querySelector("#orbit");
    if (orbit) {
      gsap.to(orbit, {
        scale: 1,
        strokeWidth: outerRing.strokeWidth + 10,
        filter: "none",
        duration: 0.6,
        ease: "power3.out",
      });
    }

    const ring = svg.querySelector("#ring");
    if (ring) {
      gsap.to(ring, {
        scale: 1,
        strokeWidth: innerRing.strokeWidth + 50,
        duration: 0.5,
        ease: "power3.out",
      });
    }
  };

  return {
    onEnter,
    onLeave,
  };
}
