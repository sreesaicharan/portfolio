import { useState, useEffect, useRef } from "react"
import confetti from "canvas-confetti"
import "./Guestbook.css"

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

const headers = {
  "Content-Type": "application/json",
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?"
}

function formatDate(iso) {
  if (!iso) return ""
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
}

export function Guestbook() {
  const [entries, setEntries] = useState([])
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)
  const btnRef = useRef(null)

  useEffect(() => { fetchEntries() }, [])

  function fetchEntries() {
    if (!SUPABASE_URL) return
    fetch(`${SUPABASE_URL}/rest/v1/guestbook?order=created_at.desc`, { headers })
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setEntries(data) })
      .catch(() => {})
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !message.trim() || loading) return
    setLoading(true)
    setFailed(false)
    fetch(`${SUPABASE_URL}/rest/v1/guestbook`, {
      method: "POST",
      headers,
      body: JSON.stringify({ name: name.trim(), message: message.trim() })
    })
      .then(res => { if (!res.ok) throw new Error("failed") })
      .then(() => {
        setName("")
        setMessage("")
        setSubmitted(true)
        fetchEntries()
        setTimeout(() => setSubmitted(false), 3000)
        const rect = btnRef.current?.getBoundingClientRect()
        confetti({
          particleCount: 90,
          spread: 75,
          startVelocity: 32,
          scalar: 0.9,
          ticks: 180,
          colors: ["#ffffff", "#a3a3a3", "#8fe3a8"],
          disableForReducedMotion: true,
          zIndex: 9999,
          origin: rect
            ? { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight }
            : { y: 0.85 },
        })
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false))
  }

  return (
    <section className="guestbook" id="contact">
      <div className="section-head" data-reveal>
        <span className="label">Guestbook</span>
        <span className="rule" />
      </div>

      <div className="guestbook-inner">
        <form className="guestbook-form" onSubmit={handleSubmit} data-reveal>
          <p className="guestbook-text">
            Write your feedback, or just tell me something. It lands below, live.
          </p>
          <label className="gb-field">
            <span>your name</span>
            <input
              className="gb-input"
              placeholder="e.g. Alex"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={60}
              autoComplete="name"
            />
          </label>
          <label className="gb-field">
            <span>message</span>
            <textarea
              className="gb-input gb-textarea"
              placeholder="leave a message…"
              value={message}
              onChange={e => setMessage(e.target.value)}
              maxLength={500}
              rows={3}
            />
          </label>
          <div className="gb-row">
            <button ref={btnRef} className="gb-btn" type="submit" disabled={loading || !name.trim() || !message.trim()}>
              {loading ? "signing…" : submitted ? "signed ✓" : "sign the book →"}
            </button>
            {failed && <span className="gb-failed">couldn&rsquo;t sign — try again in a bit</span>}
          </div>
        </form>

        <div className="guestbook-entries" data-reveal>
          {entries.length === 0 && (
            <p className="gb-empty">No entries yet — be the first :)</p>
          )}
          {entries.map(entry => (
            <div key={entry.id} className="gb-entry">
              <span className="gb-avatar" aria-hidden="true">{initials(entry.name)}</span>
              <div className="gb-entry-body">
                <div className="gb-entry-head">
                  <span className="gb-name">{entry.name}</span>
                  <span className="gb-date">{formatDate(entry.created_at)}</span>
                </div>
                <p className="gb-message">{entry.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
