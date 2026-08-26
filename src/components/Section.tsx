import type { ReactNode } from "react"
import Reveal from "./Reveal"

export default function Section({
  id,
  wide = false,
  step,
  kicker,
  title,
  children,
}: {
  id: string
  wide?: boolean
  step?: string
  kicker?: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className={wide ? "wide anchor" : "anchor"}>
      <div className="wrap">
        <Reveal>
          {(kicker || step) && (
            <div className="mb-2 flex items-center gap-2">
              {step && <span className="step-badge">{step}</span>}
              {kicker && <span className="kicker !mb-0">{kicker}</span>}
            </div>
          )}
          <h2>{title}</h2>
          <div className="mt-1">{children}</div>
        </Reveal>
      </div>
    </section>
  )
}