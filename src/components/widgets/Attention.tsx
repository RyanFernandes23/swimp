import { useCallback, useLayoutEffect, useRef, useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import WidgetCard, { ControlField, WidgetControls } from "@/components/WidgetCard"
import { ATTENTION_PRESETS } from "@/data"

const ARC_COLOR = "#a855f7"
const ARC_COLOR_HOT = "#c084fc"

export default function Attention() {
  const [presetIdx, setPresetIdx] = useState(0)
  const [focus, setFocus] = useState(ATTENTION_PRESETS[0].focusIndex)
  const [hover, setHover] = useState<number | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const preset = ATTENTION_PRESETS[presetIdx]
  const activeIdx = hover ?? focus

  const getWeights = (index: number): number[] => {
    if (preset.weights[index]) return preset.weights[index]
    const count = preset.words.length
    const raw: number[] = []
    let sum = 0
    for (let i = 0; i < count; i++) {
      const score = i === index ? 0.1 : 1 / (Math.abs(i - index) + 0.5)
      raw.push(score)
      sum += score
    }
    return raw.map((v) => Number((v / sum).toFixed(2)))
  }

  const weights = getWeights(activeIdx)

  const drawArcs = useCallback(() => {
    const card = cardRef.current
    const svg = svgRef.current
    if (!card || !svg) return
    const tokens = card.querySelectorAll<HTMLElement>("[data-idx]")
    if (tokens.length === 0) return

    const cardRect = card.getBoundingClientRect()
    const focusEl = tokens[activeIdx]
    const fRect = focusEl.getBoundingClientRect()
    const ax = fRect.left + fRect.width / 2 - cardRect.left
    const ay = fRect.top - cardRect.top + fRect.height - 4

    const wArr = getWeights(activeIdx)
    const colorFor = (w: number) => (w >= 0.3 ? ARC_COLOR_HOT : ARC_COLOR)

    const arc = (d: string, w: number, color: string) =>
      `<path class="attn-arc" d="${d}" fill="none" stroke="${color}" stroke-width="${Math.max(w * 22, 5)}" stroke-opacity="${Math.min(w * 0.22, 0.14)}" stroke-linecap="round" />` +
      `<path class="attn-arc" d="${d}" fill="none" stroke="${color}" stroke-width="${Math.max(w * 9, 1.6)}" stroke-opacity="${Math.min(0.2 + w, 0.95)}" stroke-linecap="round" />`

    const dot = (x: number, y: number, r: number, color: string) =>
      `<circle class="attn-dot" cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="0.95" />`

    let out = ""

    tokens.forEach((token, idx) => {
      const tRect = token.getBoundingClientRect()
      const tx = tRect.left + tRect.width / 2 - cardRect.left
      const ty = tRect.top - cardRect.top + tRect.height - 4
      const w = wArr[idx] || 0

      if (idx === activeIdx) {
        if (w >= 0.03) {
          const loopW = Math.min(30, Math.max(ax - 10, 10), Math.max(cardRect.width - ax - 10, 10))
          const d = `M ${ax} ${ay} C ${ax - loopW} ${ay - 6}, ${ax - loopW} ${ay - 42}, ${ax} ${ay - 46} C ${ax + loopW} ${ay - 42}, ${ax + loopW} ${ay - 6}, ${ax} ${ay}`
          out += arc(d, w, colorFor(w))
          out += dot(ax, ay - 46, Math.max(w * 5, 2), colorFor(w))
        }
        return
      }

      if (w < 0.03) return

      const dist = Math.abs(tx - ax)
      const arcH = Math.min(Math.max(dist * 0.35, 26), 118)
      const ctrlY = Math.min(ay, ty) - arcH
      const d = `M ${ax} ${ay} Q ${(ax + tx) / 2} ${ctrlY} ${tx} ${ty}`

      out += arc(d, w, colorFor(w))
      out += dot(tx, ty, Math.max(w * 5, 1.8), colorFor(w))
    })

    svg.innerHTML = out
  }, [activeIdx, preset])

  useLayoutEffect(() => {
    drawArcs()
    if (typeof ResizeObserver !== "undefined" && cardRef.current) {
      const ro = new ResizeObserver(drawArcs)
      ro.observe(cardRef.current)
      return () => ro.disconnect()
    }
    window.addEventListener("resize", drawArcs)
    return () => window.removeEventListener("resize", drawArcs)
  }, [drawArcs])

  const sorted = preset.words
    .map((word, idx) => ({ word, weight: weights[idx] || 0, idx }))
    .sort((a, b) => b.weight - a.weight)

  return (
    <WidgetCard title="Self-Attention" hint="Hover or click a word to see where it looks">
      <WidgetControls>
        <ControlField label="Example sentence" grow>
          <Select
            value={String(presetIdx)}
            onValueChange={(v) => {
              const i = Number(v)
              setPresetIdx(i)
              setFocus(ATTENTION_PRESETS[i].focusIndex)
              setHover(null)
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ATTENTION_PRESETS.map((p, i) => (
                <SelectItem key={p.id} value={String(i)}>{p.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ControlField>
      </WidgetControls>

      <div className="rounded-xl border-2 border-purple-200 bg-purple-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-purple-900 mb-1">How it works</div>
        <div className="text-purple-800">
          Self-attention transforms static token embeddings into dynamic, context-aware representations by letting each token gather information from every other token in the sequence.
        </div>
      </div>

      <div
        ref={cardRef}
        className="widget-visual relative overflow-hidden"
        style={{ minHeight: 360, padding: "1.35rem 1.2rem 1rem" }}
      >
        <svg
          ref={svgRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ zIndex: 0 }}
        />

        <div className="relative z-10 flex flex-wrap gap-2.5 pt-[5.8rem]">
          {preset.words.map((word, idx) => {
            const w = weights[idx] || 0
            const active = idx === activeIdx
            const tint = Math.min(0.18 + w * 0.75, 0.42)
            return (
              <button
                key={idx}
                data-idx={idx}
                aria-pressed={active}
                title={`${word} — ${Math.round(w * 100)}% attention`}
                onClick={() => { setFocus(idx); setHover(null) }}
                onMouseEnter={() => setHover(idx)}
                onMouseLeave={() => setHover(null)}
                className="select-none rounded-xl border px-3 py-1.5 font-mono text-[13px] font-medium leading-none transition-all duration-200"
                style={{
                  background: active ? "#0f172a" : `rgba(168, 85, 247, ${tint.toFixed(3)})`,
                  color: active ? "#fff" : "#0f172a",
                  borderColor: active ? "#0f172a" : w > 0.28 ? "#c084fc" : "rgba(226,232,240,0.9)",
                  boxShadow: active
                    ? "0 0 0 3px rgba(14,165,233,.18), 0 6px 16px rgba(15,23,42,.12)"
                    : w > 0.18 ? "0 1px 3px rgba(168,85,247,.12)" : undefined,
                  fontWeight: active ? 700 : 550,
                  transform: active ? "translateY(-1px)" : undefined,
                }}
              >
                {word}
              </button>
            )
          })}
        </div>

        <p className="relative z-10 mt-3 text-center text-xs italic text-muted-foreground">
          Thicker arcs = stronger attention. Click any word to see what it focuses on.
        </p>
      </div>

      <div className="panel mt-4">
        <h4>Attention distribution</h4>
        <div className="bars">
          {sorted.map(({ word, weight, idx }) => {
            const pct = Math.round(weight * 100)
            const isFocus = idx === activeIdx
            return (
              <div key={idx} className="bar-row">
                <div className="w" style={isFocus ? { color: "#0f172a", fontWeight: 750 } : undefined}>
                  {word}
                </div>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${pct}%`,
                      background: isFocus ? "#0f172a" : "#a855f7",
                    }}
                  />
                </div>
                <div className="pv" style={isFocus ? { color: "#0f172a" } : undefined}>
                  {pct}%
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </WidgetCard>
  )
}
