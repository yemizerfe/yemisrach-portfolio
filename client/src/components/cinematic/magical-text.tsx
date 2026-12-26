"use client";

import { motion } from "framer-motion";

export function MagicalText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const letters = text.split("");
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      style={{ position: "relative", display: "inline-block" }}
    >
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          style={{ textShadow: "0 0 18px rgba(240,180,41,0.55)" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-full w-[2px] bg-gradient-to-b from-accent to-transparent"
        initial={{ left: "0%", opacity: 0 }}
        animate={{ left: "100%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: letters.length * 0.08 + 0.4, ease: "linear" }}
        style={{ boxShadow: "0 0 12px rgba(240,180,41,0.9)" }}
      />
    </motion.span>
  );
}