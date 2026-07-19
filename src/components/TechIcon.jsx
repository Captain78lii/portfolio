import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPhp,
  SiMysql,
  SiReact,
  SiPython,
  SiDjango,
  SiTailwindcss,
  SiVite,
  SiMariadb,
  SiSqlite,
  SiSupabase,
  SiC,
  SiGit,
  SiGithub,
  SiGnubash,
  SiLatex,
  SiShopify,
  SiOverleaf,
  SiSpyderide,
} from "react-icons/si"
import {
  FaJava,
  FaDatabase,
  FaFileExcel,
  FaFileWord,
  FaFilePowerpoint,
  FaFileInvoiceDollar,
  FaFileVideo,
} from "react-icons/fa"
import { VscVscode } from "react-icons/vsc"

export const TECH = {
  html5: { icon: SiHtml5, label: "HTML5", color: "#E34F26" },
  css3: { icon: SiCss, label: "CSS3", color: "#1572B6" },
  javascript: { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  php: { icon: SiPhp, label: "PHP", color: "#777BB4" },
  mysql: { icon: SiMysql, label: "MySQL", color: "#4479A1" },
  react: { icon: SiReact, label: "React", color: "#61DAFB" },
  python: { icon: SiPython, label: "Python", color: "#3776AB" },
  django: { icon: SiDjango, label: "Django", color: "#092E20" },
  tailwind: { icon: SiTailwindcss, label: "Tailwind CSS", color: "#38BDF8" },
  vite: { icon: SiVite, label: "Vite", color: "#646CFF" },
  mariadb: { icon: SiMariadb, label: "MariaDB", color: "#003545" },
  sqlite: { icon: SiSqlite, label: "SQLite", color: "#003B57" },
  supabase: { icon: SiSupabase, label: "Supabase", color: "#3ECF8E" },
  c: { icon: SiC, label: "C", color: "#A8B9CC" },
  java: { icon: FaJava, label: "Java", color: "#E76F00" },
  git: { icon: SiGit, label: "Git", color: "#F05032" },
  github: { icon: SiGithub, label: "GitHub", color: "#FFFFFF" },
  vscode: { icon: VscVscode, label: "VS Code", color: "#007ACC" },
  bash: { icon: SiGnubash, label: "Bash", color: "#4EAA25" },
  latex: { icon: SiLatex, label: "LaTeX", color: "#008080" },
  shopify: { icon: SiShopify, label: "Shopify", color: "#7AB55C" },
  overleaf: { icon: SiOverleaf, label: "Overleaf", color: "#47A141" },
  spyder: { icon: SiSpyderide, label: "Spyder", color: "#FF0000" },
  sql: { icon: FaDatabase, label: "SQL", color: "#4479A1" },
  excel: { icon: FaFileExcel, label: "Excel", color: "#217346" },
  word: { icon: FaFileWord, label: "Word", color: "#2B579A" },
  powerpoint: { icon: FaFilePowerpoint, label: "PowerPoint", color: "#D24726" },
  infast: { icon: FaFileInvoiceDollar, label: "InFast", color: "#2E8B57" },
  capcut: { icon: FaFileVideo, label: "CapCut Pro", color: "#00D8D8" },
}

const TONE = {
  dark: {
    base: "border-white/15 text-white/80",
    hover: "hover:border-white/40 hover:bg-white/10 hover:text-white",
  },
  light: {
    base: "border-black/15 text-black/75",
    hover: "hover:border-black/40 hover:bg-black/5 hover:text-black",
  },
}

// Icône seule (badges de technos sur les cartes projet)
export function TechIcon({ id, tone = "dark" }) {
  const entry = TECH[id]
  if (!entry) return null
  const { icon: Icon, color } = entry
  const t = TONE[tone]
  return (
    <span
      title={entry.label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-base transition-all duration-200 hover:-translate-y-0.5 ${t.base} ${t.hover}`}
      style={{ color }}
    >
      <Icon aria-hidden />
    </span>
  )
}

// Icône + libellé (badges de compétences)
export function SkillBadge({ label, icon, hint, tone = "dark", upcoming }) {
  const entry = icon && TECH[icon]
  const t = TONE[tone]
  return (
    <span
      title={hint}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${t.base} ${t.hover}`}
    >
      {entry && <entry.icon aria-hidden className="text-sm" style={{ color: entry.color }} />}
      {label}
      {upcoming && (
        <span className="text-[9px] font-semibold uppercase tracking-wider opacity-50">
          à venir
        </span>
      )}
    </span>
  )
}

export default TechIcon
