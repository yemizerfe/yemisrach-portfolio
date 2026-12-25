import { projects } from "@/data/projects";
import Link from "next/link";

export function SceneProjects() {
  return (
    <section
      id="projects"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(240,180,41,0.08),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(240,180,41,0.03)_50%,transparent_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="mb-8">
          <p className="font-mono text-sm tracking-widest text-[#f0b429]">02 / Projects</p>
          <h2 className="mt-2 font-serif text-3xl text-[#f5f0e6] sm:text-4xl md:text-5xl">
            Step into my project world
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#f0b429]/30 bg-[#f0b429]/5 p-8 backdrop-blur-md shadow-[0_0_60px_-10px_rgba(240,180,41,0.3)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-3xl text-[#f5f0e6]">Projects</h3>
              <p className="mt-2 text-sm text-[#f5f0e6]/60">
                Explore my work and innovations
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f0b429]/40 text-[#f0b429]">
              →
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {projects.map((p, i) => (
              <div
                key={p.id ?? i}
                className="rounded-xl border border-[#f0b429]/20 bg-[#050505]/60 p-5 transition hover:border-[#f0b429]/50"
              >
                <h4 className="font-medium text-[#f5f0e6]">{p.title}</h4>
                <p className="mt-2 text-xs text-[#f5f0e6]/50 line-clamp-2">
                  {p.description}
                </p>
                {p.liveUrl && (
                  <Link
                    href={p.liveUrl}
                    target="_blank"
                    className="mt-3 inline-block text-xs text-[#f0b429] hover:underline"
                  >
                    View →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}