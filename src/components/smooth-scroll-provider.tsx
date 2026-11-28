"use client";

import { ReactLenis } from "lenis/react";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import type { LenisRef } from "lenis/react";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    // Sync Lenis RAF with GSAP ticker for perfect animation synchronization.
    // This ensures GSAP ScrollTrigger and other plugins work seamlessly with Lenis.
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    // Disable GSAP's lagSmoothing to prevent conflicts with Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        // Disable Lenis's own RAF since GSAP ticker drives it
        autoRaf: false,
        // Smooth scroll duration (seconds) — higher = slower/smoother
        duration: 1.2,
        // Easing function for the scroll animation
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        // Orientation of the scroll
        orientation: "vertical",
        // Gesture orientation to detect
        gestureOrientation: "vertical",
        // Whether to smooth the scroll for touchpad/mouse wheel
        smoothWheel: true,
        // Whether to sync touch devices
        syncTouch: false,
        // Touch multiplier
        touchMultiplier: 2,
        // Infinite scroll (disabled by default)
        infinite: false,
        // Allow the user to scroll during animations
        // prevent: (node: HTMLElement) =>
        //   !!node.closest("[data-lenis-prevent]"),

        allowNestedScroll: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
