import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import WidgetCard from "@/components/WidgetCard"

function residualValues(depth: number, useResidual: boolean): number[] {
  const values = [1.0]
  let currentVal = 1.0
  const weight = 0.75
  for (let i = 1; i <= depth; i++) {
    const f_x = currentVal * weight
    currentVal = useResidual ? (f_x + currentVal) * 0.65 : f_x
    values.push(currentVal)
  }
  return values
}

export default function ResidualNorm() {
  const [depth, setDepth] = useState(15)
  const [useResidual, setUseResidual] = useState(true)

  const [x, setX] = useState<number[]>([12, -5, 28, 3])
  const [gamma, setGamma] = useState(1.0)
  const [beta, setBeta] = useState(0)

  const values = residualValues(depth, useResidual)
  const maxVal = Math.max(...values, 1.0)
  const initVal = values[0]
  const finalVal = values[values.length - 1]

  const mean = x.reduce((a, b) => a + b, 0) / x.length
  const variance = x.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / x.length
  const eps = 1e-5
  const y = x.map((v) => gamma * ((v - mean) / Math.sqrt(variance + eps)) + beta)
  const outMean = y.reduce((a, b) => a + b, 0) / y.length
  const outVar = y.reduce((a, b) => a + Math.pow(b - outMean, 2), 0) / y.length
  const maxAbs = Math.max(...x.map((v) => Math.abs(v)), ...y.map((v) => Math.abs(v)), 1)

  return (
    <WidgetCard title="Residual & Normalization" hint="Why deep Transformers don’t collapse">
      <Tabs defaultValue="residual">
        <TabsList className="w-full rounded-xl">
          <TabsTrigger value="residual" className="flex-1 rounded-lg">Residual</TabsTrigger>
          <TabsTrigger value="layernorm" className="flex-1 rounded-lg">LayerNorm</TabsTrigger>
        </TabsList>

        <TabsContent value="residual" className="pt-4">
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Each layer multiplies by <span className="font-mono font-semibold text-foreground">W = 0.75</span> — without a skip the signal vanishes. With <span className="font-mono font-semibold text-emerald-600">y = F(x) + x</span> it survives.
          </p>

          <div className="mb-4 flex flex-col gap-2">
            <span className="wc-label">
              Layers: <span className="text-foreground">{depth}</span>
            </span>
            <Slider min={2} max={30} step={1} value={[depth]} onValueChange={(v) => setDepth(v[0])} />
          </div>

          <label className="mb-4 flex cursor-pointer items-center gap-2.5 rounded-xl border bg-slate-50 px-3 py-2.5">
            <Switch checked={useResidual} onCheckedChange={setUseResidual} />
            <span className="text-sm font-semibold text-foreground">Residual shortcut</span>
            <span className="font-mono text-xs text-muted-foreground">y = F(x) + x</span>
            <span className={`ml-auto h-2 w-2 rounded-full ${useResidual ? "bg-emerald-500" : "bg-slate-300"}`} />
          </label>

          <div className="chart-box">
            {values.map((val, idx) => {
              const heightPercent = (val / maxVal) * 80
              return (
                <div key={idx} className="cbar-wrap">
                  <div
                    className="cbar"
                    style={{
                      height: `${Math.max(heightPercent, 2)}%`,
                      background: useResidual ? "#10b981" : undefined,
                    }}
                  />
                  <div className="cbar-label">{idx === 0 ? "In" : `L${idx}`}</div>
                </div>
              )
            })}
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="v">{initVal.toFixed(3)}</div>
              <div className="l">Initial Input</div>
            </div>
            <div className="stat-card">
              <div className="v">{finalVal.toFixed(3)}</div>
              <div className="l">Final Output</div>
            </div>
            <div className="stat-card">
              <div className="v">{((finalVal / initVal) * 100).toFixed(1)}%</div>
              <div className="l">Retention Rate</div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="layernorm" className="pt-4">
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Standardizes to <span className="font-semibold text-foreground">mean 0, variance 1</span>, then applies learnable scale <span className="font-mono">γ</span> and shift <span className="font-mono">β</span>.
          </p>

          <div className="mb-3 flex flex-col gap-2">
            <span className="wc-label">Feature vector (x)</span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {x.map((v, i) => (
                <Input
                  key={i}
                  name={`feature-input-${i}`}
                  type="number"
                  className="text-center font-mono bg-white"
                  value={String(v)}
                  onChange={(e) => {
                    const next = [...x]
                    next[i] = parseFloat(e.target.value) || 0
                    setX(next)
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mb-4 flex flex-col gap-2">
            <span className="wc-label">
              Scale γ — <span className="text-foreground">{gamma.toFixed(1)}</span>
            </span>
            <Slider min={0.1} max={3} step={0.1} value={[gamma]} onValueChange={(v) => setGamma(v[0])} />
          </div>
          <div className="mb-4 flex flex-col gap-2">
            <span className="wc-label">
              Shift β — <span className="text-foreground">{beta.toFixed(1)}</span>
            </span>
            <Slider min={-5} max={5} step={0.5} value={[beta]} onValueChange={(v) => setBeta(v[0])} />
          </div>

          <div className="chart-box">
            {x.map((origVal, i) => {
              const normVal = y[i]
              return (
                <div key={i} className="cbar-wrap">
                  <div className="flex h-full w-full items-end gap-1">
                    <div
                      className="cbar"
                      style={{
                        height: `${(Math.abs(origVal) / maxAbs) * 75}%`,
                        background: origVal >= 0 ? "#38bdf8" : "#f43f5e",
                      }}
                    />
                    <div
                      className="cbar"
                      style={{
                        height: `${(Math.abs(normVal) / maxAbs) * 75}%`,
                        background: normVal >= 0 ? "#10b981" : "#fbbf24",
                      }}
                    />
                  </div>
                  <div className="cbar-label">x[{i}]</div>
                </div>
              )
            })}
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="v">{mean.toFixed(2)}</div>
              <div className="l">Mean (μ)</div>
            </div>
            <div className="stat-card">
              <div className="v">{variance.toFixed(2)}</div>
              <div className="l">Variance (σ²)</div>
            </div>
            <div className="stat-card">
              <div className="v">{outMean.toFixed(2)}</div>
              <div className="l">Norm Output Mean</div>
            </div>
            <div className="stat-card">
              <div className="v">{outVar.toFixed(2)}</div>
              <div className="l">Norm Output Variance</div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </WidgetCard>
  )
}