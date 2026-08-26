import { Link, NavLink } from "react-router-dom"

export default function Header() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-brand">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-[11px] font-extrabold tracking-tight text-white">
            S
          </span>
          swimp<span style={{ opacity: 0.45, fontWeight: 600 }}>.com</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Blog
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            About
          </NavLink>
        </nav>
        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <span className="rounded-full border bg-slate-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
            Interactive ML blog
          </span>
        </div>
      </div>
    </header>
  )
}