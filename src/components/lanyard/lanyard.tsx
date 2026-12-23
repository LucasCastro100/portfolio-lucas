"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BadgeText } from "./badge-art";
import { BadgeFallback } from "./badge-fallback";

const BadgeScene = dynamic(() => import("./badge-scene"), { ssr: false });

type Mode = "pending" | "3d" | "static";

const noopSubscribe = () => () => {};

function canUse3D() {
  const fine = window.matchMedia("(pointer: fine) and (min-width: 768px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Crachá pendurado num cordão. No desktop é uma cena 3D com física (arraste,
 * balance, gire); no celular/movimento reduzido/sem WebGL vira a versão HTML.
 */
export function Lanyard({ className, ...text }: BadgeText & { className?: string }) {
  const { t } = text;
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const supports3D = useMemo(() => isClient && canUse3D(), [isClient]);
  const reduced = useMemo(
    () => isClient && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [isClient],
  );
  const mode: Mode = !isClient ? "pending" : supports3D && !failed ? "3d" : "static";

  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);

  const showFallback = mode !== "3d" || !ready;

  return (
    <div className={cn("relative", className)}>
      {mode === "3d" ? (
        <div className={cn("absolute inset-y-0 -left-16 -right-10 transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}>
          <SceneBoundary onError={onError}>
            <BadgeScene flipped={flipped} onReady={onReady} text={text} />
          </SceneBoundary>
        </div>
      ) : null}

      {showFallback ? (
        <div
          className={cn(
            "absolute inset-x-0 top-0 flex justify-center transition-opacity duration-300",
            mode === "static" ? "opacity-100" : "opacity-0",
          )}
        >
          <BadgeFallback flipped={flipped} swing={!reduced} {...text} />
        </div>
      ) : null}

      <div className="absolute bottom-0 left-1/2 lg:bottom-[10%] flex -translate-x-1/2 items-center gap-3">
        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          aria-label={flipped ? t.showFront : t.showBack}
          aria-pressed={flipped}
          className="group grid size-11 place-items-center rounded-full border border-neon/50 bg-background/80 text-neon backdrop-blur transition-colors hover:bg-neon hover:text-background"
        >
          <RotateCw
            className={cn(
              "size-5 transition-transform duration-700 ease-out motion-reduce:transition-none",
              flipped && "rotate-180",
            )}
          />
        </button>
        {mode === "3d" ? (
          <span className="hidden text-xs text-muted lg:inline">{t.drag}</span>
        ) : null}
      </div>
    </div>
  );
}
