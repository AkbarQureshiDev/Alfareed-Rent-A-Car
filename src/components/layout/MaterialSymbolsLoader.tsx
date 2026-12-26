"use client";

import { useEffect } from "react";

const MATERIAL_SYMBOLS_HREF =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=optional";

/**
 * Loads Google Material Symbols asynchronously without passing a string `onLoad`
 * attribute in JSX (which throws a React 19 console error).
 */
export function MaterialSymbolsLoader() {
  useEffect(() => {
    const existing = document.querySelector<HTMLLinkElement>(
      `link[data-material-symbols="true"]`,
    );
    if (existing) {
      if (existing.media !== "all") existing.media = "all";
      return;
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = MATERIAL_SYMBOLS_HREF;
    link.media = "print";
    link.setAttribute("data-material-symbols", "true");
    link.addEventListener("load", () => {
      link.media = "all";
    });
    document.head.appendChild(link);
  }, []);

  return null;
}
