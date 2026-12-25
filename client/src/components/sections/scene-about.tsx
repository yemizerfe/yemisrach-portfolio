import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/engineering";

export function SceneAbout() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(240,180,41,0.06),transparent_70%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="mb-8 text-right">
          <p className="font-mono text-sm tracking-widest text-[#f0b429]">03 / About</p>
          <h2 className="mt-2 font-serif text-3xl text-[#f5f0e6] sm:text-4xl md:text-5xl">
            Know my story
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#f0b429]/30 bg-[#f0b429]/5 p-8 backdrop-blur-md shadow-[0_0_60px_-10px_rgba(240,180,41,0.3)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-3xl text-[#f5f0e6]">About Me</h3>
              <p className="mt-2 text-sm text-[#f5f0e6]/60">
                A developer, a problem solver, and a lifelong learner.
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f0b429]/40 text-[#f0b429]">
              →
            </div>
          </div>

          <div className="mt-8 space-y-4 text-[#f5f0e6]/70">
            <p>{siteConfig.intro}</p>
            <p>{siteConfig.supporting}</p>
            <p className="text-sm text-[#f5f0e6]/50">{siteConfig.engineeringFocus}</p>
            <p className="text-sm text-[#f5f0e6]/50">{siteConfig.availability}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {skillCategories.map((cat) => (
              <span
                key={cat.id}
                className="rounded-full border border-[#f0b429]/30 bg-[#f0b429]/10 px-3 py-1 text-xs text-[#f0b429]"
              >
                {cat.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}