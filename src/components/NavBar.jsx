import { useEffect, useState } from "react"
import { Home, User, FolderOpen, Code2, Mail } from "lucide-react"
import "./NavBar.css"

const items = [
  { name: "Home", url: "#home", icon: Home, id: "home" },
  { name: "About", url: "#about", icon: User, id: "about" },
  { name: "Projects", url: "#projects", icon: FolderOpen, id: "projects" },
  { name: "Skills", url: "#skills", icon: Code2, id: "skills" },
  { name: "Contact", url: "#contact", icon: Mail, id: "contact" },
]

export function NavBar() {
  const [activeTab, setActiveTab] = useState("Home")

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const item = items.find((i) => i.id === e.target.id)
            if (item) setActiveTab(item.name)
          }
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <nav className="navbar" aria-label="Sections">
        <div className="navbar-inner">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.name
            return (
              <a
                key={item.name}
                href={item.url}
                onClick={() => setActiveTab(item.name)}
                className={`nav-item ${isActive ? "active" : ""}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="nav-label">{item.name}</span>
                <span className="nav-icon"><Icon size={21} strokeWidth={1.8} /></span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
