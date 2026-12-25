import { siteConfig, contactChannels } from "@/data/site";
import Link from "next/link";

export function SceneContact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f0b429]/40 shadow-[0_0_80px_20px_rgba(240,180,41,0.2)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f0b429]/60 shadow-[0_0_60px_10px_rgba(240,180,41,0.3)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,180,41,0.3),transparent_70%)]" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center">
        <p className="font-mono text-sm tracking-widest text-[#f0b429]">05 / Contact</p>
        <h2 className="mt-4 font-serif text-4xl text-[#f5f0e6] sm:text-5xl md:text-6xl">
          Let&apos;s build together
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {contactChannels.map((ch) => (
            <Link
              key={ch.id}
              href={ch.href}
              target={ch.external ? "_blank" : undefined}
              className="rounded-full border border-[#f0b429]/40 bg-[#f0b429]/10 px-6 py-3 text-sm text-[#f0b429] backdrop-blur-sm transition hover:bg-[#f0b429]/20"
            >
              {ch.label}
            </Link>
          ))}
        </div>

        <p className="mt-8 text-sm text-[#f5f0e6]/50">{siteConfig.location}</p>
      </div>
    </section>
  );
}