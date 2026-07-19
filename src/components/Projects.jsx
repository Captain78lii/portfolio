import { FaUtensils, FaTheaterMasks, FaChessBoard } from "react-icons/fa"
import { projects } from "../data"
import { TechIcon } from "./TechIcon"
import Reveal from "./Reveal"

const PROJECT_ICONS = {
  utensils: FaUtensils,
  masks: FaTheaterMasks,
  chessboard: FaChessBoard,
}

export default function Projects() {
  return (
    <section id="projets" className="border-b border-white/10 bg-ink-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
            04 — Projets
          </p>
          <h2 className="mt-3 font-serif text-3xl italic sm:text-4xl">
            Ce que j'ai construit
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-white/10">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 100}>
            <article
              className="grid gap-6 rounded-2xl px-4 py-10 transition-colors duration-200 hover:bg-white/[0.03] md:grid-cols-[1fr_auto] md:items-center md:px-6"
            >
              <div>
                <h3 className="font-script text-3xl text-white">
                  {project.name}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechIcon key={t} id={t} />
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
                  >
                    Code source
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-white px-5 py-2 text-sm font-medium text-ink-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85"
                    >
                      Essayer
                    </a>
                  )}
                </div>
              </div>

              {PROJECT_ICONS[project.icon] && (
                <div className="hidden justify-self-center text-white/15 md:block md:pr-4">
                  {(() => {
                    const Icon = PROJECT_ICONS[project.icon]
                    return <Icon className="animate-float-icon text-7xl" aria-hidden />
                  })()}
                </div>
              )}
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
