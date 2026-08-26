import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import WidgetCard from "@/components/WidgetCard"
import { ANALOGIES, EMBED_CATS, EMBEDDINGS, cosSim } from "@/data"

interface Pt {
  x: number
  y: number
}
type AnalogyLine = { from: Pt; to: Pt } | null

const HEIGHT = 420

export default function Embeddings() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [wordA, setWordA] = useState("King")
  const [wordB, setWordB] = useState("Queen")
  const [analogy, setAnalogy] = useState<AnalogyLine>(null)

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const cssWidth = canvas.clientWidth || 600
    const targetW = Math.round(cssWidth * dpr)
    const targetH = Math.round(HEIGHT * dpr)
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, cssWidth, HEIGHT)

    // grid
    ctx.strokeStyle = "rgba(13, 13, 13, 0.08)"
    ctx.lineWidth = 1
    for (let x = 0; x < cssWidth; x += 40) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, HEIGHT)
      ctx.stroke()
    }
    for (let y = 0; y < HEIGHT; y += 40) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(cssWidth, y)
      ctx.stroke()
    }

    const itemA = EMBEDDINGS[wordA]
    const itemB = EMBEDDINGS[wordB]

    ctx.beginPath()
    ctx.setLineDash([4, 4])
    ctx.strokeStyle = "#0d5c46"
    ctx.lineWidth = 2
    ctx.moveTo(itemA.x, itemA.y)
    ctx.lineTo(itemB.x, itemB.y)
    ctx.stroke()
    ctx.setLineDash([])

    if (analogy) {
      ctx.beginPath()
      ctx.strokeStyle = "#f59e0b"
      ctx.lineWidth = 2.5
      ctx.moveTo(analogy.from.x, analogy.from.y)
      ctx.lineTo(analogy.to.x, analogy.to.y)
      ctx.stroke()
    }

    Object.entries(EMBEDDINGS).forEach(([word, d]) => {
      const isA = word === wordA
      const isB = word === wordB
      const sel = isA || isB
      if (sel) {
        ctx.beginPath()
        ctx.arc(d.x, d.y, 16, 0, Math.PI * 2)
        ctx.fillStyle = isA ? "rgba(14,165,233,0.16)" : "rgba(168,85,247,0.16)"
        ctx.fill()
      }
      ctx.beginPath()
      ctx.arc(d.x, d.y, sel ? 8 : 5, 0, Math.PI * 2)
      ctx.fillStyle = d.color
      ctx.fill()
      ctx.strokeStyle = sel ? "#0f172a" : "rgba(13, 13, 13, 0.18)"
      ctx.lineWidth = sel ? 2.2 : 1
      ctx.stroke()

      ctx.font = sel ? "bold 12.5px Inter, system-ui, sans-serif" : "11px Inter, system-ui, sans-serif"
      const tx = d.x + 13
      const ty = d.y + 4.5
      if (sel) {
        const m = ctx.measureText(word)
        const tw = m.width
        const padX = 7
        const padY = 4
        const bx = tx - padX
        const by = ty - 11
        const bw = tw + padX * 2
        const bh = 18
        const r = 9
        ctx.beginPath()
        // rounded rect
        ctx.moveTo(bx + r, by)
        ctx.lineTo(bx + bw - r, by)
        ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r)
        ctx.lineTo(bx + bw, by + bh - r)
        ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh)
        ctx.lineTo(bx + r, by + bh)
        ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - r)
        ctx.lineTo(bx, by + r)
        ctx.quadraticCurveTo(bx, by, bx + r, by)
        ctx.closePath()
        ctx.fillStyle = isA ? "#e0f2fe" : "#f3e8ff"
        ctx.fill()
        ctx.strokeStyle = isA ? "#38bdf8" : "#c084fc"
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = "#0f172a"
        ctx.fillText(word, tx, ty)
      } else {
        ctx.fillStyle = "#334155"
        ctx.fillText(word, tx, ty)
      }
    })
  }, [wordA, wordB, analogy])

  useEffect(() => {
    draw()
    window.addEventListener("resize", draw)
    return () => window.removeEventListener("resize", draw)
  }, [draw])

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    let closest: string | null = null
    let minDist = Infinity
    Object.entries(EMBEDDINGS).forEach(([word, d]) => {
      const dist = Math.hypot(d.x - cx, d.y - cy)
      if (dist < minDist && dist < 25) {
        minDist = dist
        closest = word
      }
    })
    if (closest) {
      setWordA(wordB)
      setWordB(closest)
      setAnalogy(null)
    }
  }

  const runAnalogy = (id: string) => {
    const a = ANALOGIES.find((x) => x.id === id)
    if (!a) return
    setWordA(a.a)
    setWordB(a.b)
    setAnalogy({ from: EMBEDDINGS[a.a], to: EMBEDDINGS[a.b] })
  }

  const sim = cosSim(EMBEDDINGS[wordA].vec, EMBEDDINGS[wordB].vec)
  const simColor = sim > 0.8 ? "#1a7f5a" : sim > 0.4 ? "#b45309" : "#d4345b"

  return (
    <WidgetCard title="Embedding Space Visualizer" hint="Click any point to compare">
      <div className="widget-visual p-3">
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <canvas
            ref={canvasRef}
            onClick={handleClick}
            style={{ width: "100%", height: HEIGHT, cursor: "crosshair", display: "block" }}
            className="bg-white"
          />
        </div>
        <div className="legend">
          {Object.entries(EMBED_CATS).map(([k, c]) => (
            <div key={k} className="legend-item">
              <span className="dot" style={{ background: c.color }} /> {c.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="panel">
          <h4>Cosine Similarity</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="wc-label">Word A</span>
              <Select value={wordA} onValueChange={(v) => { setWordA(v); setAnalogy(null) }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[280px]">
                  {Object.keys(EMBEDDINGS).map((w) => (
                    <SelectItem key={w} value={w}>{w}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="wc-label">Word B</span>
              <Select value={wordB} onValueChange={(v) => { setWordB(v); setAnalogy(null) }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[280px]">
                  {Object.keys(EMBEDDINGS).map((w) => (
                    <SelectItem key={w} value={w}>{w}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-3 rounded-xl border bg-slate-50 p-3 text-center">
            <div className="font-mono text-3xl font-extrabold tracking-tight" style={{ color: simColor }}>
              {sim.toFixed(3)}
            </div>
            <div className="mt-1 text-[0.68rem] uppercase tracking-widest text-muted-foreground font-semibold">
              Cosine Similarity
            </div>
          </div>
        </div>

        <div className="panel">
          <h4>Vector Analogies</h4>
          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
             Relations are preserved as vector arithmetic. Drag the same shift to a new cluster.
          </p>
          <div className="flex flex-col gap-2">
            {ANALOGIES.map((a) => (
              <Button
                key={a.id}
                variant="outline"
                size="sm"
                onClick={() => runAnalogy(a.id)}
                className="justify-start rounded-full text-xs bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-700 hover:text-white hover:border-slate-700"
              >
                {a.label}
              </Button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border bg-slate-50 p-2.5 font-mono text-xs leading-relaxed">
            <span className="font-semibold text-foreground">{wordA}</span>
            <span className="text-muted-foreground"> vector</span>
            <div className="mt-1 text-[11px] text-slate-600">[{EMBEDDINGS[wordA].vec.map((v) => v.toFixed(2)).join(", ")}]</div>
          </div>
        </div>
      </div>
    </WidgetCard>
  )
}