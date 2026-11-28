"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";

import IntvertedCurve from "@/components/reusable-component/inverted-curve";

const SECTIONS = [
  { text: "", image: "/images/img4.jpeg" },
  { text: "", image: "/images/img8.jpeg" },
  { text: "", image: "/images/img9.jpeg" },
  { text: "", image: "/images/img7.jpeg" },
];

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D u_texture0;
  uniform sampler2D u_texture1;
  uniform sampler2D u_displacement;
  uniform float u_progress;
  uniform float u_strength;
  uniform float u_rgbShift;
  uniform float u_scale;
  uniform vec2 u_resolution;
  uniform vec2 u_textureResolution0;
  uniform vec2 u_textureResolution1;
  uniform float u_hover;

  varying vec2 vUv;

  vec2 coverUV(vec2 uv, vec2 planeRes, vec2 texRes) {
    float scale = max(planeRes.x / texRes.x, planeRes.y / texRes.y);
    vec2 newSize = texRes * scale;
    return uv * (planeRes / newSize) + (newSize - planeRes) / 2.0 / newSize;
  }

  void main() {
    // Displacement with wave animation
    float disp = texture2D(u_displacement, vUv).r;
    disp = mix(disp, disp * (sin(vUv.y * 10.0 + u_progress * 6.28) * 0.5 + 0.5), 0.3);

    // Calculate cover UVs for both textures
    vec2 uv0 = coverUV(vUv, u_resolution, u_textureResolution0);
    vec2 uv1 = coverUV(vUv, u_resolution, u_textureResolution1);

    // Scale zoom effect during transition
    float scaleEffect = 1.0 + u_progress * (1.0 - u_progress) * u_scale;
    vec2 center = vec2(0.5);

    // Distorted UVs with displacement
    vec2 distortedUV0 = (uv0 - center) / scaleEffect + center + u_progress * disp * u_strength * vec2(1.0, 0.5);
    vec2 distortedUV1 = (uv1 - center) * scaleEffect + center - (1.0 - u_progress) * disp * u_strength * vec2(1.0, 0.5);

    // RGB chromatic aberration offset
    float rgbOffset = u_progress * (1.0 - u_progress) * u_rgbShift;

    // Sample textures with RGB shift
    vec4 tex0 = vec4(
      texture2D(u_texture0, distortedUV0 + vec2(rgbOffset, 0.0)).r,
      texture2D(u_texture0, distortedUV0).g,
      texture2D(u_texture0, distortedUV0 - vec2(rgbOffset, 0.0)).b,
      texture2D(u_texture0, distortedUV0).a
    );

    vec4 tex1 = vec4(
      texture2D(u_texture1, distortedUV1 + vec2(rgbOffset, 0.0)).r,
      texture2D(u_texture1, distortedUV1).g,
      texture2D(u_texture1, distortedUV1 - vec2(rgbOffset, 0.0)).b,
      texture2D(u_texture1, distortedUV1).a
    );

    // Blend textures
    vec4 finalColor = mix(tex0, tex1, smoothstep(0.0, 1.0, u_progress));

    // Convert to black and white (grayscale) or show original color on hover
    float grayscale = dot(finalColor.rgb, vec3(0.299, 0.587, 0.114));
    gl_FragColor = vec4(mix(vec3(grayscale), finalColor.rgb, u_hover), finalColor.a);
  }
