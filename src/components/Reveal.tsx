import { useEffect, useRef, type ReactNode } from "react"

export default function Reveal({
  children,
  delay = false,
  className = "",
}: {
  children: ReactNode
  delay?: boolean
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in")
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.08 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal${delay ? " reveal-d" : ""}${className ? " " + className : ""}`}>
      {children}
    </div>
  )
}