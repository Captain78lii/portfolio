import { useEffect, useState } from "react"

export default function Splash() {
  const [phase, setPhase] = useState("visible") // visible -> exit -> done

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const t1 = setTimeout(() => setPhase("exit"), 900)
    const t2 = setTimeout(() => {
      setPhase("done")
      document.body.style.overflow = ""
    }, 900 + 700)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      document.body.style.overflow = ""
    }
  }, [])

  if (phase === "done") return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink-950 transition-transform duration-700 ease-in-out ${
        phase === "exit" ? "translate-x-full" : "translate-x-0"
      }`}
    >
      <span
        className={`font-script text-6xl text-white transition-all duration-700 ease-in-out sm:text-8xl ${
          phase === "exit" ? "translate-x-24 opacity-0" : "translate-x-0 opacity-100"
        }`}
      >
        Bienvenue
      </span>
    </div>
  )
}
