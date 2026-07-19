import { skills } from "../data"

const items = [...skills.langages, ...skills.web, ...skills.bureautique]

function TickerRow({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-10 px-5" aria-hidden={ariaHidden}>
      {items.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-white/60"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          {item.label}
          <span className="text-white/20">•</span>
        </span>
      ))}
    </div>
  )
}

export default function SkillsTicker() {
  return (
    <div className="overflow-hidden border-b border-white/10 bg-ink-950 py-5">
      <div className="flex w-max animate-marquee">
        <TickerRow />
        <TickerRow ariaHidden />
      </div>
    </div>
  )
}
