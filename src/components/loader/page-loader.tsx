"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { vertexShader, fragmentShader } from "./shaders";

export interface PageLoaderHandle {
  startExit: (options?: { onStart?: () => void }) => Promise<void>;
}

const EXIT_DURATION = 3;

function syncBorderColorFromElement(
  element: HTMLElement,
  borderColor: THREE.Color,
) {
  borderColor.set(getComputedStyle(element).color);
}

export const PageLoader = forwardRef<PageLoaderHandle>(function PageLoader(
  _props,
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadingTextRef = useRef<HTMLParagraphElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  const sceneRef = useRef<{
    uniforms: {
      uTransition: { value: number };
      uResolution: { value: THREE.Vector2 };
      uTime: { value: number };
      uBorderColor: { value: THREE.Color };
    };
    renderer: THREE.WebGLRenderer;
    geometry: THREE.PlaneGeometry;
    material: THREE.ShaderMaterial;
    animationFrameId: number;
    exitTween: gsap.core.Tween | null;
    promptTween: gsap.core.Tween | null;
  } | null>(null);

  const hasExitedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    canvas.style.background = "transparent";

    const uniforms = {
      uTransition: { value: 0.0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uTime: { value: 0.0 },
      uBorderColor: { value: new THREE.Color("#fafafa") },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const timer = new THREE.Timer();
    timer.connect(document);
    let animationFrameId = 0;

    const applyThemeColor = () => {
      const loadingText = loadingTextRef.current;
      if (!loadingText) return;
      syncBorderColorFromElement(loadingText, uniforms.uBorderColor.value);
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      uniforms.uResolution.value.set(width, height);
    };

    window.addEventListener("resize", handleResize);

    const themeObserver = new MutationObserver(applyThemeColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const tick = (timestamp: number) => {
      timer.update(timestamp);
      uniforms.uTime.value = timer.getElapsed();
      renderer.render(scene, camera);

      if (loaderRef.current) {
        loaderRef.current.style.backgroundColor = "transparent";
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    requestAnimationFrame(applyThemeColor);

    sceneRef.current = {
      uniforms,
      renderer,
      geometry,
      material,
      animationFrameId,
      exitTween: null,
      promptTween: null,
    };

    return () => {
      window.removeEventListener("resize", handleResize);
      themeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      timer.dispose();

      sceneRef.current?.exitTween?.kill();
      sceneRef.current?.promptTween?.kill();

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      sceneRef.current = null;
    };
  }, []);

  const startExit = useCallback(
    (options?: { onStart?: () => void }): Promise<void> => {
      if (hasExitedRef.current) {
        return Promise.resolve();
      }

      hasExitedRef.current = true;

      const sceneState = sceneRef.current;
      const loadingText = loadingTextRef.current;
      const loader = loaderRef.current;

      options?.onStart?.();

      if (loader) {
        loader.style.pointerEvents = "none";
        loader.style.backgroundColor = "transparent";
      }

      return new Promise((resolve) => {
        if (!sceneState) {
          resolve();
          return;
        }

        if (loadingText) {
          loadingText.classList.remove("animate-pulse");

          sceneState.promptTween = gsap.to(loadingText, {
            opacity: 0,
            y: -25,
            duration: 0.5,
            ease: "power2.inOut",
          });
        }

        sceneState.exitTween = gsap.to(sceneState.uniforms.uTransition, {
          value: 1.0,
          duration: EXIT_DURATION,
          ease: "power2.inOut",
          onComplete: resolve,
        });
      });
    },
    [],
  );

  useImperativeHandle(ref, () => ({ startExit }), [startExit]);

  return (
    <div
      id="loader"
      ref={loaderRef}
      aria-hidden="false"
      aria-busy="true"
      className="fixed inset-0 z-[100000001] bg-black"
      style={{ backgroundColor: "black" }}
    >
      <canvas
        id="loader-canvas"
        ref={canvasRef}
        className="pointer-events-none block h-full w-full"
      />
      <p
        ref={loadingTextRef}
        className="click-prompt pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 animate-pulse font-excon text-sm lowercase tracking-[0.2em] text-zinc-50"
      >
        loading
      </p>
    </div>
  );
});

PageLoader.displayName = "PageLoader";
