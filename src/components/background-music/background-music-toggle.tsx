"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

const AUDIO_SRC = encodeURI("/Nothing Changed, But It Felt Better.mp3");
const AUDIO_VOLUME = 0.4;

export interface BackgroundMusicHandle {
  play: () => Promise<boolean>;
}

interface BackgroundMusicToggleProps {
  showToggle?: boolean;
}

export const BackgroundMusicToggle = forwardRef<
  BackgroundMusicHandle,
  BackgroundMusicToggleProps
>(function BackgroundMusicToggle({ showToggle = true }, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;

    try {
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggleAudio = useCallback(async () => {
    if (isPlaying) {
      pauseAudio();
      return;
    }

    await playAudio();
  }, [isPlaying, pauseAudio, playAudio]);

  useImperativeHandle(ref, () => ({ play: playAudio }), [playAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = AUDIO_VOLUME;
    audio.loop = true;
    audio.preload = "auto";

    const handleCanPlay = () => {
      void playAudio();
    };

    audio.addEventListener("canplaythrough", handleCanPlay, { once: true });
    void playAudio();

    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.pause();
    };
  }, [playAudio]);

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" />

      <button
        type="button"
        onClick={() => void toggleAudio()}
        aria-label={
          isPlaying ? "Pause background music" : "Play background music"
        }
        aria-pressed={isPlaying}
        aria-hidden={!showToggle}
        tabIndex={showToggle ? 0 : -1}
        className={cn(
          "group fixed bottom-5 right-5 z-[100000002] pointer-events-auto transition-opacity duration-300 active:scale-95",
          showToggle ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 rounded-md bg-amber-400/30 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

          <svg
            viewBox="0 0 64 40"
            className="relative z-10 h-10 w-16 cursor-pointer"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="2"
              y="2"
              width="60"
              height="36"
              rx="4"
              className="fill-zinc-900 stroke-amber-400 dark:fill-zinc-950"
              strokeWidth="1.5"
            />

            <rect
              x="10"
              y="6"
              width="44"
              height="8"
              rx="1"
              className={cn(
                "fill-amber-400/80 transition-opacity duration-500",
                isPlaying ? "opacity-100" : "opacity-60",
              )}
            />

            <rect
              x="12"
              y="18"
              width="40"
              height="10"
              rx="1"
              className="fill-zinc-800/90"
            />

            <line
              x1="27"
              y1="23"
              x2="37"
              y2="23"
              className={cn(
                "stroke-amber-400/70 transition-opacity duration-500",
                isPlaying ? "opacity-100" : "opacity-40",
              )}
              strokeWidth="1"
            />

            <g
              className={cn(isPlaying && "animate-[spin_3s_linear_infinite]")}
              style={{ transformOrigin: "22px 23px" }}
            >
              <circle
                cx="22"
                cy="23"
                r="5"
                className="fill-zinc-700 stroke-amber-400/60"
                strokeWidth="1"
              />
              <circle cx="22" cy="23" r="2" className="fill-amber-400" />
            </g>

            <g
              className={cn(isPlaying && "animate-[spin_3s_linear_infinite]")}
              style={{ transformOrigin: "42px 23px" }}
            >
              <circle
                cx="42"
                cy="23"
                r="5"
                className="fill-zinc-700 stroke-amber-400/60"
                strokeWidth="1"
              />
              <circle cx="42" cy="23" r="2" className="fill-amber-400" />
            </g>

            <circle cx="8" cy="34" r="1" className="fill-zinc-600" />
            <circle cx="56" cy="34" r="1" className="fill-zinc-600" />
          </svg>
        </div>
      </button>
    </>
  );
});

BackgroundMusicToggle.displayName = "BackgroundMusicToggle";
