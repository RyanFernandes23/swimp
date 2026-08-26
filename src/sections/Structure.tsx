import { useState } from "react"
import Section from "@/components/Section"
import { Slider } from "@/components/ui/slider"

function StackVisual() {
  const [depth, setDepth] = useState(6)
  const layers = Array.from({ length: depth }, (_, i) => i + 1)

  return (
    <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Layers</span>
        <div className="flex-1 min-w-[180px]">
          <Slider min={2} max={12} step={1} value={[depth]} onValueChange={(v) => setDepth(v[0])} />
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">{depth}</span>
      </div>

      <div className="relative mx-auto max-w-[480px]">
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-sky-400 via-violet-400 to-pink-400 opacity-20" />

        <div className="flex flex-col gap-2 py-4">
          <div className="relative z-10 mx-auto rounded-xl border-2 border-slate-900 bg-slate-900 px-5 py-2.5 text-center text-xs font-extrabold uppercase tracking-widest text-white shadow-lg">
            Output: Context vectors
          </div>

          {[...layers].reverse().map((n) => {
            const isEarly = n <= Math.ceil(depth * 0.33)
            const isMiddle = n > Math.ceil(depth * 0.33) && n <= Math.ceil(depth * 0.66)
            const color = isEarly ? "#38bdf8" : isMiddle ? "#8b5cf6" : "#ec4899"
            const label = isEarly ? "Syntax" : isMiddle ? "Meaning" : "Reasoning"

            return (
              <div
                key={n}
                className="relative z-10 mx-auto w-full max-w-[420px] rounded-xl border bg-white p-3 shadow-sm"
                style={{ borderColor: color }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-tight text-slate-900">Layer {n}</span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white"
                    style={{ background: color }}
                  >
                    {label}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]">
                  <div className="rounded-lg border bg-sky-50 px-2 py-1.5 text-center font-semibold text-sky-800">
                    Multi-Head Attn
                  </div>
                  <div className="rounded-lg border bg-violet-50 px-2 py-1.5 text-center font-semibold text-violet-800">
                    Feed-Forward
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-1">
                  <span className="text-[9px] text-muted-foreground mr-1">heads:</span>
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((h) => (
                    <span
                      key={h}
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ background: `hsl(${h * 45}, 70%, 55%)` }}
                    />
                  ))}
                </div>
              </div>
            )
          })}

          <div className="relative z-10 mx-auto rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-2.5 text-center text-xs font-bold text-slate-600">
            Input: Token + Position vectors
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-lg border bg-sky-50 p-2">
            <span className="font-bold text-sky-700">Early</span>
            <div className="text-slate-600">word order, grammar</div>
          </div>
          <div className="rounded-lg border bg-violet-50 p-2">
            <span className="font-bold text-violet-700">Middle</span>
            <div className="text-slate-600">entities, meaning</div>
          </div>
          <div className="rounded-lg border bg-pink-50 p-2">
            <span className="font-bold text-pink-700">Deep</span>
            <div className="text-slate-600">reasoning, context</div>
          </div>
        </div>
      </div>

          <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
            Each layer contains <strong>multi-head attention</strong>, multiple attention heads running in parallel, each learning to track different relationships (syntax, coreference, position). Their outputs are combined before the feed-forward network. Modern LLMs use 24 to 48 layers.
          </p>
    </div>
  )
}

export default function Structure() {
  return (
    <>
      <Section id="stacking" step="11" kicker="Step 9: Going Deep" title="Stacking the Blocks">
        <div className="prose">
          <p>
            A single attention and FFN block is powerful, but shallow. Real models repeat it{" "}
            <strong>N times</strong>. Each layer operates on the output of the previous one,
            so the representation grows richer at every level.
          </p>
          <p>
            Crucially, each layer's "attention" is actually <strong>multi-head attention</strong>.
            Instead of one attention pattern, the model runs many heads in parallel (8, 16, 32, or more).
            Each head learns to track a different kind of relationship. One might watch for pronouns,
            another for word order, another for semantic similarity. Their outputs are concatenated
            and projected, giving the layer a rich, multi-perspective view of the sequence.
          </p>
        </div>
        <StackVisual />
      </Section>

      <Section id="encoder" step="12" kicker="Encoder" title="The Reader">
        <div className="prose">
          <p>
            The encoder is a stack of identical blocks. Each block:
          </p>
          <ol className="prose-list">
            <li>
              <strong>Multi-head self-attention</strong>. Every token attends to every other token.
            </li>
            <li>+ Residual connection and layer norm.</li>
            <li>
              <strong>Feed-forward network</strong>. Each token transformed independently.
            </li>
            <li>+ Residual connection and layer norm.</li>
          </ol>
          <p>
            Its output is a sequence of context-aware vectors, one per input token, that together
            form the <strong>encoder memory</strong>. Think of it like this: the input sentence
            ("je suis étudiant") goes in, and after passing through all the layers, each token has
            gathered context from every other token. The result is a set of "memory vectors"
            (<code>m1, m2, m3</code>) that encode not just each word's meaning, but its meaning
            <em>in the context of the whole sentence</em>.
          </p>
        </div>

        <div className="mt-4 rounded-xl border bg-slate-50 p-4">
          <div className="text-xs font-bold text-slate-700 mb-2">What is encoder memory?</div>
          <p className="text-xs leading-relaxed text-slate-600">
            After many layers of attention, each token's vector has "absorbed" information from all the
            other tokens. The final output vectors are called <strong>memory</strong> because they
            serve as a knowledge base that the decoder can <em>query</em> during cross-attention.
            When the decoder is generating "I am a student", it looks back at these memory vectors
            to figure out which source words are relevant at each step. The memory is the
            <span className="font-semibold"> only way information flows from encoder to decoder</span>.
          </p>
        </div>
      </Section>
    </>
  )
}
