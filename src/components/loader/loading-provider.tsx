"use client";

import { useEffect, useRef, useState } from "react";
import { PageLoader, type PageLoaderHandle } from "./page-loader";
import { BackgroundMusicToggle, type BackgroundMusicHandle } from "@/components/background-music/background-music-toggle";
import { waitForCriticalAssets } from "@/lib/loading/wait-for-critical-assets";
import { waitForNextFrame } from "@/lib/loading/wait-for-next-frame";

function lockScroll() {
  document.documentElement.dataset.loading = "true";
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

function unlockScroll() {
  document.documentElement.dataset.loading = "false";
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const loaderRef = useRef<PageLoaderHandle>(null);
  const musicRef = useRef<BackgroundMusicHandle>(null);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    let cancelled = false;

    lockScroll();

    async function runLoaderSequence() {
      try {
        await waitForCriticalAssets();
        await waitForNextFrame();

        if (cancelled) return;

        await loaderRef.current?.startExit({
          onStart: () => {
            unlockScroll();
            void musicRef.current?.play();
          },
        });

        if (cancelled) return;

        setShowLoader(false);
      } catch (error) {
        console.error("[LoadingProvider] Failed during loader sequence:", error);

        if (cancelled) return;

        try {
          await loaderRef.current?.startExit({
            onStart: () => {
              unlockScroll();
              void musicRef.current?.play();
            },
          });
        } catch {
          // Fail open so the site is never permanently blocked.
        }

        unlockScroll();
        setShowLoader(false);
      }
    }

    void runLoaderSequence();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {children}
      <BackgroundMusicToggle ref={musicRef} showToggle={!showLoader} />
      {showLoader ? <PageLoader ref={loaderRef} /> : null}
    </>
  );
}
