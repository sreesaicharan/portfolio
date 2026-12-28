import "./About.css"
import { ArrowUpRight } from "lucide-react"
import { useNavigate } from "react-router-dom"
export function About() {
  const navigate = useNavigate()
  return (
    <section className="about" id="about">
      <div className="section-head" data-reveal>
        <span className="label">About</span>
        <span className="rule" />
      </div>

      <div className="about-grid">
        <h2 className="about-heading" data-reveal>
          A CS student who likes building things for the web — and everything around it.
        </h2>
        <div data-reveal>
          <p className="about-body">
            I&rsquo;m 18, doing my undergrad at Amrita Vishwa Vidyapeetham, and recently
            fell into web development. This site is the place to know me — my hobbies,
            what I&rsquo;m learning, and the things I keep numbers on.
          </p>
          <p className="about-body">
            Hence: the longer version lives on its own page, chess and LeetCode stats included.
          </p>
          <button className="morebtn" onClick={() => navigate("/me")}>
            read the long version <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </section>
  )
}
