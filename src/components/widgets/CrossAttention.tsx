import { useState } from "react"
import { Input } from "@/components/ui/input"
import WidgetCard from "@/components/WidgetCard"
import { CA_DK, CA_K, CA_Q, CA_V, softmax } from "@/data"

export default function CrossAttention() {
  const [qLabels, setQLabels] = useState(["The", "Cat"])
  const [kLabels, setKLabels] = useState(["Le", "Chat", "Noir"])

  const scores: number[][] = []
  const weights: number[][] = []
  for (let i = 0; i < CA_Q.length; i++) {
    const row = CA_K.map((k) => {
      const dot = CA_Q[i][0] * k[0] + CA_Q[i][1] * k[1]
      return dot / Math.sqrt(CA_DK)
    })
    scores.push(row)
    weights.push(softmax(row))
  }

  const outputs = weights.map((row) => {
    const out = [0, 0]
    row.forEach((w, j) => {
      out[0] += w * CA_V[j][0]
      out[1] += w * CA_V[j][1]
    })
    return out
  })

  const setQLabel = (i: number, v: string) => {
    const next = [...qLabels]
    next[i] = v
    setQLabels(next)
  }
  const setKLabel = (i: number, v: string) => {
    const next = [...kLabels]
    next[i] = v
    setKLabels(next)
  }

  return (
    <WidgetCard title="Cross-Attention: The Bridge" hint="Decoder asks, encoder answers">
      {/* Use-case explanation */}
      <div className="rounded-xl border-2 border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-relaxed">
        <div className="font-bold text-sky-900 mb-1">What is cross-attention used for?</div>
        <div className="text-sky-800">
          In a decoder-only block, self-attention lets tokens talk to each other <em>within</em> one sequence.
          But the decoder also needs to <span className="font-semibold">consult the input it is translating</span>.
          Cross-attention is that consultation. The decoder's current token poses a <span className="font-semibold">query</span> ("what am I trying to say next?"),
          and the encoder's memory supplies <span className="font-semibold">keys</span> ("what each source word means") and <span className="font-semibold">values</span> ("what each source word contains").
          The result is a context vector that pulls exactly the meaning needed from the source.
        </div>
      </div>

      {/* Bridge diagram */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 rounded-xl border bg-white px-4 py-3">
        <div className="flex flex-col items-center gap-1">
          <div className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-sky-700">Decoder</div>
            <div className="text-xs font-semibold text-sky-900">Target</div>
          </div>
          <div className="text-[10px] font-semibold text-sky-600">Q (queries)</div>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <div className="text-lg text-slate-400">&rarr;</div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">cross-attn</div>
          <div className="text-lg text-slate-400">&larr;</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="rounded-lg border-2 border-violet-400 bg-violet-50 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-violet-700">Encoder</div>
            <div className="text-xs font-semibold text-violet-900">Source</div>
          </div>
          <div className="flex gap-2 text-[10px] font-semibold">
            <span className="text-violet-600">K (keys)</span>
            <span className="text-emerald-600">V (values)</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <div className="text-lg text-slate-400">&rarr;</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-700">Output</div>
            <div className="text-xs font-semibold text-amber-900">Context</div>
          </div>
          <div className="text-[10px] font-semibold text-amber-600">weighted blend</div>
        </div>
      </div>

      {/* Three roles */}
      <div className="mt-3 grid grid-cols-3 gap-2 text-center font-semibold text-xs">
        <div className="rounded-lg border bg-white px-2 py-1.5">
          <div className="text-sky-700">Query</div>
          <div className="text-[10px] text-slate-500">from decoder</div>
        </div>
        <div className="rounded-lg border bg-white px-2 py-1.5">
          <div className="text-violet-700">Key</div>
          <div className="text-[10px] text-slate-500">from encoder</div>
        </div>
        <div className="rounded-lg border bg-white px-2 py-1.5">
          <div className="text-emerald-700">Value</div>
          <div className="text-[10px] text-slate-500">from encoder</div>
        </div>
      </div>

      {/* Interactive demo */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="panel">
          <h4 className="flex items-center gap-1.5">
            <span className="rounded-full bg-sky-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">A</span>
            Decoder — Queries
          </h4>
          <p className="mb-2 text-[10px] text-muted-foreground">Tokens being generated (target sequence)</p>
          <table className="tbl">
            <thead>
              <tr>
                <th>Token</th>
                <th>Vector</th>
              </tr>
            </thead>
            <tbody>
              {CA_Q.map((q, i) => (
                <tr key={i}>
                  <td className="w-[112px]">
                    <Input
                      name={`q-token-${i}`}
                      className="h-8 text-center font-mono text-xs bg-white"
                      value={qLabels[i]}
                      onChange={(e) => setQLabel(i, e.target.value)}
                    />
                  </td>
                  <td className="font-mono text-xs">[{q.join(", ")}]</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h4 className="mt-4 flex items-center gap-1.5">
            <span className="rounded-full bg-violet-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">B</span>
            Encoder — Keys & Values
          </h4>
          <p className="mb-2 text-[10px] text-muted-foreground">Source sequence memory</p>
          <table className="tbl">
            <thead>
              <tr>
                <th>Token</th>
                <th>Key</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {CA_K.map((_, i) => (
                <tr key={i}>
                  <td className="w-[92px]">
                    <Input
                      name={`k-token-${i}`}
                      className="h-8 text-center font-mono text-xs bg-white"
                      value={kLabels[i]}
                      onChange={(e) => setKLabel(i, e.target.value)}
                    />
                  </td>
                  <td className="font-mono text-xs">[{CA_K[i].join(", ")}]</td>
                  <td className="font-mono text-xs">[{CA_V[i].join(", ")}]</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h4>Step 1 & 2: Similarity & Softmax</h4>
          <div className="my-2 rounded-xl border bg-slate-50 px-3 py-2 font-mono text-[11px] font-semibold text-slate-700">
            Attention = Softmax( Q&middot;K<sup>T</sup> / &radic;d<sub>k</sub> )
          </div>
          <p className="mb-2 text-[10px] text-muted-foreground">How much each decoder word looks at each encoder word</p>
          <table className="tbl">
            <thead>
              <tr>
                <th className="w-[60px]">Q &backslash; K</th>
                {kLabels.map((k, j) => (
                  <th key={j}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weights.map((row, i) => (
                <tr key={i}>
                  <th className="text-xs">{qLabels[i]}</th>
                  {row.map((w, j) => (
                    <td
                      key={j}
                      className="font-bold"
                      style={{
                        background: `rgba(14,165,233, ${w})`,
                        color: w > 0.42 ? "#0f172a" : "#fff",
                      }}
                    >
                      {(w * 100).toFixed(1)}%
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h4>Step 3: Context Output</h4>
          <div className="my-2 rounded-xl border bg-slate-50 px-3 py-2 font-mono text-[11px] font-semibold text-slate-700">
            Output = Weights &times; V
          </div>
          <p className="mb-2 text-[10px] text-muted-foreground">Weighted blend of encoder values</p>
          <table className="tbl">
            <thead>
              <tr>
                <th>Decoder word</th>
                <th>Gets this context</th>
              </tr>
            </thead>
            <tbody>
              {outputs.map((out, i) => (
                <tr key={i}>
                  <td className="font-semibold">{qLabels[i]}</td>
                  <td className="font-mono text-xs">[{out[0].toFixed(2)}, {out[1].toFixed(2)}]</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why it matters */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-sky-700 mb-1">Why cross-attention matters</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            Without it, the decoder would generate tokens blindly. It would have no way to look back at the input it is translating.
            Cross-attention is the <span className="font-semibold text-slate-700">only path</span> through which encoder information reaches the output.
          </p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4">
          <h4 className="text-sm font-bold text-sky-700 mb-1">Real-world analogy</h4>
          <p className="text-sm leading-relaxed text-slate-600">
            Imagine a translator writing French (decoder) while glancing at an English source text (encoder).
            Each time they write a French word, they glance at the most relevant English words to decide what comes next.
            That glancing is cross-attention.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}
