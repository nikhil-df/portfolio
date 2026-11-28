import { CRITICAL_IMAGE_URLS } from "./critical-assets";

function waitForImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";

    image.onload = () => resolve();
    image.onerror = () =>
      reject(new Error(`Critical image failed to load: ${src}`));

    image.src = src;
  });
}

async function waitForFonts(): Promise<void> {
  if (!("fonts" in document)) {
    return;
  }

  await document.fonts.ready;
}

export async function waitForCriticalAssets(): Promise<void> {
  await Promise.all([
    waitForFonts(),
    ...CRITICAL_IMAGE_URLS.map((url) => waitForImage(url)),
  ]);
}
