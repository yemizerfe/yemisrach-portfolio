import { skillCategories } from "@/data/engineering";

const techs = [
  "Node.js", "PostgreSQL", "React", "Docker", "Python",
  "TypeScript", "Next.js", "MongoDB", "Express", "Tailwind CSS",
];

export function SceneSkills() {
  return (
    <section
      id="engineering"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(240,180,41,0.06),transparent_70%)]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-1 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-t from-transparent via-[#f0b429] to-transparent opacity-60 blur-sm" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="mb-8">
          <p className="font-mono text-sm tracking-widest text-[#f0b429]">04 / Skills</p>
          <h2 className="mt-2 font-serif text-3xl text-[#f5f0e6] sm:text-4xl md:text-5xl">
            My technical arsenal
          </h2>
        </div>

        <div className="relative mx-auto h-96 max-w-4xl">
          {techs.map((t, i) => {
            const angle = (i / techs.length) * Math.PI * 2;
            const radius = 140 + (i % 3) * 40;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <div
                key={t}
                className="absolute flex items-center gap-2 rounded-full border border-[#f0b429]/30 bg-[#f0b429]/10 px-4 py-2 text-sm text-[#f0b429] backdrop-blur-sm shadow-[0_0_20px_-5px_rgba(240,180,41,0.4)]"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {t}
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-xl border border-[#f0b429]/20 bg-[#050505]/60 p-4"
            >
              <h4 className="text-sm font-medium text-[#f0b429]">{cat.title}</h4>
              <p className="mt-1 text-xs text-[#f5f0e6]/50">
                {cat.skills.length} skills
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}