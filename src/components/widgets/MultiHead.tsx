import { useLayoutEffect, useRef, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import WidgetCard from "@/components/WidgetCard"
import { MH_HEADS, MH_TOKENS } from "@/data"

export default function MultiHead() {
  const [headIdx, setHeadIdx] = useState(0)
  const [queryIdx, setQueryIdx] = useState(6)
  const flowRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const head = MH_HEADS[headIdx]
  const weights = head.weights

  useLayoutEffect(() => {
    const flow = flowRef.current
    const svg = svgRef.current
    if (!flow || !svg) return
    const qNodes = flow.querySelectorAll<HTMLElement>("[data-q]")
    const kNodes = flow.querySelectorAll<HTMLElement>("[data-k]")
    const flowRect = flow.getBoundingClientRect()
    const qNode = qNodes[queryIdx]
    if (!qNode) return
    const qRect = qNode.getBoundingClientRect()
    const x1 = qRect.left + qRect.width - flowRect.left
    const y1 = qRect.top + qRect.height / 2 - flowRect.top
    // Normalize widths relative to the max weight in this row so all arcs are visually distinct
    const rowWeights = weights[queryIdx]
    const maxW = Math.max(...rowWeights, 0.01)
    let paths = ""
    MH_TOKENS.forEach((_, j) => {
      const w = rowWeights[j]
      if (w < 0.02) return
      const kNode = kNodes[j]
      if (!kNode) return
      const kRect = kNode.getBoundingClientRect()
      const x2 = kRect.left - flowRect.left
      const y2 = kRect.top + kRect.height / 2 - flowRect.top
      const dx = (x2 - x1) * 0.5
      const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
      const normW = w / maxW
      paths += `<path d="${d}" fill="none" stroke="#6366f1" stroke-width="${Math.max(1, normW * 7)}" stroke-opacity="${Math.max(0.12, normW * 0.95)}" />`
    })
    svg.innerHTML = paths
  }, [headIdx, queryIdx, weights])

  return (
    <WidgetCard title="Multi-Head Attention" hint="Different heads watch for different things">
      <div className="rounded-xl border-2 border-indigo-200 bg-indigo-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-indigo-900 mb-1">How this works</div>
        <div className="text-indigo-800">
          Each head is a specialist. <span className="font-semibold">Head 1</span> watches for pronouns, <span className="font-semibold">Head 2</span> for grammar, and so on. Click a head, then click a word on the left to see where it looks.
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> Thicker line = stronger attention
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-slate-900" /> Dark = selected word
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {MH_HEADS.map((h, i) => (
          <button
            key={h.name}
            onClick={() => setHeadIdx(i)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
              i === headIdx
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-white text-slate-600 border-border hover:border-slate-300 hover:text-slate-900"
            }`}
          >
            {h.name}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border-2 border-slate-900 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">{headIdx + 1}</span>
          <div>
            <div className="font-extrabold text-slate-900">{head.name}</div>
            <div className="text-slate-600 text-sm">{head.desc}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Attention weights: darker means stronger
          </div>
          <ScrollArea className="h-[324px] rounded-xl border bg-white">
            <div className="overflow-x-auto">
              <table className="tbl min-w-max">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 bg-slate-50">Q \ K</th>
                    {MH_TOKENS.map((t) => (
                      <th key={t} className="text-[11px]">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MH_TOKENS.map((q, i) => (
                    <tr key={q} className={i === queryIdx ? "outline outline-1 outline-slate-900/10" : undefined}>
                      <th className={`sticky left-0 ${i === queryIdx ? "bg-slate-900 text-white" : "bg-slate-50"}`}>{q}</th>
                      {MH_TOKENS.map((_, j) => {
                        const val = weights[i][j]
                        const alpha = val
                        const isActiveRow = i === queryIdx
                        return (
                          <td
                            key={j}
                            onClick={() => setQueryIdx(i)}
                            title={`${q} → ${MH_TOKENS[j]}: ${val.toFixed(2)}`}
                            className="cursor-pointer font-medium transition-all hover:brightness-110"
                            style={{
                              backgroundColor: `rgba(14,165,233, ${isActiveRow ? alpha * 0.9 + 0.08 : alpha * 0.85})`,
                              color: alpha > 0.45 ? "#0f172a" : isActiveRow ? "#0f172a" : "#334155",
                              fontWeight: isActiveRow && alpha > 0.3 ? 750 : 500,
                            }}
                          >
                            {val.toFixed(2)}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollArea>
        </div>

        <div>
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Where each word looks
          </div>
          <div
            ref={flowRef}
            className="widget-visual relative flex h-[324px] items-center justify-between px-6"
          >
            <svg ref={svgRef} className="pointer-events-none absolute inset-0 h-full w-full" />
            <div className="relative z-10 flex flex-col gap-1.5">
              {MH_TOKENS.map((t, i) => (
                <button
                  key={t}
                  data-q={i}
                  onClick={() => setQueryIdx(i)}
                  className={`rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                    queryIdx === i
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-border bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="relative z-10 flex flex-col gap-1.5">
              {MH_TOKENS.map((t) => (
                <div
                  key={t}
                  data-k={t}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-center font-mono text-xs font-medium text-slate-600"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-2 rounded-lg border bg-slate-50 px-3 py-2 text-center text-xs leading-relaxed text-slate-600">
            Left = who is asking (Query). Right = who is answering (Key). Thicker lines mean stronger attention.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}
