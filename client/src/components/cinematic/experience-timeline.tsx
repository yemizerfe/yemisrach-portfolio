"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";

export function ExperienceTimeline() {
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
          The Ascent
        </motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground">
          Roles and internships, in order.
        </p>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent via-accent/40 to-transparent md:left-1/2" />
          {resume.experience.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative mb-12 pl-12 md:pl-0"
            >
              <div className="absolute left-4 top-2 size-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_rgba(240,180,41,0.8)] md:left-1/2" />
              <div
                className={`md:w-1/2 ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                }`}
              >
                <div className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    {role.meta ?? role.location}
                  </p>
                  <h3 className="mt-2 text-lg font-medium text-foreground">
                    {role.title}
                  </h3>
                  <p className="text-sm text-accent-soft">{role.organisation}</p>
                  <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                    {role.bullets.slice(0, 2).map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}