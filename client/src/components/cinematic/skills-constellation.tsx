"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/engineering";

export function SkillsConstellation() {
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
          The Intelligence District
        </motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground">
          Technologies grouped by discipline. Hover a node to illuminate it.
        </p>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="relative rounded-2xl border border-border bg-card/60 p-6 backdrop-blur"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {cat.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground">{cat.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.1 + i * 0.03 }}
                    whileHover={{ scale: 1.1, boxShadow: "0 0 18px rgba(240,180,41,0.6)" }}
                    className="cursor-default rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent-soft transition"
                  >
                    {item}
                  </motion.span>
                ))}
                {cat.exploring?.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}