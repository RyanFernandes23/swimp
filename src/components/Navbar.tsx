import { useEffect, useState } from "react"
import { NAV } from "@/data"

export default function Navbar() {
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="nav-brand">
          Transformer <span style={{ opacity: 0.6 }}>Decoded</span>
        </a>
        <div className="nav-links">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? "active" : ""}
            >
              {n.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}