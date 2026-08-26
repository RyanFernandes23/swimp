import { useState, useRef, useEffect, useCallback } from "react"
import { Input } from "@/components/ui/input"
import WidgetCard from "@/components/WidgetCard"

function getPE(pos: number, dim: number, dModel: number): number {
  const i = Math.floor(dim / 2)
  const angle = pos / Math.pow(10000, (2 * i) / dModel)
  return dim % 2 === 0 ? Math.sin(angle) : Math.cos(angle)
}

export default function PositionalEncoding() {
  const [sentence, setSentence] = useState("Attention is all you need")
  const [selectedPos, setSelectedPos] = useState(0)
  const [dModel, setDModel] = useState(32)
  const [hoveredCell, setHoveredCell] = useState<{ pos: number; dim: number } | null>(null)

  const heatmapRef = useRef<HTMLCanvasElement>(null)
  const waveRef = useRef<HTMLCanvasElement>(null)

  const tokens = (sentence.trim() || "hello world").split(/\s+/).slice(0, 12)
  const numPos = tokens.length

  const selWord = tokens[selectedPos] ?? ""
  const selVector = Array.from({ length: dModel }, (_, dim) => getPE(selectedPos, dim, dModel))

  const mockEmbed = Array.from({ length: dModel }, (_, dim) =>
    Math.sin(selectedPos * 1.5 + dim * 0.7) * 0.5
  )
  const mockFinal = selVector.map((pe, i) => pe + mockEmbed[i])

  const renderHeatmap = useCallback(() => {
    const canvas = heatmapRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const containerWidth = canvas.parentElement?.clientWidth ?? 600
    const dpr = window.devicePixelRatio || 1

    canvas.width = containerWidth * dpr
    canvas.height = 220 * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = "220px"
    ctx.scale(dpr, dpr)

    const paddingLeft = 65
    const paddingTop = 28
    const paddingBottom = 18
    const drawWidth = containerWidth - paddingLeft
    const drawHeight = 220 - paddingTop - paddingBottom

    const cellWidth = drawWidth / numPos
    const cellHeight = drawHeight / dModel

    ctx.clearRect(0, 0, containerWidth, 220)

    // Draw cells
    for (let pos = 0; pos < numPos; pos++) {
      for (let dim = 0; dim < dModel; dim++) {
        const val = getPE(pos, dim, dModel)
        let color: string
        if (val >= 0) {
          color = `rgba(56, 189, 248, ${val * 0.95})`
        } else {
          color = `rgba(236, 72, 153, ${Math.abs(val) * 0.95})`
        }

        const x = paddingLeft + pos * cellWidth
        const y = paddingTop + dim * cellHeight

        ctx.fillStyle = color
        ctx.fillRect(x, y, cellWidth - 1, cellHeight - 1)

        // Highlight selected column
        if (pos === selectedPos) {
          ctx.strokeStyle = "#8b5cf6"
          ctx.lineWidth = 1.5
          ctx.strokeRect(x - 0.5, paddingTop, cellWidth, dModel * cellHeight)
        }

        // Highlight hovered cell
        if (hoveredCell && hoveredCell.pos === pos && hoveredCell.dim === dim) {
          ctx.strokeStyle = "#f8fafc"
          ctx.lineWidth = 2
          ctx.strokeRect(x - 1, y - 1, cellWidth, cellHeight)
        }
      }
    }

    // Token labels
    ctx.font = "11px system-ui, sans-serif"
    ctx.textAlign = "center"
    tokens.forEach((token, idx) => {
      const x = paddingLeft + idx * cellWidth + cellWidth / 2
      ctx.fillStyle = idx === selectedPos ? "#38bdf8" : "#94a3b8"
      ctx.font = idx === selectedPos ? "bold 11px system-ui, sans-serif" : "11px system-ui, sans-serif"
      let label = token
      if (label.length > 7) label = label.substring(0, 5) + ".."
      ctx.fillText(label, x, paddingTop - 8)
    })

    // Dimension labels
    ctx.textAlign = "right"
    ctx.fillStyle = "#94a3b8"
    ctx.font = "10px monospace"
    const step = Math.max(1, Math.floor(dModel / 8))
    for (let dim = 0; dim < dModel; dim += step) {
      const y = paddingTop + dim * cellHeight + cellHeight / 2 + 3
      ctx.fillText(`d${dim}`, paddingLeft - 6, y)
    }
  }, [tokens, numPos, dModel, selectedPos, hoveredCell])

  const renderWaves = useCallback(() => {
    const canvas = waveRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const containerWidth = canvas.parentElement?.clientWidth ?? 600
    const dpr = window.devicePixelRatio || 1
    const height = 140

    canvas.width = containerWidth * dpr
    canvas.height = height * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${height}px`
    ctx.scale(dpr, dpr)

    ctx.clearRect(0, 0, containerWidth, height)

    // Baseline
    ctx.strokeStyle = "rgba(148, 163, 184, 0.3)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(containerWidth, height / 2)
    ctx.stroke()

    const dimsToPlot = [0, Math.floor(dModel / 4), Math.floor(dModel / 2), dModel - 2]
    const colors = ["#38bdf8", "#34d399", "#fde047", "#ec4899"]

    const maxPos = Math.max(numPos - 1, 10)

    dimsToPlot.forEach((dim, idx) => {
      ctx.beginPath()
      ctx.strokeStyle = colors[idx]
      ctx.lineWidth = 2

      for (let x = 0; x < containerWidth; x++) {
        const pos = (x / containerWidth) * maxPos
        const val = getPE(pos, dim, dModel)
        const y = height / 2 - val * (height / 2 - 12)

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    })

    // Legend
    ctx.font = "10px monospace"
    ctx.textAlign = "left"
    dimsToPlot.forEach((dim, idx) => {
      ctx.fillStyle = colors[idx]
      ctx.fillText(`d${dim} (${dim % 2 === 0 ? "sin" : "cos"})`, 8 + idx * 80, 14)
    })
  }, [numPos, dModel])

  useEffect(() => {
    renderHeatmap()
    renderWaves()
  }, [renderHeatmap, renderWaves])

  useEffect(() => {
    const handleResize = () => {
      renderHeatmap()
      renderWaves()
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [renderHeatmap, renderWaves])

  const handleHeatmapClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = heatmapRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const paddingLeft = 65
    const containerWidth = canvas.parentElement?.clientWidth ?? 600
    const cellWidth = (containerWidth - paddingLeft) / numPos

    if (clickX >= paddingLeft) {
      const pos = Math.floor((clickX - paddingLeft) / cellWidth)
      if (pos >= 0 && pos < numPos) {
        setSelectedPos(pos)
      }
    }
  }

  const handleHeatmapMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = heatmapRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top
    const paddingLeft = 65
    const paddingTop = 28
    const containerWidth = canvas.parentElement?.clientWidth ?? 600
    const drawWidth = containerWidth - paddingLeft
    const drawHeight = 220 - paddingTop - 18
    const cellWidth = drawWidth / numPos
    const cellHeight = drawHeight / dModel

    if (clickX >= paddingLeft && clickY >= paddingTop) {
      const pos = Math.floor((clickX - paddingLeft) / cellWidth)
      const dim = Math.floor((clickY - paddingTop) / cellHeight)
      if (pos >= 0 && pos < numPos && dim >= 0 && dim < dModel) {
        setHoveredCell({ pos, dim })
        return
      }
    }
    setHoveredCell(null)
  }

  const pePreview = selVector.slice(0, 6).map(v => v.toFixed(2))
  const embedPreview = mockEmbed.slice(0, 3).map(v => v.toFixed(2))
  const finalPreview = mockFinal.slice(0, 3).map(v => v.toFixed(2))

  return (
    <WidgetCard title="Positional Encoding" hint="Each position gets a unique wave pattern">
      <div className="rounded-xl border bg-sky-50 px-3.5 py-3 text-xs leading-relaxed">
        <span className="font-bold text-sky-900">Why needed?</span> Transformers see all words at once. Without position info, "dog bites man" and "man bites dog" are the same. We add a unique wave pattern to each position so the model knows order.
      </div>

      {/* Controls */}
      <div className="mt-4 mb-3 flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1" style={{ flex: 2, minWidth: 250 }}>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Sentence</span>
          <Input
            value={sentence}
            onChange={(e) => { setSentence(e.target.value); setSelectedPos(0) }}
            className="bg-white text-sm"
            placeholder="type a short sentence (max 12 words)"
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">d<sub>model</sub></span>
          <div className="flex gap-1">
            {[16, 32, 64].map(d => (
              <button
                key={d}
                onClick={() => setDModel(d)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  dModel === d
                    ? "bg-slate-900 text-white"
                    : "bg-white border text-slate-500 hover:border-slate-400"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid: heatmap + waves */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
        <div className="widget-visual">
          {/* Heatmap */}
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              1. PE Heatmap (Position x Dimension)
            </span>
            <span className="text-[10px] font-semibold text-sky-500">Click/hover cells</span>
          </div>
          <div className="overflow-x-auto rounded-lg border bg-[#090d16]">
            <canvas
              ref={heatmapRef}
              className="block cursor-pointer"
              onClick={handleHeatmapClick}
              onMouseMove={handleHeatmapMove}
              onMouseLeave={() => setHoveredCell(null)}
            />
          </div>

          {/* Sinusoidal waves */}
          <div className="mt-4 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              2. Sinusoidal Frequency Waves
            </span>
          </div>
          <div className="overflow-x-auto rounded-lg border bg-[#090d16]">
            <canvas ref={waveRef} className="block" />
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-3">
          {/* Position Inspector */}
          <div className="panel">
            <h4>Position Inspector</h4>
            <div className="rounded-lg border bg-[#090d16] p-3 font-mono text-[11px] leading-relaxed text-sky-400">
              <div><span className="text-slate-400">Token:</span> "{selWord}"</div>
              <div><span className="text-slate-400">Position (pos):</span> {selectedPos}</div>
              {hoveredCell && (
                <div className="mt-1 text-amber-300">
                  <span className="text-slate-400">Hovering:</span> pos={hoveredCell.pos}, dim={hoveredCell.dim}
                  <br />
                  <span className="text-slate-400">Value:</span> {getPE(hoveredCell.pos, hoveredCell.dim, dModel).toFixed(4)}
                </div>
              )}
              <div className="mt-1 text-slate-400">PE Vector (first 6 dims):</div>
              <div className="text-sky-300">[{pePreview.join(", ")}...]</div>
            </div>
          </div>

          {/* Embedding + Position Addition */}
          <div className="panel">
            <h4>Embedding + Position Addition</h4>
            <p className="mb-2 text-[10px] leading-relaxed text-muted-foreground">
              PE vectors are added element-wise to word embeddings before entering attention.
            </p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between rounded-md border bg-[#090d16] px-2.5 py-1.5 font-mono text-[10px]">
                <span className="text-slate-400">Word Embed (e<sub>i</sub>)</span>
                <span className="font-bold text-sky-400">[{embedPreview.join(", ")}...]</span>
              </div>
              <div className="text-center text-xs text-muted-foreground">+</div>
              <div className="flex items-center justify-between rounded-md border bg-[#090d16] px-2.5 py-1.5 font-mono text-[10px]">
                <span className="text-slate-400">Pos Encode (PE<sub>i</sub>)</span>
                <span className="font-bold text-pink-400">[{pePreview.slice(0, 3).join(", ")}...]</span>
              </div>
              <div className="text-center text-xs text-muted-foreground">=</div>
              <div className="flex items-center justify-between rounded-md border-2 border-purple-500/50 bg-[#090d16] px-2.5 py-1.5 font-mono text-[10px]">
                <span className="text-slate-400">Final Input (x<sub>i</sub>)</span>
                <span className="font-bold text-purple-400">[{finalPreview.join(", ")}...]</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bar chart visualization */}
      <div className="mt-4 widget-visual">
        <div className="mb-3 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Wave values at each dimension for "{selWord}" (pos {selectedPos})
        </div>
        <div className="flex items-end justify-center gap-2" style={{ height: 130 }}>
          {selVector.slice(0, 16).map((v, i) => {
            const height = Math.abs(v) * 55
            const isPos = v >= 0
            return (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div className="relative flex h-[110px] w-5 items-center justify-center">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-300" />
                  <div
                    className="w-4 rounded-full transition-all duration-300"
                    style={{
                      height: `${Math.max(height, 6)}px`,
                      background: isPos ? "#0ea5e9" : "#ec4899",
                      transform: isPos ? `translateY(-${height / 2}px)` : `translateY(${height / 2}px)`,
                    }}
                  />
                </div>
                <span className="font-mono text-[8px] font-bold" style={{ color: isPos ? "#0ea5e9" : "#ec4899" }}>
                  {v.toFixed(1)}
                </span>
                <span className="text-[8px] text-muted-foreground">d{i}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-2 flex justify-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-sky-600">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500" /> sin (even dims)
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-pink-600">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-pink-500" /> cos (odd dims)
          </div>
        </div>
      </div>

      {/* Explanation cards for the three visualization panels */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border-2 border-sky-200 bg-sky-50 p-4">
          <h4 className="text-sm font-bold text-sky-800 mb-1">PE Heatmap</h4>
          <p className="text-sm leading-relaxed text-sky-700">
            Each cell shows the PE value for a <span className="font-semibold">position</span> (column) at a <span className="font-semibold">dimension</span> (row).
            Blue = positive, pink = negative. Low rows (dimensions) oscillate rapidly across positions. They change
            column to column. High rows barely change. Click any column to inspect that position's full vector.
            This unique pattern per position lets the model distinguish word order.
          </p>
        </div>
        <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4">
          <h4 className="text-sm font-bold text-amber-800 mb-1">Position Inspector</h4>
          <p className="text-sm leading-relaxed text-amber-700">
            Shows the <span className="font-semibold">full PE vector</span> for the selected token, one value per dimension.
            Hover any cell in the heatmap to see its exact value here. Notice how neighboring positions have similar vectors
            (because the wave changes gradually), while distant positions have very different patterns. This smoothness helps
            the model generalize relative distances.
          </p>
        </div>
        <div className="rounded-xl border-2 border-purple-200 bg-purple-50 p-4">
          <h4 className="text-sm font-bold text-purple-800 mb-1">Embedding + Position Addition</h4>
          <p className="text-sm leading-relaxed text-purple-700">
            The word embedding (what the word <em>means</em>) and PE vector (where it <em>is</em>) are <span className="font-semibold">added element-wise</span>.
            The result is a single vector that carries both semantic and positional information into attention.
            Because PE values are bounded between -1 and 1 and embeddings are typically similar scale, neither overwhelms the other.
          </p>
        </div>
      </div>

      {/* Explanatory cards */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-sky-700 mb-1">1. Why PE?</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            Unlike RNNs that read sequentially, Transformers process all tokens at once. Without PE, "Dog bites man" and "Man bites dog" look identical.
          </p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-sky-700 mb-1">2. Alternating sin/cos</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            Even dims use sin(), odd dims use cos(). Low dims oscillate rapidly. High dims change slowly across long distances.
          </p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-sky-700 mb-1">3. Relative distance</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            sin(alpha + beta) can be expressed as a linear combination of sin(alpha) and cos(beta), so the model easily learns relative positions.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}