`;

export default function ImageCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);

  // Store persistent Three.js references inside a ref to avoid React render updates
  const glRef = useRef<{
    renderer: THREE.WebGLRenderer | null;
    camera: THREE.OrthographicCamera | null;
    scene: THREE.Scene | null;
    mesh: THREE.Mesh | null;
    textures: THREE.Texture[];
    displacement13: THREE.Texture | null;
    displacement14: THREE.Texture | null;
    currentIndex: number;
    targetIndex: number;
    isTransitioning: boolean;
    animationFrameId: number | null;
  }>({
    renderer: null,
    camera: null,
    scene: null,
    mesh: null,
    textures: [],
    displacement13: null,
    displacement14: null,
    currentIndex: 0,
    targetIndex: 0,
    isTransitioning: false,
    animationFrameId: null,
  });

  // Texture loader helper
  const loadTexture = (url: string): Promise<THREE.Texture> => {
    return new Promise((resolve, reject) => {
      new THREE.TextureLoader().load(
        url,
        (texture) => {
          texture.wrapS = THREE.RepeatWrapping;
          texture.wrapT = THREE.RepeatWrapping;
          resolve(texture);
        },
        undefined,
        (err) => {
          console.error(`Failed to load texture from URL: ${url}`, err);
          reject(new Error(`Failed to load texture at ${url}`));
        },
      );
    });
  };

  const setTextureResolution = (
    material: THREE.ShaderMaterial,
    index: number,
    texture: THREE.Texture,
  ) => {
    const img = texture.image as HTMLImageElement;
    if (img?.width) {
      material.uniforms[`u_textureResolution${index}`].value.set(
        img.width,
        img.height,
      );
    }
  };

  // Ref for recursive transition to bypass useCallback circular dependencies
  const transitionToRef = useRef<(index: number) => void>(() => {});

  // Perform slide transition using displacement shaders and GSAP
  const transitionTo = useCallback(
    (index: number) => {
      const gl = glRef.current;
      if (
        !gl.mesh ||
        gl.textures.length === 0 ||
        index === gl.currentIndex ||
        gl.isTransitioning
      ) {
        gl.targetIndex = index;
        return;
      }

      gl.targetIndex = index;
      gl.isTransitioning = true;
      setActiveIdx(index);

      // Text Transition: fade and slide down
      if (textRef.current) {
        gsap.to(textRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: "power2.in",
          onComplete: () => {
            if (textRef.current) {
              textRef.current.innerText = SECTIONS[index].text;
              gsap.fromTo(
                textRef.current,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 2, ease: "power2.out" },
              );
            }
          },
        });
      }

      const material = gl.mesh.material as THREE.ShaderMaterial;

      // Alternate displacement maps (effect 13 on even target indices, 14 on odd)
      const displacement =
        index % 2 === 0 ? gl.displacement13 : gl.displacement14;
      if (displacement) {
        material.uniforms.u_displacement.value = displacement;
      }

      material.uniforms.u_texture1.value = gl.textures[index];
      setTextureResolution(material, 1, gl.textures[index]);

      gsap.to(material.uniforms.u_progress, {
        value: 1,
        duration: 1.8,
        ease: "power3.inOut",
        onComplete: () => {
          material.uniforms.u_texture0.value = gl.textures[index];
          setTextureResolution(material, 0, gl.textures[index]);
          material.uniforms.u_progress.value = 0;
          gl.currentIndex = index;
          gl.isTransitioning = false;

          if (gl.targetIndex !== gl.currentIndex) {
            transitionToRef.current(gl.targetIndex);
          }
        },
      });
    },
    [setActiveIdx],
  );

  // Keep the ref updated with the latest callback reference
  useEffect(() => {
    transitionToRef.current = transitionTo;
  }, [transitionTo]);

  const handleNext = useCallback(() => {
    const nextIdx = (activeIdx + 1) % SECTIONS.length;
    transitionTo(nextIdx);
  }, [activeIdx, transitionTo]);

  const handlePrev = useCallback(() => {
    const prevIdx = (activeIdx - 1 + SECTIONS.length) % SECTIONS.length;
    transitionTo(prevIdx);
  }, [activeIdx, transitionTo]);

  const handleDotClick = useCallback(
    (index: number) => {
      transitionTo(index);
    },
    [transitionTo],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Initialize WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Orthographic Camera
    const camera = new THREE.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      -1,
      1,
    );
    const scene = new THREE.Scene();

    // 3. Plane Mesh & Custom Shader Material
    const geometry = new THREE.PlaneGeometry(width, height);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_texture0: { value: null },
        u_texture1: { value: null },
        u_displacement: { value: null },
        u_progress: { value: 0 },
        u_resolution: { value: new THREE.Vector2(width, height) },
        u_textureResolution0: { value: new THREE.Vector2(1, 1) },
        u_textureResolution1: { value: new THREE.Vector2(1, 1) },
        u_strength: { value: 0.8 },
        u_rgbShift: { value: 0.05 },
        u_scale: { value: 0.15 },
        u_hover: { value: 0.0 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Save refs for resize & transitions
    glRef.current.renderer = renderer;
    glRef.current.camera = camera;
    glRef.current.scene = scene;
    glRef.current.mesh = mesh;

    // Load initial textures & displacement map
    let isMounted = true;
    Promise.all([
      Promise.all(SECTIONS.map((section) => loadTexture(section.image))),
      loadTexture("/images/13.jpg"), // displacement effect 13
      loadTexture("/images/14.jpg"), // displacement effect 14
    ])
      .then(([loadedTextures, displacement13, displacement14]) => {
        if (!isMounted) return;

        glRef.current.textures = loadedTextures;
        glRef.current.displacement13 = displacement13;
        glRef.current.displacement14 = displacement14;

        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.u_texture0.value = loadedTextures[0];
        mat.uniforms.u_texture1.value = loadedTextures[0];
        mat.uniforms.u_displacement.value = displacement13;

        setTextureResolution(mat, 0, loadedTextures[0]);
        setTextureResolution(mat, 1, loadedTextures[0]);

        // Trigger render loop
        const tick = () => {
          renderer.render(scene, camera);
          glRef.current.animationFrameId = requestAnimationFrame(tick);
        };
        tick();
      })
      .catch((err) => {
        console.error("WebGL Texture Loading Error:", err);
      });

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera || !mesh) return;
      const w = container.clientWidth;
      const h = container.clientHeight;

      renderer.setSize(w, h);

      camera.left = -w / 2;
      camera.right = w / 2;
      camera.top = h / 2;
      camera.bottom = -h / 2;
      camera.updateProjectionMatrix();

      mesh.geometry.dispose();
      mesh.geometry = new THREE.PlaneGeometry(w, h);

      const mat = mesh.material as THREE.ShaderMaterial;
      mat.uniforms.u_resolution.value.set(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup logic on unmount
    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);

      if (glRef.current.animationFrameId) {
        cancelAnimationFrame(glRef.current.animationFrameId);
      }

      // Dispose of Three.js objects
      geometry.dispose();
      material.dispose();
      glRef.current.textures.forEach((tex) => tex.dispose());
      if (glRef.current.displacement13) glRef.current.displacement13.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Autoplay functionality (moves to next slide every 5 seconds)
  useEffect(() => {
    const autoplayTimer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(autoplayTimer);
  }, [activeIdx, handleNext]);

  const handleMouseEnter = () => {
    const gl = glRef.current;
    if (gl.mesh) {
      const mat = gl.mesh.material as THREE.ShaderMaterial;
      gsap.to(mat.uniforms.u_hover, {
        value: 1.0,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    const gl = glRef.current;
    if (gl.mesh) {
      const mat = gl.mesh.material as THREE.ShaderMaterial;
      gsap.to(mat.uniforms.u_hover, {
        value: 0.0,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full select-none overflow-hidden group rounded-tr-3xl"
    >
      {/* 1. Canvas Container for WebGL */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full z-0 " />

      {/* 2. Translucent Text Overlay (animates on index update) */}
      {/*<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div
          ref={textRef}
          className="text-white font-sans font-black text-6xl md:text-8xl tracking-widest uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] select-none opacity-100"
        >
          {SECTIONS[0].text}
        </div>
      </div>*/}

      <IntvertedCurve className="z-100! w-44 sm:w-60 text-xs sm:text-[15.5px]">
        some personal moments
      </IntvertedCurve>

      {/* 3. Navigation Controls (Arrow buttons + Bullets) */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 z-20 pointer-events-none">
        <div className="h-6 w-full" /> {/* Spacer */}
        {/* Arrow Keys */}
        <div className="flex justify-between items-center w-full pointer-events-auto">
          {/* Previous Arrow */}
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 border border-white/10 hover:border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
            title="Previous Slide"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 border border-white/10 hover:border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
            title="Next Slide"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
        {/* Bullet indicators */}
        <div className="flex justify-center items-center gap-2 pointer-events-auto mt-2">
          {SECTIONS.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer shadow-md ${
                index === activeIdx
                  ? "w-6 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
              title={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
