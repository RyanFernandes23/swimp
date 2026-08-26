import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import WidgetCard from "@/components/WidgetCard"

function computeSignal(depth: number, useResidual: boolean): number[] {
  const vals = [1.0]
  let cur = 1.0
  const w = 0.75
  for (let i = 1; i <= depth; i++) {
    const fx = cur * w
    cur = useResidual ? (fx + cur) * 0.65 : fx
    vals.push(cur)
  }
  return vals
}

export default function Residual() {
  const [depth, setDepth] = useState(12)
  const [useResidual, setUseResidual] = useState(true)

  const withRes = computeSignal(depth, true)
  const withoutRes = computeSignal(depth, false)
  const vals = useResidual ? withRes : withoutRes
  const maxVal = Math.max(...withRes, ...withoutRes, 1)
  const finalWith = withRes[withRes.length - 1]
  const finalWithout = withoutRes[withoutRes.length - 1]

  return (
    <WidgetCard title="Residual Connection: The Skip Highway" hint="Why deep networks do not forget">
      <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-emerald-900 mb-1">The problem</div>
        <div className="text-emerald-800">
          In a deep network, each layer multiplies the signal. After many layers, the signal either <span className="font-semibold">vanishes</span> (too small) or <span className="font-semibold">explodes</span> (too large). The skip connection fixes this.
        </div>
        <div className="mt-2 font-mono text-xs font-bold text-emerald-800">y = x + F(x)</div>
        <div className="mt-1 text-emerald-700 text-xs">If F(x) is useless, it learns to output about zero and just passes x through unchanged.</div>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border bg-white p-4">
        <div className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-3 text-center">
          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Input</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900">1.00</div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="text-[11px] font-bold text-slate-500">Layer F(x)</div>
          <div className="h-12 w-12 rounded-lg border-2 border-sky-200 bg-sky-50 grid place-items-center text-xs font-bold text-sky-700">×0.75</div>
          {useResidual && (
            <div className="text-[10px] font-mono text-emerald-700 font-bold">+ skip</div>
          )}
        </div>

        <div className={`rounded-xl border-2 px-3 py-3 text-center ${useResidual ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"}`}>
          <div className={`text-[11px] font-bold uppercase tracking-widest ${useResidual ? "text-emerald-700" : "text-rose-700"}`}>
            {useResidual ? "Output: F(x) + x" : "Output: F(x)"}
          </div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${useResidual ? "text-emerald-800" : "text-rose-800"}`}>
            {vals[1]?.toFixed(2) ?? "—"}
          </div>
        </div>
      </div>

      {/* Explanation of the diagram */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border bg-slate-50 p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-block h-4 w-4 rounded bg-slate-200 border-2 border-slate-300" />
            <span className="text-sm font-bold text-slate-700">Input (x)</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            The signal entering this layer, starting at 1.0. Think of it as the "information" the layer must preserve.
          </p>
        </div>
        <div className="rounded-xl border bg-sky-50 p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex h-6 w-12 items-center justify-center rounded-md bg-sky-100 border-2 border-sky-300 text-xs font-bold text-sky-700">×0.75</span>
            <span className="text-sm font-bold text-sky-700">Layer F(x)</span>
          </div>
          <p className="text-sm leading-relaxed text-sky-700">
            A layer applies weights to its input. Here we simulate <span className="font-semibold">weight contraction</span>:
            each layer multiplies by 0.75, shrinking the signal. In real networks, weights are learned. Some shrink,
            some amplify. The 0.75 factor shows what happens when layers consistently attenuate.
          </p>
        </div>
        <div className={`rounded-xl border-2 p-4 ${useResidual ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`text-sm font-bold ${useResidual ? "text-emerald-700" : "text-rose-700"}`}>
              {useResidual ? "F(x) + x" : "F(x)"}
            </span>
            {useResidual && <span className="text-[10px] font-bold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded">skip</span>}
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {useResidual
              ? <>The skip connection adds the original input (x) back. Even if F(x) shrinks to near zero, the signal survives because x passes through unchanged. The output is never smaller than the input.</>
              : <>              Without skip, the output is just F(x). Each layer multiplies by 0.75 again. After 12 layers the signal is 0.75^12, about 0.03. After 24 layers: practically zero. The network "forgets" its input.</>
            }
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="wc-label">Depth: <span className="text-foreground font-bold">{depth} layers</span></span>
        <div className="flex-1 min-w-[180px]"><Slider min={2} max={24} step={1} value={[depth]} onValueChange={(v) => setDepth(v[0])} /></div>
        <label className="flex cursor-pointer items-center gap-2 rounded-full border bg-slate-50 px-3 py-2">
          <Switch checked={useResidual} onCheckedChange={setUseResidual} />
          <span className="text-sm font-bold">{useResidual ? "With skip" : "Without skip"}</span>
          <span className={`h-2 w-2 rounded-full ${useResidual ? "bg-emerald-500" : "bg-rose-400 animate-pulse"}`} />
        </label>
      </div>

      <div className="mt-4 rounded-xl border bg-white p-4">
        <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
          <span>Signal strength through layers</span>
          <span className={useResidual ? "text-emerald-600" : "text-rose-600"}>
            {useResidual ? "Retained" : "Vanishing!"}
          </span>
        </div>
        <div className="chart-box !h-[140px]">
          {vals.map((v, i) => (
            <div key={i} className="cbar-wrap">
              <div
                className="cbar"
                style={{
                  height: `${Math.max((v / maxVal) * 78, 2)}%`,
                  background: useResidual ? (i === 0 ? "#0f172a" : "#10b981") : (i === 0 ? "#0f172a" : "#f43f5e"),
                }}
              />
              <div className="cbar-label">{i === 0 ? "In" : i}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border bg-slate-50 p-2">
            <div className="font-mono text-sm font-extrabold">{vals[0].toFixed(2)}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Input</div>
          </div>
          <div className={`rounded-lg border p-2 ${useResidual ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
            <div className={`font-mono text-sm font-extrabold ${useResidual ? "text-emerald-700" : "text-rose-700"}`}>
              {vals[vals.length - 1].toFixed(3)}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">After {depth} layers</div>
          </div>
          <div className="rounded-lg border bg-slate-50 p-2">
            <div className="font-mono text-sm font-extrabold text-slate-900">
              {((vals[vals.length - 1] / vals[0]) * 100).toFixed(1)}%
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Retained</div>
          </div>
        </div>
        {!useResidual && (
          <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            Without skip: signal drops to <span className="font-bold">{finalWithout.toFixed(3)}</span>.
            With skip: stays at <span className="font-bold">{finalWith.toFixed(3)}</span>.
            Toggle back to see the rescue.
          </div>
        )}
      </div>
    </WidgetCard>
  )
}
