"use client";

import InvertCurveLeft from "@/components/reusable-component/inverted-curve-left";
import Image from "next/image";
import React from "react";

const HOBBIES = [
  {
    title: "anime",
    image: "/hobby/anime_boci.jpg",
  },
  {
    title: "games",
    image: "/hobby/game.jpg",
  },
  {
    title: "food",
    image: "/hobby/foody.jpg",
  },
  {
    title: "Whatever sparks my curiosity.",
    image: "/hobby/wtv_excite_me.jpg",
  },
];

export default function Hobby() {
  return (
    <div className="w-full h-full  flex flex-col justify-between relative overflow-hidden font-excon">
      {/* 2x2 Grid of hobbies */}
      <div className="grid grid-cols-2 grid-rows-2 gap-1.5 w-full h-full pr-1">
        {HOBBIES.map((hobby) => (
          <div
            key={hobby.title}
            className="group/item relative w-full h-full rounded-xl overflow-hidden cursor-pointer "
          >
            {/* Background Image with hover zoom */}
            <Image
              src={hobby.image}
              alt={hobby.title}
              fill
              sizes="(max-width: 640px) 25vw, 15vw"
              className="object-cover grayscale group-hover/item:grayscale-0  transition-transform duration-500 ease-out group-hover/item:scale-110"
            />
            {/* Subtle overlay for better text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-90" />
            {/* Title Overlay */}
            <span className="absolute bottom-1.5 left-2 text-[10px] sm:text-[11px] font-bold text-white tracking-wide lowercase drop-shadow-md">
              {hobby.title}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
