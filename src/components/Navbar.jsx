const LINKS = [
  { id: "a-propos", label: "01 À propos" },
  { id: "parcours", label: "02 Parcours" },
  { id: "experience", label: "03 Expériences" },
  { id: "projets", label: "04 Projets" },
  { id: "competences", label: "05 Compétences" },
  { id: "interets", label: "06 Intérêts" },
  { id: "contact", label: "07 Contact" },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-ink-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#accueil" className="font-serif italic text-lg text-white">
          T.T
        </a>
        <ul className="flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-white/60">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="relative py-1 transition-colors duration-200 hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
