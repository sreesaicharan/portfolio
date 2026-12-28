import { useEffect, useRef, useState } from "react"
import { Dithering } from "@paper-design/shaders-react"
import { ChessCard, LeetCodeCard } from "../components/StatsGrid"
import { Cursor } from "../components/Cursor"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { useNavigate } from "react-router-dom"
import "./Me.css"

function ScrollRevealText({ text, className }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0
  )
  const words = text.split(" ")

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight
        const p = (vh * 0.85 - rect.top) / (vh * 0.6)
        setProgress(Math.min(1, Math.max(0, p)))
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        const local = Math.min(1, Math.max(0, (progress - start) / (end - start)))
        return (
          <span key={i} style={{ opacity: 0.16 + local * 0.84 }}>{word} </span>
        )
      })}
    </p>
  )
}

export default function Me() {
  const navigate = useNavigate()

  return (
    <div className="me-wrapper">
      <Cursor />
      <Dithering
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%" }}
        colorBack="#000000"
        colorFront="#3f3f3f"
        shape="sphere"
        type="4x4"
        size={2}
        speed={1}
        scale={0.6}
      />

      <button className="me-back" onClick={() => navigate("/")}>
        <ArrowLeft size={15} /> back
      </button>

      <div className="me-content">
        <p className="me-eyebrow">the long version</p>
        <h1 className="me-heading">About me</h1>

        <ScrollRevealText
          className="me-para me-reveal"
          text="I'm an 18-year-old CS student at Amrita Vishwa Vidyapeetham, doing my undergrad and recently getting interested in web development."
        />

        <p className="me-para">
          Haven&rsquo;t done many projects yet — but I&rsquo;ll keep updating the project
          section after building cool stuff. This site itself is one of them.
        </p>

        <p className="me-para">
          My hobbies are cricket, badminton, and a lot of chess in my free time.
          I also genuinely enjoy DSA — some proof-of-work below.
        </p>

        <div className="me-section">
          <span className="me-label chess-label">chess</span>
          <p className="me-para">
            Started playing chess in 2017, online for about 5 years. I don&rsquo;t play
            much blitz or bullet — trying to reach 1k rapid. Come back, you might see it.
            Want a game?{" "}
            <a href="https://www.chess.com/member/saicharan2723" target="_blank" rel="noreferrer">
              my chess.com <ArrowUpRight size={13} />
            </a>
          </p>
          <ChessCard />
        </div>

        <div className="me-section">
          <span className="me-label leetcode-label">leetcode</span>
          <p className="me-para">
            Started LeetCode recently. I genuinely don&rsquo;t do it for jobs — just solve
            some problems daily when I can, mostly to get better at thinking.
          </p>
          <LeetCodeCard />
        </div>

        <button className="me-back-bottom" onClick={() => navigate("/")}>
          <ArrowLeft size={14} /> back to the portfolio
        </button>
      </div>
    </div>
  )
}
