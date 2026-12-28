import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { Mail, ArrowUp } from "lucide-react"
import { useNavigate } from "react-router-dom"
import "./Footer.css"

export function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="footer">
      <div className="footer-left">
        <p className="footer-brand">Sai Charan</p>
        <p className="footer-note">made with react ;)</p>
      </div>

      <nav className="footer-pages" aria-label="Footer">
        <p className="pages-tag">Pages</p>
        <a className="footer-page" href="#about">About</a>
        <span className="footer-page" onClick={() => navigate("/me")} role="link" tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && navigate("/me")}>More about me</span>
        <a className="footer-page" href="#projects">Projects</a>
        <a className="footer-page" href="#contact">Guestbook</a>
      </nav>

      <div className="footer-right">
        <div className="footer-links">
          <a href="https://github.com/sreesaicharan" target="_blank" rel="noreferrer" className="footer-link" aria-label="GitHub"><SiGithub /></a>
          <a href="https://www.linkedin.com/in/sree-sai-charan-e-26aa3a30b/" target="_blank" rel="noreferrer" className="footer-link" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="mailto:saicharanlogi@gmail.com" className="footer-link" aria-label="Email"><Mail size={21} strokeWidth={1.5} /></a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Sai Charan</p>
        <a className="back-top" href="#home">back to top <ArrowUp size={13} /></a>
      </div>
    </footer>
  )
}
