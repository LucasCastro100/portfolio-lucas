"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/** Título que entra palavra por palavra, subindo de dentro de uma máscara. */
export function SplitTitle({
  text,
  className,
  delay = 0,
  as = "h1",
  inView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2";
  /** Anima quando entra na tela, em vez de no carregamento. */
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = as === "h1" ? motion.h1 : motion.h2;

  const word: Variants = {
    hidden: { y: "105%" },
    show: (i: number) => ({
      y: 0,
      transition: { duration: 0.9, delay: delay + i * 0.09, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      {...(inView
        ? { whileInView: "show", viewport: { once: true, margin: "-40px" } }
        : { animate: "show" })}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block will-change-transform" variants={word} custom={i}>
            {w}
          </motion.span>
          {i < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </Tag>
  );
}
