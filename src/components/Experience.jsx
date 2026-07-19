import { experiences } from "../data"
import Reveal from "./Reveal"

export default function Experience() {
  return (
    <section id="experience" className="border-b border-black/10 bg-neutral-50 px-6 py-28 text-ink-950">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-black/40">
            03 — Expériences
          </p>
          <h2 className="mt-3 font-script text-4xl text-ink-950 sm:text-5xl">
            Expériences professionnelles
          </h2>
        </Reveal>

        <div className="relative mt-16 space-y-10 border-l border-black/10 pl-8 sm:pl-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.role + exp.dates} delay={i * 80}>
              <div className="relative">
                <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-ink-950 sm:-left-[calc(2.5rem+5px)]" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-serif text-2xl">{exp.role}</h3>
                  <span className="text-sm text-black/40">{exp.dates}</span>
                </div>
                <p className="text-sm italic text-black/50">
                  {exp.company && `${exp.company} — `}
                  {exp.location}
                </p>

                <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-4 text-sm leading-relaxed text-black/60">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                {exp.stats && (
                  <div className="mt-5 flex w-fit flex-wrap gap-x-10 gap-y-4 rounded-xl border border-black/10 bg-white px-6 py-5">
                    {exp.stats.map((s) => (
                      <div key={s.label}>
                        <p className="font-serif text-2xl">{s.value}</p>
                        <p className="text-xs text-black/45">{s.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {exp.compliments && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-black/40">
                      Compliments des clients
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exp.compliments.map((c) => (
                        <span
                          key={c.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3 py-1.5 text-xs font-medium text-black/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/40 hover:bg-black/5"
                        >
                          {c.label}
                          <span className="rounded-full bg-ink-950 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {c.count}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
