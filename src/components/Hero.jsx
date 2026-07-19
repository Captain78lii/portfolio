import { useState } from "react"
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"
import { profile } from "../data"

function Avatar() {
  const [broken, setBroken] = useState(false)
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`
  return (
    <div className="h-44 w-44 overflow-hidden rounded-full border border-black/15 bg-white">
      {!broken ? (
        <img
          src={profile.photo}
          alt={`${profile.firstName} ${profile.lastName}`}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-serif text-2xl text-black/30">
          {initials}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="a-propos" className="grid min-h-screen border-b border-white/10 pt-16 md:grid-cols-2">
      {/* Gauche — claire */}
      <div className="flex flex-col items-center justify-center bg-neutral-50 px-8 py-20 text-center text-ink-950 sm:px-14">
        <Avatar />
        <h1 className="mt-10 font-script leading-tight text-[clamp(3rem,8vw,6rem)]">
          {profile.firstName} {profile.lastName}
        </h1>
        <span className="mt-5 h-px w-16 bg-black/30" />

        <div className="mt-10 flex flex-col items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-black/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-black/70">
            {profile.formationShort}
          </span>
          <p className="font-medium text-black/70">{profile.searchShort}</p>
        </div>

        <div className="mt-8 flex items-center gap-3 text-black/25">
          <span className="h-px w-8 bg-black/20" />
          <span className="h-1 w-1 rounded-full bg-black/30" />
          <span className="h-px w-8 bg-black/20" />
        </div>

        <p className="mt-8 text-sm text-black/40">{profile.permis}</p>
      </div>

      {/* Droite — sombre */}
      <div className="flex flex-col items-center justify-center bg-ink-950 px-8 py-20 text-center text-white sm:px-14">
        <div className="w-full self-start text-left">
          <div className="flex items-end gap-2">
            <span className="font-serif font-semibold uppercase leading-none text-white text-[clamp(2.25rem,7vw,4.5rem)]">
              {profile.title}
            </span>
            <span className="mb-1 h-2.5 w-2.5 shrink-0 rounded-full bg-white sm:mb-2" />
          </div>
          <div className="relative mt-6 h-px w-full overflow-hidden bg-white/15">
            <span className="absolute inset-y-0 w-16 bg-white animate-line-sweep" />
          </div>
        </div>

        <div className="mt-8 max-w-md self-start space-y-7 text-left text-white/70">
          {profile.bioLines.map((line) => (
            <p key={line} className="leading-relaxed">
              {line}
            </p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85"
          >
            Me contacter <FaEnvelope />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
          >
            LinkedIn <FaLinkedin />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
          >
            GitHub <FaGithub />
          </a>
        </div>
      </div>
    </section>
  )
}
