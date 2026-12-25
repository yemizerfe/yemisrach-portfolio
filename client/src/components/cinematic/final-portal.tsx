"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function FinalPortal() {
  return (
    <section className="relative py-24">
      <div className="shell text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl rounded-3xl border border-accent/30 bg-gradient-to-b from-accent/10 to-transparent p-12 shadow-[0_0_80px_-30px_rgba(240,180,41,0.6)]"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            The Final Portal
          </p>
          <h2 className="mt-4 text-3xl font-light text-accent-soft sm:text-4xl">
            Let's build something that lasts.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Reach out and I will get back to you.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-8 inline-block rounded-full border border-accent bg-accent/20 px-8 py-3 text-sm font-medium text-accent-soft transition hover:bg-accent/30 hover:shadow-[0_0_30px_rgba(240,180,41,0.6)]"
          >
            {siteConfig.email}
          </a>
        </motion.div>
      </div>
    </section>
  );
}