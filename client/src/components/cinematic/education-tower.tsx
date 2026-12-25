"use client";

import { motion } from "framer-motion";
import { education } from "@/data/about";
import { resume } from "@/data/resume";

export function EducationTower() {
  return (
    <section className="relative py-24">
      <div className="shell">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-3xl font-light text-accent-soft sm:text-4xl"
          style={{ textShadow: "0 0 24px rgba(240,180,41,0.4)" }}
        >
          The Archive
        </motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground">
          Where the foundation was laid.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-2xl rounded-3xl border border-accent/30 bg-gradient-to-b from-card/80 to-background p-10 text-center shadow-[0_0_60px_-20px_rgba(240,180,41,0.5)]"
        >
          <div className="mx-auto size-16 rounded-full border border-accent/40 bg-accent/10 shadow-[0_0_30px_rgba(240,180,41,0.6)]" />
          <h3 className="mt-6 text-xl font-medium text-foreground">
            {resume.education.degree}
          </h3>
          <p className="mt-2 text-sm text-accent-soft">
            {resume.education.institution}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {resume.education.detail}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {education.focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                {f}
              </span>
            ))}
          </div>
          <p className="mt-6 text-[11px] text-foreground-subtle">
            {education.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}