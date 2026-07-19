import { useState } from "react"
import {
  FaVideo,
  FaDumbbell,
  FaChartLine,
  FaBrain,
  FaMedal,
  FaMapMarkerAlt,
  FaCamera,
  FaSkiing,
  FaPlaneDeparture,
  FaFistRaised,
} from "react-icons/fa"
import { passions, highlights, travels } from "../data"
import Reveal from "./Reveal"

const ICONS = {
  video: FaVideo,
  dumbbell: FaDumbbell,
  chart: FaChartLine,
  brain: FaBrain,
  camera: FaCamera,
  ski: FaSkiing,
  travel: FaPlaneDeparture,
  martial: FaFistRaised,
}

function PassionBadge({ label, icon, hint }) {
  const Icon = ICONS[icon]
  return (
    <span
      title={hint}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white"
    >
      {Icon && <Icon className="text-white/50" />}
      {label}
    </span>
  )
}

function Photo({ image, alt, fallback, className = "" }) {
  const [broken, setBroken] = useState(false)
  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/5 ${className}`}>
      {!broken ? (
        <img
          src={image}
          alt={alt}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        fallback
      )}
    </div>
  )
}

function HighlightCard({ title, caption, image }) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
      <Photo
        image={image}
        alt={title}
        className="h-full w-full rounded-2xl"
        fallback={
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/25">
            <FaMedal className="text-4xl" />
            <span className="text-[10px] uppercase tracking-wider">Photo à ajouter</span>
          </div>
        }
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="font-serif text-xl italic text-white">{title}</h3>
        {caption && <p className="mt-1 text-sm text-white/70">{caption}</p>}
      </div>
    </div>
  )
}

function CountryCard({ country, image }) {
  return (
    <div className="group relative aspect-[3/4]">
      <Photo
        image={image}
        alt={country}
        className="h-full w-full"
        fallback={
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/25">
            <FaMapMarkerAlt className="text-3xl" />
            <span className="text-[10px] uppercase tracking-wider">Photo à ajouter</span>
          </div>
        }
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent" />
      <p className="absolute bottom-2 left-3 text-sm font-medium text-white">{country}</p>
    </div>
  )
}

export default function Interests() {
  return (
    <section id="interets" className="border-b border-white/10 bg-ink-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
            06 — Centres d'intérêt
          </p>
          <h2 className="mt-3 font-script text-4xl text-white sm:text-5xl">
            Ce qui m'anime
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-3">
            {passions.map((p) => (
              <PassionBadge key={p.label} {...p} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-16 text-xs font-semibold uppercase tracking-wider text-white/40">
            Temps forts
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {highlights.map((h) => (
              <HighlightCard key={h.title} {...h} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-16 text-xs font-semibold uppercase tracking-wider text-white/40">
            Voyages
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {travels.map((t) => (
              <CountryCard key={t.country} {...t} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
