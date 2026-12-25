import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { AuroraBackdrop } from "@/components/shared/aurora-backdrop";
import { BackendGraphBackdrop } from "@/components/shared/backend-graph-backdrop";
import { PortraitFrame } from "@/components/shared/portrait-frame";
import { HeroSequence } from "@/components/sections/hero-sequence";
import { MagicalText } from "@/components/cinematic/magical-text";
import { TechMarquee } from "@/components/shared/tech-marquee";
import { Button } from "@/components/ui/button";
import { skillCategories } from "@/data/engineering";
import { projects } from "@/data/projects";
import { focusAreas, siteConfig } from "@/data/site";
import { accents, accentFor } from "@/lib/accents";
import { cn } from "@/lib/utils";

export function Hero() {
  const caseStudies = projects.length;
  const disciplines = skillCategories.length;
  const areaCount = focusAreas.length;

  const plates = [
    {
      id: "cases",
      value: String(caseStudies).padStart(2, "0"),
      label: caseStudies === 1 ? "case study" : "case studies",
      accent: accents.violet,
      className: "-left-3 top-20 animate-float sm:-left-6",
    },
    {
      id: "disciplines",
      value: String(disciplines).padStart(2, "0"),
      label: "disciplines",
      accent: accents.cyan,
      className: "-right-3 top-[58%] animate-float-slow sm:-right-6",
    },
    {
      id: "areas",
      value: String(areaCount).padStart(2, "0"),
      label: "focus areas",
      accent: accents.champagne,
      className: "left-2 bottom-6 animate-float",
    },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 md:pt-40 lg:pt-48"
    >
      <BackendGraphBackdrop
        variant="hero"
        className="h-[900px] sm:h-[920px] md:h-[960px] lg:h-[1000px]"
      />
      <AuroraBackdrop className="h-[900px] sm:h-[920px] md:h-[960px] lg:h-[1000px]" />
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-x-0 top-0 h-[900px] sm:h-[920px] md:h-[960px] lg:h-[1000px]"
      />
      <div
        aria-hidden="true"
        className="hero-wash pointer-events-none absolute inset-x-0 top-0 h-[900px] sm:h-[920px] md:h-[960px] lg:h-[1000px]"
      />

      <HeroSequence />

      <div className="shell relative">
        <div className="grid items-start gap-12 pb-20 sm:gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:gap-12 lg:pb-28 xl:gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-9">
              <div data-seq="status" className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/[0.09] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-emerald-soft shadow-[0_0_22px_-6px] shadow-accent-emerald/80">
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-node-pulse rounded-full bg-accent-emerald"
                  />
                  {siteConfig.status}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground-subtle">
                  {siteConfig.location}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <p
                  data-seq="intro"
                  className="text-base font-medium tracking-tight text-accent-violet-soft sm:text-lg"
                >
                  Hi, I’m {siteConfig.name}.
                </p>

                <h1 className="text-2xl font-light tracking-tight text-accent-soft sm:text-3xl">
                  <MagicalText text={siteConfig.name.toUpperCase()} />
                </h1>

                <h1
                  id="hero-heading"
                  data-seq="headline"
                  className="text-gradient-vivid animate-text-sheen text-glow max-w-2xl text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.75rem]"
                >
                  {siteConfig.role}
                </h1>

                <p
                  data-seq="lead"
                  className="max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base"
                >
                  {siteConfig.intro}
                </p>

                <p
                  data-seq="support"
                  className="max-w-xl text-[13.5px] leading-relaxed text-foreground-subtle"
                >
                  {siteConfig.supporting}
                </p>

                <ul
                  aria-label="Focus areas"
                  data-seq="areas"
                  className="flex flex-wrap gap-1.5"
                >
                  {focusAreas.map((area) => {
                    const accent = accentFor(area);

                    return (
                      <li
                        key={area}
                        className={cn(
                          "rounded-full border px-2.5 py-1 font-mono text-[10.5px] tracking-tight",
                          accent.chip,
                        )}
                      >
                        {area}
                      </li>
                    );
                  })}
                </ul>

                <div data-seq="marquee">
                  <TechMarquee label="Built with" className="max-w-xl" />
                </div>
              </div>

              <div data-seq="cta" className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/#projects">
                    View Projects
                    <ArrowUpRight />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="secondary">
                  <Link href={siteConfig.resumePath}>
                    <FileText />
                    View Resume
                  </Link>
                </Button>
              </div>

              <div
                data-seq="focus"
                className="flex flex-col gap-3 border-t border-border pt-6"
              >
                <p className="eyebrow text-accent-soft">Current focus</p>
                <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                  {siteConfig.engineeringFocus}
                </p>
                <p className="max-w-xl text-[12.5px] leading-relaxed text-foreground-subtle">
                  {siteConfig.availability}
                </p>
              </div>
            </div>
          </div>

          <div data-seq="portrait">
            <div className="relative mx-auto w-full max-w-[23rem] sm:max-w-[24rem] lg:ml-4 lg:mr-auto lg:max-w-[25rem]">
              <div className="glow-ring aurora-border relative rounded-xl">
                <PortraitFrame />
              </div>

              {plates.map((plate) => (
                <div
                  key={plate.id}
                  aria-hidden="true"
                  data-seq="plate"
                  className={cn(
                    "absolute hidden items-center gap-2.5 rounded-xl border border-border/80 bg-card/80 px-3 py-2 backdrop-blur-md sm:flex",
                    plate.className,
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      plate.accent.mark,
                    )}
                  />
                  <span className="font-mono text-[15px] leading-none tracking-tight text-foreground">
                    {plate.value}
                  </span>
                  <span className="eyebrow">{plate.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}