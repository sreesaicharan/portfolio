import {
  SiReact, SiJavascript, SiCss, SiPython, SiGit, SiGithub,
  SiExpress, SiEclipseide, SiVscodium, SiLeetcode, SiMysql, SiSupabase, SiNodedotjs,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"
import "./Ticker.css"

const icons = [
  { name: "React", icon: <SiReact /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "CSS", icon: <SiCss /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Supabase", icon: <SiSupabase /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "VS Code", icon: <SiVscodium /> },
  { name: "Eclipse", icon: <SiEclipseide /> },
  { name: "LeetCode", icon: <SiLeetcode /> },
]

const doubled = [...icons, ...icons]

export function Ticker() {
  return (
    <div className="ticker-outer" aria-label="Toolbox">
      <div className="ticker-wrap">
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <span className="ticker-item" key={i} aria-hidden={i >= icons.length}>
              <span className="ticker-icon">{item.icon}</span>
              <span className="ticker-name">{item.name}</span>
              <span className="ticker-sep" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
