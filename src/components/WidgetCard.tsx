import type { ReactNode } from "react"

export default function WidgetCard({
  title,
  hint,
  children,
}: {
  title: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="widget">
      <div className="widget-head">
        <div className="widget-title">
          <span className="dot" aria-hidden />
          {title}
        </div>
        {hint && <div className="widget-hint">{hint}</div>}
      </div>
      <div className="widget-body">{children}</div>
    </div>
  )
}

export function WidgetVisual({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={["widget-visual", className].filter(Boolean).join(" ")}>{children}</div>
}

export function WidgetControls({ children }: { children: ReactNode }) {
  return <div className="widget-controls">{children}</div>
}

export function ControlField({
  label,
  children,
  grow,
}: {
  label: string
  children: ReactNode
  grow?: boolean
}) {
  return (
    <div className="wc-field" style={grow ? { flex: 2, minWidth: 260 } : undefined}>
      <span className="wc-label">{label}</span>
      {children}
    </div>
  )
}