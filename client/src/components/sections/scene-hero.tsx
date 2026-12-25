import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function SceneHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(240,180,41,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(240,180,41,0.08),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="font-serif text-5xl font-bold tracking-wide text-[#f0b429] drop-shadow-[0_0_30px_rgba(240,180,41,0.5)] sm:text-7xl md:text-8xl">
          {siteConfig.name.toUpperCase()}
        </h1>
        <p className="mt-4 text-lg text-[#f5f0e6]/80 sm:text-xl md:text-2xl">
          {siteConfig.role}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-sm text-[#f5f0e6]/60 sm:text-base">
          Building the invisible systems
          <br />
          that transform the visible world.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/#projects">
              Explore Projects <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href={siteConfig.resumePath}>
              <FileText /> View Resume
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/#contact">Contact Me</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 font-mono text-xs tracking-widest text-[#f0b429]/60">
        01 / Home
      </div>
      <div className="absolute bottom-8 right-8 text-sm text-[#f5f0e6]/40">
        The journey begins...
      </div>
    </section>
  );
}