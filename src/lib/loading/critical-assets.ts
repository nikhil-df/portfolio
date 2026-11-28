/**
 * Above-the-fold images that must finish loading before the loader exit runs.
 * Keep this list in sync with the hero carousel, hobby grid, avatar, and spotify fallback.
 */
export const CRITICAL_IMAGE_URLS = [
  "/images/13.jpg",
  "/images/14.jpg",
  "/images/nikhilpfp.jpeg",
  "/hobby/anime_boci.jpg",
  "/hobby/game.jpg",
  "/hobby/foody.jpg",
  "/hobby/wtv_excite_me.jpg" , 
] as const;

export type CriticalImageUrl = (typeof CRITICAL_IMAGE_URLS)[number];
