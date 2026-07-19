import { skills, languages } from "../data"
import { SkillBadge } from "./TechIcon"
import Reveal from "./Reveal"

const ROWS = [
  { key: "langages", label: "Langages" },
  { key: "web", label: "Web" },
  { key: "bureautique", label: "Bureautique & gestion" },
  { key: "outils", label: "Logiciels & outils" },
  { key: "softskills", label: "Soft skills" },
]

export default function Skills() {
  return (
    <section id="competences" className="border-b border-black/10 bg-neutral-50 px-6 py-28 text-ink-950">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-black/40">
          05 — Compétences
        </p>
        <h2 className="mt-3 font-script text-4xl text-ink-950 sm:text-5xl">
          Mes skills
        </h2>

        <div className="mt-16 divide-y divide-black/10">
          {ROWS.map((row, i) => (
            <Reveal key={row.key} delay={i * 80}>
            <div
              className="grid gap-4 py-8 md:grid-cols-[140px_1fr] md:items-start"
            >
              <div>
                <span className="font-serif text-4xl text-black/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-black/50">
                  {row.label}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills[row.key].length > 0 ? (
                  skills[row.key].map((s) => (
                    <SkillBadge key={s.label} label={s.label} icon={s.icon} hint={s.hint} tone="light" />
                  ))
                ) : (
                  <span className="text-sm text-black/30">À compléter</span>
                )}
              </div>
            </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-20 text-center text-xs font-semibold uppercase tracking-wider text-black/40">
          Langues parlées
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="rounded-2xl border border-black/10 bg-white px-6 py-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
            >
              <p className="font-script text-3xl text-ink-950">{lang.code}</p>
              <p className="mt-2 text-sm font-semibold">{lang.name}</p>
              <p className="text-xs italic text-black/50">{lang.level}</p>
              <div className="mt-3 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${
                      i < lang.dots ? "bg-ink-950" : "bg-black/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
