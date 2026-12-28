import { useEffect, useRef, useState } from "react"
import "./StatsGrid.css"

function CountUp({ value }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(() =>
    typeof value === "number" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? value : 0
  )
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof value !== "number") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf
    const stopObserving = () => { io.disconnect(); window.removeEventListener("scroll", check) }
    const start = () => {
      if (started.current) return
      started.current = true
      stopObserving()
      const duration = 1100
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min((t - t0) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(Math.round(value * eased))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) start()
    }
    const io = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) start() },
      { threshold: 0.2 }
    )
    io.observe(el)
    window.addEventListener("scroll", check, { passive: true })
    check()
    return () => {
      stopObserving()
      cancelAnimationFrame(raf)
      // StrictMode remounts effects in dev: allow the animation to restart
      started.current = false
    }
  }, [value])

  return <span ref={ref}>{display.toLocaleString()}</span>
}

export function LeetCodeCard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("https://alfa-leetcode-api.onrender.com/userProfile/7KXBCAHrAX")
      .then(res => res.json())
      .then(data => setData(data))
      .catch(() => setError(true))
  }, [])

  return (
    <div className="stat-card">
      <span className="stat-card-label leetcode-label">leetcode</span>
      {error && <p className="stat-error">unavailable</p>}
      {!data && !error && <p className="stat-loading">loading...</p>}
      {data && (
        <div className="stat-card-content">
          <div className="stat-main">
            <span className="stat-big"><CountUp value={data.totalSolved} /></span>
            <span className="stat-sub">/ {data.totalQuestions} solved</span>
          </div>
          <div className="stat-row">
            <span className="stat-tag easy">easy {data.easySolved}</span>
            <span className="stat-tag medium">med {data.mediumSolved}</span>
            <span className="stat-tag hard">hard {data.hardSolved}</span>
          </div>
          <div className="stat-detail">
            <span className="detail-label">ranking</span>
            <span className="detail-value">#{data.ranking?.toLocaleString()}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export function ChessCard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("https://api.chess.com/pub/player/saicharan2723/stats")
      .then(res => res.json())
      .then(setData)
      .catch(() => setError(true))
  }, [])

  const rapid = data?.chess_rapid?.last
  const rapidRecord = data?.chess_rapid?.record
  const blitz = data?.chess_blitz?.last
  const bullet = data?.chess_bullet?.last

  return (
    <div className="stat-card">
      <span className="stat-card-label chess-label">chess.com</span>
      {error && <p className="stat-error">unavailable</p>}
      {!data && !error && <p className="stat-loading">loading...</p>}
      {data && (
        <div className="stat-card-content">
          {rapid && (
            <div className="stat-main">
              <span className="stat-big"><CountUp value={rapid.rating} /></span>
              <span className="stat-sub">rapid rating</span>
            </div>
          )}
          <div className="stat-row">
            {blitz && <span className="stat-tag">blitz {blitz.rating}</span>}
            {bullet && <span className="stat-tag">bullet {bullet.rating}</span>}
          </div>
          {rapidRecord && (
            <div className="stat-detail">
              <span className="detail-label">rapid record</span>
              <span className="detail-value">
                {rapidRecord.win}W {rapidRecord.loss}L {rapidRecord.draw}D
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function StatsGrid() {
  return (
    <div className="stats-grid">
      <LeetCodeCard />
      <ChessCard />
    </div>
  )
}