import "./Skills.css"
import {
  SiReact, SiNodedotjs, SiMysql, SiPython, SiJavascript, SiHtml5,
  SiCss, SiExpress, SiC, SiGit, SiGithub, SiEclipseide, SiSupabase,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"
import { FaJava } from "react-icons/fa"

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss /> },
    ],
  },
  {
    title: "Backend & DB",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Supabase", icon: <SiSupabase /> },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", icon: <SiC /> },
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <SiPython /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Eclipse", icon: <SiEclipseide /> },
    ],
  },
]

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-head" data-reveal>
        <span className="label">Skills</span>
        <span className="rule" />
      </div>

      <div className="skill-rows" data-reveal>
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-row">
            <div className="skill-row-head">
              <h3 className="skill-group">{group.title}</h3>
            </div>
            <ul className="skill-chips">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-chip">
                  <span className="skill-icon">{skill.icon}</span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
