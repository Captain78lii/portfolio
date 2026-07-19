import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SkillsTicker from "./components/SkillsTicker"
import Parcours from "./components/Parcours"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Interests from "./components/Interests"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Splash from "./components/Splash"

export default function App() {
  return (
    <div id="accueil" className="min-h-screen">
      <Splash />
      <Navbar />
      <Hero />
      <SkillsTicker />
      <Parcours />
      <Experience />
      <Projects />
      <Skills />
      <Interests />
      <Contact />
      <Footer />
    </div>
  )
}
