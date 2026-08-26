import { useState } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import WidgetCard from "@/components/WidgetCard"
import { FLOW_STEPS } from "@/data"

export default function FlowStepper() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(false)
  const s = FLOW_STEPS[step]
  const total = FLOW_STEPS.length

  const go = (i: number) => setStep(Math.max(0, Math.min(total - 1, i)))

  const handlePlay = () => {
    if (auto) return
    setAuto(true)
    let cur = step
    const id = setInterval(() => {
      cur += 1
      if (cur >= total) { clearInterval(id); setAuto(false); return }
      setStep(cur)
    }, 1500)
  }

  return (
    <WidgetCard title="The Full Pipeline" hint="8 steps from input to output">
      <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
            France to English translation
          </span>
          <Button size="sm" variant="outline" className="h-7 rounded-full text-xs" onClick={handlePlay} disabled={auto}>
            <Play size={12} /> {auto ? "Playing..." : "Auto-play"}
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-3">
          {FLOW_STEPS.map((fs, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`rounded-lg border px-3 py-2 text-center transition-all ${
                i === step
                  ? "border-slate-900 bg-slate-900 text-white shadow-md"
                  : i < step
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              <span className="block text-[10px] font-bold">{i + 1}/{total}</span>
              <span className="block text-[11px] font-semibold">{fs.title}</span>
            </button>
          ))}
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full bg-slate-900 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
      </div>

      <div className="mt-4 rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-900 text-sm font-extrabold text-white">
            {step + 1}
          </span>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-slate-900">{s.title}</div>
            <div className="mt-1 text-sm leading-relaxed text-slate-600">{s.desc}</div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border bg-slate-50 p-4">
          <div className="mb-2 text-center text-[11px] font-bold uppercase tracking-widest text-slate-500">
            What exists at this stage
          </div>
          <div className="flex flex-col gap-3">
            {s.rows.map((row, r) => (
              <div key={r} className="rounded-xl border bg-white p-3">
                <div className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-500">
                  {row.label}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  {row.chips.map((c, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-bold shadow-sm ${
                        c.kind === "in"
                          ? "border-sky-200 bg-sky-50 text-sky-800"
                          : c.kind === "ctx"
                            ? "border-violet-200 bg-violet-50 text-violet-800"
                            : c.kind === "out"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                              : "border-amber-200 bg-amber-100 text-amber-900"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          c.kind === "in"
                            ? "bg-sky-500"
                            : c.kind === "ctx"
                              ? "bg-violet-500"
                              : c.kind === "out"
                                ? "bg-emerald-500"
                                : "bg-amber-500"
                        }`}
                      />
                      {c.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 text-center text-xs font-semibold text-slate-500">
            {step === 0 && "French words enter the model"}
            {step === 1 && "Words become numbers with position info"}
            {step === 2 && "Each word gathers context from all others"}
            {step === 3 && "Each word processes independently"}
            {step === 4 && "Sentence becomes a memory to query"}
            {step === 5 && "Decoder starts and asks questions to the memory"}
            {step === 6 && "Scores become probabilities, pick next word"}
            {step === 7 && "Chosen word feeds back, repeat until done"}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-lg border bg-sky-50 p-2">
            <div className="font-bold text-sky-700">Encoder</div>
            <div className="text-slate-600">steps 1 to 4</div>
          </div>
          <div className="rounded-lg border bg-violet-50 p-2">
            <div className="font-bold text-violet-700">Bridge</div>
            <div className="text-slate-600">step 5</div>
          </div>
          <div className="rounded-lg border bg-emerald-50 p-2">
            <div className="font-bold text-emerald-700">Decoder</div>
            <div className="text-slate-600">steps 5 to 7</div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border bg-slate-50 p-3">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          Notation guide
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-[11px]">
          <div><span className="font-mono font-bold text-sky-700">e(je)</span> <span className="text-slate-500">= embedding vector of word "je"</span></div>
          <div><span className="font-mono font-bold text-violet-700">PE(0)</span> <span className="text-slate-500">= positional encoding for position 0</span></div>
          <div><span className="font-mono font-bold text-violet-700">z(je)</span> <span className="text-slate-500">= context vector after self-attention</span></div>
          <div><span className="font-mono font-bold text-emerald-700">f(je)</span> <span className="text-slate-500">= output after feed-forward network</span></div>
          <div><span className="font-mono font-bold text-sky-700">m1, m2, m3</span> <span className="text-slate-500">= encoder memory vectors (final layer)</span></div>
          <div><span className="font-mono font-bold text-amber-700">&lt;START&gt;</span> <span className="text-slate-500">= token that begins decoding</span></div>
        </div>
      </div>

      <div className="stepper-nav mt-4">
        <Button variant="outline" size="sm" onClick={() => go(step - 1)} disabled={step === 0} className="min-w-[106px] rounded-full">
          <ChevronLeft size={14} /> Previous
        </Button>
        <span className="rounded-full border bg-slate-50 px-3 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
          {step + 1} / {total}
        </span>
        <Button size="sm" onClick={() => go(step + 1)} disabled={step === total - 1} className="min-w-[106px] rounded-full">
          Next <ChevronRight size={14} />
        </Button>
      </div>
    </WidgetCard>
  )
}
