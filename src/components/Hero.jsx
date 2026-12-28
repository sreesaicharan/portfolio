import "./Hero.css"
import { ArrowDown } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"

const facts = [
  ["based in", "Amrita Vishwa Vidyapeetham, India"],
  ["studying", "B.Tech Computer Science"],
  ["currently", "building web projects & learning DSA"],
]

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-main">
        <p className="hero-greeting">Hi, I&rsquo;m</p>
        <h1 className="hero-name">Sai<br />Charan</h1>
        <p className="hero-tagline">
          I build cool &amp; helpful websites —<br />
          mostly with React, and a lot of curiosity.
        </p>
        <div className="hero-ctas">
          <a className="hero-cta primary" href="#projects">see my work <ArrowDown size={15} /></a>
        </div>
      </div>

      <aside className="hero-side" aria-label="Quick facts">
        {facts.map(([k, v]) => (
          <div className="hero-fact" key={k}>
            <span className="hero-fact-key">{k}</span>
            <span className="hero-fact-val">{v}</span>
          </div>
        ))}
        <div className="hero-socials">
          <a href="https://github.com/sreesaicharan" target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub /></a>
          <a href="https://www.linkedin.com/in/sree-sai-charan-e-26aa3a30b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a className="hero-mail" href="mailto:saicharanlogi@gmail.com">saicharanlogi@gmail.com</a>
        </div>
      </aside>
    </section>
  )
}
