"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import InvertCurveLeft from "./reusable-component/inverted-curve-left";

const LAST_SONG_STORAGE_KEY = "spotify-last-song";

// Define the interface matching our backend API payload
interface SpotifyTrack {
  isPlaying: boolean;
  isRecent?: boolean;
  title: string | null;
  artist: string;
  album: string;
  albumImageUrl: string;
  songUrl: string;
  progressMs: number;
  durationMs: number;
}

function readCachedSong(): SpotifyTrack | null {
  try {
    const raw = localStorage.getItem(LAST_SONG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SpotifyTrack;
    if (!parsed.title) return null;
    return { ...parsed, isPlaying: false, isRecent: true };
  } catch {
    return null;
  }
}

function cacheSong(track: SpotifyTrack) {
  try {
    const { isRecent: _isRecent, ...persistable } = track;
    localStorage.setItem(LAST_SONG_STORAGE_KEY, JSON.stringify(persistable));
  } catch {
    // Ignore storage errors (private browsing, quota, etc.)
  }
}

function toLastPlayedTrack(track: SpotifyTrack): SpotifyTrack {
  return {
    ...track,
    isPlaying: false,
    isRecent: true,
  };
}

export default function SpotifyPlayer() {
  const [song, setSong] = useState<SpotifyTrack | null>(null);
  const [loading, setLoading] = useState(true);
  const [localProgressMs, setLocalProgressMs] = useState(0);

  // Helper function to format milliseconds into MM:SS
  const formatTime = (ms: number) => {
    if (isNaN(ms) || ms < 0) return "0:00";
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const applyTrack = (track: SpotifyTrack) => {
    const nextTrack = track.isPlaying ? track : toLastPlayedTrack(track);
    setSong(nextTrack);
    setLocalProgressMs(nextTrack.progressMs || 0);
    if (nextTrack.title) cacheSong(nextTrack);
  };

  const applyCachedFallback = () => {
    const cached = readCachedSong();
    if (cached) {
      setSong(cached);
      setLocalProgressMs(cached.progressMs || 0);
      return true;
    }
    return false;
  };

  // Fetch song data from Next.js API route
  const fetchSpotify = async () => {
    try {
      const response = await fetch("/api/spotify", { cache: "no-store" });
      if (!response.ok) throw new Error("API failed");

      const data = (await response.json()) as SpotifyTrack & { error?: string };

      if (data.error || !data.title) {
        applyCachedFallback();
      } else {
        applyTrack(data);
      }
    } catch (err) {
      console.error("Error fetching Spotify data:", err);
      applyCachedFallback();
    } finally {
      setLoading(false);
    }
  };

  // Poll the API every 20 seconds to catch track transitions/updates
  useEffect(() => {
    const cached = readCachedSong();
    if (cached) {
      setSong(cached);
      setLocalProgressMs(cached.progressMs || 0);
      setLoading(false);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTimeout(fetchSpotify, 0);
    const pollInterval = setInterval(fetchSpotify, 20000);
    return () => clearInterval(pollInterval);
  }, []);

  // Set up an active ticking timer when the song is currently playing
  useEffect(() => {
    if (!song || !song.isPlaying) return;

    const progressInterval = setInterval(() => {
      setLocalProgressMs((prev) => {
        const nextProgress = prev + 1000;
        return nextProgress > song.durationMs ? song.durationMs : nextProgress;
      });
    }, 1000);

    return () => clearInterval(progressInterval);
  }, [song]);

  // Loading shimmer state (full height/width)
  if (loading) {
    return (
      <div className="relative w-full h-full bg-zinc-200/80 dark:bg-zinc-900 flex items-center justify-center p-6 box-border overflow-hidden">
        <div className="w-full flex items-center gap-5 animate-pulse">
          <div className="w-20 h-20 bg-zinc-300/80 dark:bg-zinc-800 rounded-2xl shrink-0"></div>
          <div className="flex-1 space-y-3 min-w-0">
            <div className="h-2.5 bg-zinc-300/80 dark:bg-zinc-800 rounded w-1/4"></div>
            <div className="h-3.5 bg-zinc-300/80 dark:bg-zinc-800 rounded w-2/3"></div>
            <div className="h-2.5 bg-zinc-300/80 dark:bg-zinc-800 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  // Empty state when no live or cached track is available
  if (!song) {
    return (
      <div className="relative font-excon w-full h-full bg-zinc-100 dark:bg-zinc-950 flex flex-col justify-between p-5 box-border select-none overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-radial-gradient from-zinc-200 to-zinc-100 dark:from-zinc-900 dark:to-black opacity-40 pointer-events-none" />

        <div className="relative z-10 flex justify-between items-center w-full">
          <div className="bg-black/5 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 px-3 py-1.5 flex items-center gap-2 rounded-full">
            <div className="w-5 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0 text-[10px] font-bold text-zinc-500">
              ♪
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] text-zinc-900 dark:text-white font-bold leading-none">
                last played
              </span>
              <span className="text- [8px] text-zinc-500 dark:text-zinc-400 font-medium leading-none mt-0.5">
                waiting for spotify
              </span>
            </div>
          </div>
        </div>

        <div className="relative font-excon! lowercase z-10 flex flex-col items-center justify-center text-center py-6">
          <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
            No recent track yet
          </h2>
          <p className="text-[10px] text-zinc-400 dark:text-zinc-600 mt-0.5">
            Play something on Spotify to show it here
          </p>
        </div>

        <div className="h-6 w-full" />
      </div>
    );
  }

  // Calculate playback times and progress percentages
  const duration = song.durationMs || 0;
  const progressPercent = duration > 0 ? (localProgressMs / duration) * 100 : 0;
  const remainingMs = duration - localProgressMs;
  const isIdleTrack = !song.isPlaying;
  const isLastPlayed = isIdleTrack && Boolean(song.isRecent);

  // Active / idle / last-played player
  return (
    <div className="relative group w-full h-full overflow-hidden select-none group">
      {/* Background Album Cover Image (stretching to full w and h) */}
      <div className=" w-full h-full bg-zinc-100 dark:bg-zinc-800/80 backdrop-blur-3xl relative z-0 p-10">
        <Image
          src={song.albumImageUrl || "/hobby/anime_boci.jpeg"}
          alt="Album Art Background"
          fill
          sizes="(min-width: 768px) 50vw, 33vw"
          loading="eager"
          className={`relative z-0 rounded-4xl object-center-right object-cover transition-all duration-300 ease-in group-hover:grayscale-0 grayscale ${isIdleTrack ? "opacity-80" : ""}`}
        />
        {/* Overlay gradient to guarantee text readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/45 to-black/25 dark:from-black/90 dark:via-black/55 dark:to-black/35 z-10" />
      </div>

      {/* Main Content Layout Container */}
      <div className="absolute inset-0 z-20 w-full h-full flex flex-col justify-between box-border">
        <div className="flex justify-between items-center w-full font-excon">
          <InvertCurveLeft className="w-18  md:w-20 h-12 px-0 z-30 pointer-events-none">
            <div className="  flex items-center justify-end  h-15  w-full  ">
              <div className=" p-1.5 flex flex-row-reverse -mt-8 justify items-center gap-1  w-50">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-black/20 dark:border-white/20">
                  <Image
                    width={40}
                    height={40}
                    src={song.albumImageUrl || "/hobby/anime_boci.jpeg"}
                    loading="eager"
                    alt="Pill Art"
                    className={`object-cover ${song.isPlaying ? "animate-[spin_10s_linear_infinite]" : ""}`}
                  />
                </div>
              </div>
            </div>
          </InvertCurveLeft>
        </div>

        <div className="w-full flex flex-col gap-3 p-5 font-excon font-black">
          {isLastPlayed ? (
            <p className="px-1 text-[10px] uppercase tracking-[0.18em] text-zinc-300/90">
              last played
            </p>
          ) : null}
          <div className="px-1 min-w-0">
            <p className="text-sm md:text-base text-white font-bold truncate leading-tight">
              {song.title}
            </p>
            <p className="text-[11px] md:text-xs text-zinc-300 truncate mt-0.5">
              {song.artist}
            </p>
          </div>

          <div className="w-full flex flex-col gap-1 px-1">
            <div className="flex justify-between text-[12px] md:text-[14px] text-white font-mono font-medium">
              <span>{formatTime(localProgressMs)}</span>
              <span>-{formatTime(remainingMs)}</span>
            </div>

            <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
              <div
                className={`bg-white h-full rounded-full ${song.isPlaying ? "transition-all duration-1000 ease-linear" : ""}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
