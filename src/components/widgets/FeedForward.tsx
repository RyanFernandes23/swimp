import { useMemo, useState } from "react"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import WidgetCard, { ControlField, WidgetControls } from "@/components/WidgetCard"
import { ACT_FNS, FFN_B1, FFN_B2, FFN_W1, FFN_W2 } from "@/data"

function applyActivation(z: number, fn: string): number {
  if (fn === "relu") return Math.max(0, z)
  if (fn === "sigmoid") return 1 / (1 + Math.exp(-z))
  if (fn === "tanh") return Math.tanh(z)
  return z
}

const L0 = [
  { x: 100, y: 120 },
  { x: 100, y: 220 },
]
const L1 = [
  { x: 350, y: 60 },
  { x: 350, y: 160 },
  { x: 350, y: 260 },
]
const L2 = [{ x: 600, y: 160 }]

export default function FeedForward() {
  const [x1, setX1] = useState(1.0)
  const [x2, setX2] = useState(-0.5)
  const [actFn, setActFn] = useState("relu")

  const { z1, a1, z2, yHat } = useMemo(() => {
    const z1 = FFN_W1.map((row, i) => row[0] * x1 + row[1] * x2 + FFN_B1[i])
    const a1 = z1.map((z) => applyActivation(z, actFn))
    let z2 = FFN_B2
    FFN_W2.forEach((w, i) => {
      z2 += w * a1[i]
    })
    return { z1, a1, z2, yHat: applyActivation(z2, actFn) }
  }, [x1, x2, actFn])

  const lineStyle = (signal: number) => {
    const positive = signal >= 0
    return {
      stroke: positive ? "#38bdf8" : "#f43f5e",
      strokeOpacity: Math.min(1, Math.max(0.15, Math.abs(signal))),
      strokeWidth: Math.min(6, Math.max(1, Math.abs(signal) * 3)),
    }
  }

  return (
    <WidgetCard title="Feed-Forward Network" hint="Each token thinks alone, a 2-layer MLP">
      <div className="rounded-xl border-2 border-violet-200 bg-violet-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-violet-900 mb-1">What is the FFN doing?</div>
        <div className="text-violet-800">
          After attention lets tokens <em>talk to each other</em>, the feed-forward network is where each token <span className="font-semibold">thinks alone</span>.
          It is a small 2-layer neural network applied identically to every token's vector. The first layer <span className="font-semibold">expands</span> the vector
          (usually 4 times wider) to detect patterns. The activation function adds non-linearity. The second layer <span className="font-semibold">compresses</span> it back.
          This is where most of the model's <span className="font-semibold">knowledge and parameters</span> live.
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-sky-500" /> Blue line = positive signal
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-rose-500" /> Red line = negative signal
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-violet-500" /> Thicker = stronger
          </span>
        </div>
      </div>

      <WidgetControls>
        <ControlField label={`Input x₁ — ${x1.toFixed(2)}`}>
          <Slider min={-2} max={2} step={0.1} value={[x1]} onValueChange={(v) => setX1(v[0])} />
        </ControlField>
        <ControlField label={`Input x₂ — ${x2.toFixed(2)}`}>
          <Slider min={-2} max={2} step={0.1} value={[x2]} onValueChange={(v) => setX2(v[0])} />
        </ControlField>
        <ControlField label="Activation">
          <Select value={actFn} onValueChange={setActFn}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ACT_FNS.map((f) => (
                <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ControlField>
      </WidgetControls>

      <div className="widget-visual p-2">
        <svg viewBox="0 0 700 320" className="h-auto w-full" preserveAspectRatio="xMidYMid meet">
          {[
            { text: "INPUT", x: 100 },
            { text: "HIDDEN", x: 350 },
            { text: "OUTPUT", x: 600 },
          ].map((h) => (
            <text key={h.text} x={h.x} y={24} textAnchor="middle" className="fill-slate-400" fontSize="10" fontWeight="750" letterSpacing="0.06em">
              {h.text}
            </text>
          ))}

          {L0.map((src, i) =>
            L1.map((dst, j) => (
              <line
                key={`l0-${i}-${j}`}
                x1={src.x}
                y1={src.y}
                x2={dst.x}
                y2={dst.y}
                {...lineStyle([x1, x2][i] * FFN_W1[j][i])}
              />
            ))
          )}
          {L1.map((src, i) => (
            <line key={`l1-${i}`} x1={src.x} y1={src.y} x2={L2[0].x} y2={L2[0].y} {...lineStyle(a1[i] * FFN_W2[i])} />
          ))}

          {[
            { pt: L0[0], label: `x₁ ${x1.toFixed(1)}`, color: "#0ea5e9" },
            { pt: L0[1], label: `x₂ ${x2.toFixed(1)}`, color: "#0ea5e9" },
            ...a1.map((v, i) => ({ pt: L1[i], label: `h${i + 1} ${v.toFixed(1)}`, color: "#8b5cf6" })),
            { pt: L2[0], label: `ŷ ${yHat.toFixed(1)}`, color: "#10b981" },
          ].map(({ pt, label, color }) => (
            <g key={label}>
              <circle cx={pt.x} cy={pt.y} r={22} fill="#ffffff" stroke={color} strokeWidth={2.5} />
              <text x={pt.x} y={pt.y + 4} textAnchor="middle" className="fill-slate-800" fontSize="10.5" fontWeight="700">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="math-box">
          <header>Layer 0: Inputs (X)</header>
          <span>
            <span>x₁</span>
            <span>{x1.toFixed(2)}</span>
          </span>
          <span>
            <span>x₂</span>
            <span>{x2.toFixed(2)}</span>
          </span>
        </div>
        <div className="math-box">
          <header>Layer 1: Hidden (A¹)</header>
          {a1.map((v, i) => (
            <span key={i}>
              <span>h{i + 1}</span>
              <span>{v.toFixed(2)} (z={z1[i].toFixed(2)})</span>
            </span>
          ))}
        </div>
        <div className="math-box">
          <header>Layer 2: Output (Ŷ)</header>
          <span>
            <span>z₂</span>
            <span>{z2.toFixed(2)}</span>
          </span>
          <span>
            <span>ŷ</span>
            <strong>{yHat.toFixed(2)}</strong>
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-violet-700 mb-1">Why expand then compress?</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            The wider hidden layer gives the network room to detect many different features in parallel,
            like a brain having more neurons than input and output nerves. The compression forces it to
            distill the most useful information back into the token's vector.
          </p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-violet-700 mb-1">Why the activation function?</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            Without non-linearity (ReLU, GELU, etc.), stacking layers would be pointless. It would
            collapse into one big linear transform. The activation lets the network learn complex
            patterns: ReLU kills negative signals, GELU smoothly gates them.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}