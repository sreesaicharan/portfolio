import { useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ScrollProgress } from "./components/ScrollProgress"
import { Cursor } from "./components/Cursor"
import { NavBar } from "./components/NavBar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { Guestbook } from "./components/Guestbook"
import { MeshGradient } from "@paper-design/shaders-react"
import { Ticker } from "./components/Ticker"
import { Footer } from "./components/Footer"
import Me from "./pages/Me"

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.revealed)")
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target) }
      }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function Portfolio() {
  useReveal()
  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#000", position: "relative" }}>
      <MeshGradient
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%" }}
        colors={["#000000", "#141414", "#262626", "#ffffff54"]}
        speed={0.7}
        backgroundColor="#000000"
      />
      <ScrollProgress />
      <Cursor />
      <NavBar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Projects />
        <Skills />
        <Guestbook />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/me" element={<Me />} />
        <Route path="/blogs" element={<Portfolio />} />
        <Route path="*" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  )
}
