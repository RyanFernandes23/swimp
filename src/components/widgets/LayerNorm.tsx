import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import WidgetCard from "@/components/WidgetCard"

export default function LayerNorm() {
  const [x, setX] = useState<number[]>([12, -5, 28, 3, -14, 7])
  const [gamma, setGamma] = useState(1.0)
  const [beta, setBeta] = useState(0)

  const mean = x.reduce((a, b) => a + b, 0) / x.length
  const variance = x.reduce((a, b) => a + (b - mean) ** 2, 0) / x.length
  const std = Math.sqrt(variance + 1e-5)
  const xHat = x.map((v) => (v - mean) / std)
  const y = x.map((v) => gamma * ((v - mean) / std) + beta)

  const outMean = y.reduce((a, b) => a + b, 0) / y.length
  const outVar = y.reduce((a, b) => a + (b - outMean) ** 2, 0) / y.length

  const updateVal = (i: number, raw: string) => {
    const n = [...x]
    n[i] = parseFloat(raw) || 0
    setX(n)
  }

  // Scale for the number-line dot plot
  const allVals = [...x, ...y, 0]
  const rangeMin = Math.min(...allVals) - 2
  const rangeMax = Math.max(...allVals) + 2
  const range = rangeMax - rangeMin
  const toPos = (v: number) => ((v - rangeMin) / range) * 100

  return (
    <WidgetCard title="Layer Normalization: Keeping Numbers Calm" hint="Centers to 0, scales to 1">
      {/* Intro section */}
      <div className="rounded-xl border-2 border-indigo-200 bg-indigo-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-indigo-900 mb-1">The problem: signal drift</div>
        <div className="text-indigo-800">
          In a deep transformer, each block transforms its input. Attention blends tokens, FFN reshapes them.
          After many layers, these values can drift far from their original scale. Some dimensions grow huge,
          others shrink toward zero. This makes gradients unstable and training stalls.
        </div>
        <div className="mt-2 text-indigo-800">
          LayerNorm fixes this. It <span className="font-semibold">standardizes every token independently</span>,
          shifting its values to have mean 0 and variance 1. Then it applies a learned scale (gamma) and shift (beta)
          to restore the model's freedom. It is like a reset button at every layer: <span className="font-semibold">stability without losing expressiveness</span>.
        </div>
      </div>

      {/* Intuitive explanation */}
      <div className="rounded-xl border-2 border-violet-200 bg-violet-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-violet-900 mb-1">What does LayerNorm actually do?</div>
        <div className="text-violet-800">
          Each token is a vector of numbers (one per dimension). After attention, these values can
          drift anywhere: some huge, some tiny, some negative. LayerNorm <span className="font-semibold">squeezes them
          back to a predictable range</span>. It shifts the average to 0 and scales the spread to 1.
          Think of it like adjusting the volume on a speaker so it is never too loud or too quiet.
        </div>
        <div className="mt-2 font-mono text-xs font-bold text-violet-800">y = gamma * (x - mu) / sqrt(sigma^2 + epsilon) + beta</div>
      </div>

      {/* Interactive controls */}
      <div className="mt-4">
        <span className="wc-label">Edit a token's feature vector (6 dimensions)</span>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {x.map((v, i) => (
            <div key={i} className="relative">
              <Input
                type="number"
                value={String(v)}
                onChange={(e) => updateVal(i, e.target.value)}
                className="text-center font-mono bg-white text-sm"
              />
              <span className="mt-0.5 block text-center text-[9px] font-bold text-muted-foreground">
                dim {i}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* The key visualization: number-line dot plot */}
      <div className="mt-4 rounded-xl border bg-white p-4">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground text-center">
          Distribution of values across dimensions (one token)
        </div>

        {/* Before */}
        <div className="mb-4">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500" />
            <span className="text-xs font-bold text-sky-700">Before LayerNorm</span>
            <span className="text-[10px] text-muted-foreground">
              mean = {mean.toFixed(1)}, std = {std.toFixed(1)}
            </span>
          </div>
          <div className="relative h-12 rounded-lg border bg-slate-50">
            {/* Zero line */}
            <div
              className="absolute top-0 bottom-0 w-px bg-slate-300"
              style={{ left: `${toPos(0)}%` }}
            />
            {/* Dots */}
            {x.map((v, i) => (
              <div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300"
                style={{ left: `${toPos(v)}%` }}
              >
                <div
                  className="h-4 w-4 rounded-full border-2 border-sky-600 bg-sky-400 shadow-sm"
                  title={`dim ${i}: ${v}`}
                />
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[8px] font-mono text-sky-600">
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* After */}
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-emerald-700">After LayerNorm</span>
            <span className="text-[10px] text-muted-foreground">
              mean = {outMean.toFixed(2)}, std = {Math.sqrt(outVar).toFixed(2)}
            </span>
          </div>
          <div className="relative h-12 rounded-lg border bg-slate-50">
            {/* Zero line */}
            <div
              className="absolute top-0 bottom-0 w-px bg-slate-300"
              style={{ left: `${toPos(0)}%` }}
            />
            {/* Dots */}
            {y.map((v, i) => (
              <div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300"
                style={{ left: `${toPos(v)}%` }}
              >
                <div
                  className="h-4 w-4 rounded-full border-2 border-emerald-600 bg-emerald-400 shadow-sm"
                  title={`dim ${i}: ${v.toFixed(2)}`}
                />
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[8px] font-mono text-emerald-600">
                  {v.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          All values get pulled toward center (0) with a consistent spread. No dimension dominates.
        </p>
      </div>

      {/* Gamma and Beta controls */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-3">
          <span className="wc-label">
            Scale γ: <span className="font-mono font-bold text-violet-700">{gamma.toFixed(1)}</span> — stretches the spread
          </span>
          <Slider min={0.2} max={2.5} step={0.1} value={[gamma]} onValueChange={(v) => setGamma(v[0])} className="mt-2" />
          <p className="mt-1 text-[10px] text-muted-foreground">{"gamma > 1 widens, gamma < 1 narrows"}</p>
        </div>
        <div className="rounded-xl border bg-white p-3">
          <span className="wc-label">
            Shift β: <span className="font-mono font-bold text-violet-700">{beta.toFixed(1)}</span> — slides the center
          </span>
          <Slider min={-3} max={3} step={0.5} value={[beta]} onValueChange={(v) => setBeta(v[0])} className="mt-2" />
          <p className="mt-1 text-[10px] text-muted-foreground">β moves all values up or down</p>
        </div>
      </div>

      {/* Math breakdown */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="math-box">
          <header>Step 1: Mean (μ)</header>
          <span>
            <span>formula</span>
            <span>(1/n) Σ xᵢ</span>
          </span>
          <span>
            <span>μ</span>
            <span className="font-bold">{mean.toFixed(3)}</span>
          </span>
        </div>
        <div className="math-box">
          <header>Step 2: Variance (σ²)</header>
          <span>
            <span>formula</span>
            <span>(1/n) Σ (xᵢ−μ)²</span>
          </span>
          <span>
            <span>σ²</span>
            <span className="font-bold">{variance.toFixed(3)}</span>
          </span>
        </div>
        <div className="math-box">
          <header>Step 3: Normalize (x̂)</header>
          <span>
            <span>formula</span>
            <span>(xᵢ−μ) / √(σ²+ε)</span>
          </span>
          <span>
            <span>x̂</span>
            <span className="font-bold">[{xHat.map((v) => v.toFixed(2)).join(", ")}]</span>
          </span>
        </div>
        <div className="math-box">
          <header>Step 4: Scale & Shift (y)</header>
          <span>
            <span>formula</span>
            <span>γ · x̂ᵢ + β</span>
          </span>
          <span>
            <span>y</span>
            <span className="font-bold">[{y.map((v) => v.toFixed(2)).join(", ")}]</span>
          </span>
        </div>
      </div>

      {/* Notation key */}
      <div className="mt-4 rounded-xl border bg-slate-50 p-4">
        <h4 className="text-sm font-bold text-violet-700 mb-2">Notation key</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-sm">
          <div><span className="font-mono font-bold">x_i</span> = input value at dimension i</div>
          <div><span className="font-mono font-bold">n</span> = number of dimensions ({x.length})</div>
          <div><span className="font-mono font-bold">mu</span> = mean of all values</div>
          <div><span className="font-mono font-bold">sigma^2</span> = variance (spread) of values</div>
          <div><span className="font-mono font-bold">epsilon</span> = tiny constant (10^-5) to avoid division by zero</div>
          <div><span className="font-mono font-bold">x_hat</span> = normalized value (mean 0, var 1)</div>
          <div><span className="font-mono font-bold">gamma</span> = learnable scale (stretches)</div>
          <div><span className="font-mono font-bold">beta</span> = learnable shift (slides)</div>
          <div><span className="font-mono font-bold">y</span> = final output vector</div>
        </div>
      </div>

      {/* Why it matters in transformers */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-violet-700 mb-1">Why in transformers?</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            After multi-head attention, each token's vector has been blended with others. Values can
            explode or vanish across dozens of layers. LayerNorm resets the scale at every block so
            signals stay trainable.
          </p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-violet-700 mb-1">γ and β are learned</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            The model decides how much spread (γ) and offset (β) each layer needs. This gives it
            freedom to use wider or narrower ranges per layer while keeping training stable.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}
