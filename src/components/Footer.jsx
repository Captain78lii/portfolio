import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"
import { profile } from "../data"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 px-6 py-6 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 text-center">
        <p className="text-xs text-white/40">
          {profile.firstName} — {profile.lastName} · Tous droits réservés
        </p>
        <div className="flex items-center gap-4 text-white/40">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
          >
            <FaLinkedin size={14} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
          >
            <FaEnvelope size={14} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
          >
            <FaGithub size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
