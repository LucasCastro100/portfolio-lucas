"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Rolagem suave em toda a página (desligada com movimento reduzido). */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 }, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
