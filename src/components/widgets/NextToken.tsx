import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import WidgetCard, { ControlField, WidgetControls } from "@/components/WidgetCard"
import { NEXT_CONTEXTS } from "@/data"

export default function NextToken() {
  const [ctxIdx, setCtxIdx] = useState(0)
  const ctx = NEXT_CONTEXTS[ctxIdx]
  const sorted = [...ctx.options].sort((a, b) => b.p - a.p)
  const maxP = sorted[0].p

  return (
    <WidgetCard title="Next-Token Prediction" hint="Autoregressive sampling from the vocabulary">
      <WidgetControls>
        <ControlField label="Prompt context" grow>
          <Select value={ctx.id} onValueChange={(v) => setCtxIdx(NEXT_CONTEXTS.findIndex((c) => c.id === v))}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {NEXT_CONTEXTS.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.prompt}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ControlField>
      </WidgetControls>

      <div className="widget-visual mb-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap py-1">
        {ctx.prefix.map((t, i) => (
          <span key={i} className="tok-chip tok-0 text-sm shrink-0">{t}</span>
        ))}
        <span className="tok-chip tok-2 border-dashed text-sm shrink-0">⤷ next</span>
      </div>

      <div className="nt-vis rounded-xl border bg-white p-4">
        {sorted.map((opt, i) => {
          const win = i === 0
          const pct = Math.round(opt.p * 100)
          return (
            <div key={opt.w} className={`nt-row${win ? " win" : ""}`}>
              <div className="w">{opt.w}</div>
              <div className="nt-bar-bg">
                <div
                  className="nt-bar"
                  style={{
                    width: `${(opt.p / maxP) * 100}%`,
                    background: win ? "#10b981" : "#0ea5e9",
                  }}
                />
              </div>
              <div className="pv">{pct}%</div>
            </div>
          )
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Only the top tokens are shown. The full vocabulary has 50,000+ entries. Temperature and top-p sampling shape which token is actually drawn.
      </p>
    </WidgetCard>
  )
}