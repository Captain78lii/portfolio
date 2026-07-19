import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa"
import { profile } from "../data"
import Reveal from "./Reveal"

const LINES = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FaEnvelope },
  { label: "LinkedIn", value: profile.linkedin.replace("https://", ""), href: profile.linkedin, icon: FaLinkedin },
  { label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, icon: FaGithub },
  {
    label: "Téléphone",
    value: profile.phone || "Ajoutez votre numéro dans src/data.js",
    href: profile.phone ? `tel:${profile.phone.replace(/\s/g, "")}` : undefined,
    icon: FaPhone,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-ink-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
            07 — Contact
          </p>
          <h2 className="mt-3 font-script text-5xl text-white sm:text-6xl">
            Travaillons ensemble !
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <div>
            <p className="max-w-md leading-relaxed text-white/70">
              Une question, un projet, une opportunité d'alternance ?
              <br />
              N'hésitez pas à me contacter — un mail, un appel ...
              <br />
              Je réponds toujours <strong className="text-white">sous 24h</strong>.
            </p>
            <p className="mt-8 font-script text-3xl text-white">
              {profile.firstName} {profile.lastName}
            </p>
          </div>

          <div className="divide-y divide-white/10">
            {LINES.map((line) => {
              const Icon = line.icon
              const content = (
                <div className="flex items-center gap-4 rounded-xl px-3 py-5 transition-colors duration-200 group-hover:bg-white/[0.04]">
                  <Icon className="text-white/40 transition-colors duration-200 group-hover:text-white" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                      {line.label}
                    </p>
                    <p className="text-white/85">{line.value}</p>
                  </div>
                </div>
              )
              return line.href ? (
                <a
                  key={line.label}
                  href={line.href}
                  target={line.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group block transition-transform duration-200 hover:translate-x-1"
                >
                  {content}
                </a>
              ) : (
                <div key={line.label}>{content}</div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
