import { useState } from "react"
import { FaChevronDown, FaEye } from "react-icons/fa"
import { education, whoIAm } from "../data"
import { SkillBadge } from "./TechIcon"
import Reveal from "./Reveal"

function highlightText(text, keywords) {
  if (!keywords || keywords.length === 0) return text
  const sorted = [...keywords].sort((a, b) => b.length - a.length)
  const pattern = new RegExp(`(${sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g")
  return text.split(pattern).map((part, i) =>
    keywords.includes(part) ? (
      <strong key={i} className="font-semibold text-white">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

function Subject({ label, topics, note, upcoming }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/10 last:border-none">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 hover:text-white/60"
      >
        <span className="flex items-center gap-2 font-medium">
          {label}
          {upcoming && (
            <span className="rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
              À venir
            </span>
          )}
        </span>
        <FaChevronDown
          className={`shrink-0 text-xs text-white/40 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden pb-4">
          {note && <p className="mb-3 text-sm italic text-white/40">{note}</p>}
          <div className="flex flex-wrap gap-2">
            {topics.length > 0 ? (
              topics.map((t) => {
                const topic = typeof t === "string" ? { label: t } : t
                return (
                  <SkillBadge
                    key={topic.label}
                    label={topic.label}
                    tone="dark"
                    upcoming={topic.upcoming}
                  />
                )
              })
            ) : (
              <span className="text-sm text-white/30">Liste à venir</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Parcours() {
  const { licence, bac } = education

  return (
    <section id="parcours" className="border-b border-white/10 bg-ink-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-script text-4xl text-white sm:text-5xl">
            À propos de moi
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-[1fr_1.6fr] md:gap-14">
          {/* Gauche — qui suis-je + documents */}
          <Reveal>
            <div className="md:sticky md:top-28 md:border-r md:border-white/10 md:pr-10">
              {whoIAm.paragraphs.length > 0 ? (
                <div className="space-y-4 text-sm leading-relaxed text-white/60">
                  {whoIAm.paragraphs.map((p) => (
                    <p key={p}>{highlightText(p, whoIAm.highlights)}</p>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-white/30">Texte à venir.</p>
              )}

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={whoIAm.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85"
                >
                  Consulter mon CV <FaEye />
                </a>
                <a
                  href={whoIAm.coverLetter}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
                >
                  Consulter ma lettre de motivation <FaEye />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Droite — frise formation */}
          <div className="relative space-y-14 border-l border-white/10 pl-8 sm:pl-10">
            <Reveal>
              <div className="relative">
                <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-white sm:-left-[calc(2.5rem+5px)]" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-serif text-2xl">{licence.degree}</h3>
                  <span className="text-sm text-white/40">{licence.years}</span>
                </div>
                <p className="text-sm italic text-white/50">{licence.school}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/40">
                  {licence.status}
                </p>

                <div className="mt-6 border-y border-white/10">
                  {licence.subjects.map((s) => (
                    <Subject key={s.label} label={s.label} topics={s.topics} note={s.note} upcoming={s.upcoming} />
                  ))}
                </div>

                <p className="mt-4 max-w-2xl text-xs text-white/35">
                  + Notions d'économie-gestion : {licence.economyNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="relative">
                <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-white sm:-left-[calc(2.5rem+5px)]" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-serif text-2xl">{bac.degree}</h3>
                  <span className="text-sm text-white/40">{bac.years}</span>
                </div>
                <p className="text-sm italic text-white/50">{bac.school}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/40">
                  {bac.status}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
