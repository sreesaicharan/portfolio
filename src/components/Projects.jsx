import "./Projects.css"
import { ArrowUpRight } from "lucide-react"
import { SiGithub } from "react-icons/si"

const projects = [
  {
    name: "Portfolio",
    year: "2026",
    description:
      "Personal portfolio in React and vanilla CSS — live shader background, Chess.com & LeetCode stats from public APIs, and a Supabase-powered guestbook people can actually sign.",
    stack: ["React", "CSS", "GraphQL", "Supabase"],
    repo: "https://github.com/sreesaicharan/portfolio",
    livedemo: "https://saicharan-40t.pages.dev",
  },
  {
    name: "dsa-trace",
    year: "2026",
    description:
      "Full-stack AI DSA learning platform: paste any problem and watch an AI-generated, step-by-step animated dry-run synced with Python/Java/C++ code, live variable state and call stacks — or trace your own code for real (Pyodide `sys.settrace` for Python, a custom-built Java interpreter, zero AI). Around that core: a Complexity Lab measuring empirical growth vs Big-O, an in-browser compiler, and a tracker for Striver's 402-question A2Z sheet with Java solutions, spaced-repetition revision, hints and cloud sync.",
    stack: ["React 19", "TypeScript", "Express 5", "PostgreSQL", "Groq LLM", "Pyodide"],
    repo: "https://github.com/sreesaicharan/ds-visual",
    livedemo: "https://ds-visual.pages.dev",
  },
]

export function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-head" data-reveal>
        <span className="label">Projects</span>
        <span className="rule" />
      </div>

      <div className="project-list">
        {projects.map((project, i) => (
          <article key={project.name} className="project-row" data-reveal>
            <span className="project-idx">0{i + 1}</span>

            <div className="project-main">
              <div className="project-title-row">
                <h3 className="project-name">{project.name}</h3>
              </div>
              <p className="project-desc">{project.description}</p>
              <p className="project-stack">{project.stack.join("  ·  ")}</p>
            </div>

            <div className="project-side">
              <span className="project-year">{project.year}</span>
              <div className="project-links">
                <a href={project.livedemo} target="_blank" rel="noreferrer" className="project-live">
                  live demo <ArrowUpRight size={14} />
                </a>
                <a href={project.repo} target="_blank" rel="noreferrer" className="project-github" aria-label={`${project.name} on GitHub`}>
                  <SiGithub size={18} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="projects-more" data-reveal>
        more experiments on{" "}
        <a href="https://github.com/sreesaicharan" target="_blank" rel="noreferrer">
          github <ArrowUpRight size={13} />
        </a>
      </p>
    </section>
  )
}
