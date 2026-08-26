import { useState } from "react"
import Section from "@/components/Section"

interface Variant {
  id: string
  name: string
  ex: string
  blocks: ("enc" | "dec")[]
  desc: string
}

const VARIANTS: Variant[] = [
  {
    id: "encdec",
    name: "Encoder-Decoder",
    ex: "T5 · BART",
    blocks: ["enc", "dec"],
    desc: "The full architecture. Reads a whole input, then generates an output token by token. Ideal for translation, summarization, and anything mapping one sequence to another.",
  },
  {
    id: "enc",
    name: "Encoder-Only",
    ex: "BERT · RoBERTa",
    blocks: ["enc"],
    desc: "Bidirectional reader with no writer. Perfect for understanding tasks: classification, search, sentence similarity. BERT reads every token with full context both ways.",
  },
  {
    id: "dec",
    name: "Decoder-Only",
    ex: "GPT · Claude · Gemini",
    blocks: ["dec"],
    desc: "A writer with no reader. It predicts the next token from everything it has written so far, the recipe behind every modern chat LLM. Autoregressive by design.",
  },
]

const VAR_DIAGRAM = [
  { key: "enc", label: "ENC" },
  { key: "dec", label: "DEC" },
]

function Variants() {
  const [active, setActive] = useState(0)
  const v = VARIANTS[active]

  return (
    <div className="mt-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {VARIANTS.map((x, i) => (
          <div
            key={x.id}
            className={`var-card${i === active ? " active" : ""}`}
            onClick={() => setActive(i)}
          >
            <div className="vc-name">
              {x.name} <span className="ex">· {x.ex}</span>
            </div>
            <div className="var-diagram">
              {VAR_DIAGRAM.map((b) => (
                <div key={b.key}>
                  <div
                    className={`vblk ${b.key}${x.blocks.includes(b.key as "enc" | "dec") ? " on" : ""}`}
                  >
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
            <p>{x.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Active family: <strong>{v.name}</strong> — {v.ex}
      </p>
    </div>
  )
}

const POW_STATS = [
  { n: "175B+", t: "Parameters", d: "GPT-3-scale models have more weights than stars in the Milky Way (about 100B)." },
  { n: "8x", t: "Attention Heads", d: "Typical transformer uses 8 to 128 parallel heads per layer." },
  { n: "4x", t: "FFN Expansion", d: "The hidden layer is about 4 times the model dimension." },
  { n: "1M+", t: "Context Window", d: "Modern LLMs can attend across a million tokens." },
]

export default function Closing() {
  return (
    <>
      <Section id="variants" step="16" kicker="Beyond the Paper" title="Family of Transformers">
        <div className="prose">
          <p>
            Not every transformer keeps both halves. The family tree split into three flavors,
            each tuned for a different job. Click a card to see which blocks are active.
          </p>
        </div>

        <Variants />
      </Section>

      <Section id="power" kicker="Scale" title="Why It Matters">
        <div className="prose">
          <p>
            The Transformer's simple recipe (attention plus feed-forward, stacked and normalized)
            scaled far beyond what anyone expected in 2017. Those numbers now look like this:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POW_STATS.map((s) => (
            <div key={s.t} className="pow-stat">
              <div className="n">{s.n}</div>
              <div className="t">{s.t}</div>
              <div className="d">{s.d}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="summary" kicker="Recap" title="The Whole Story in 60 Seconds">
        <div className="prose">
          <p>
            Here is the entire Transformer in one breath:
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { n: "01", t: "Tokenize", p: "Text becomes a sequence of subword tokens from a fixed vocabulary (BPE)." },
            { n: "02", t: "Embed + Position", p: "Each token becomes a vector. Sine and cosine waves add order." },
            { n: "03", t: "Self-Attention", p: "Tokens attend to every other token, weighted by Query-Key similarity." },
            { n: "04", t: "Multi-Head", p: "Many parallel attention patterns capture different linguistic jobs." },
            { n: "05", t: "Feed-Forward", p: "Each token thinks independently through a wide nonlinear MLP." },
            { n: "06", t: "Residual + Norm", p: "Skip connections and layer norm keep deep stacks stable." },
            { n: "07", t: "Encoder to Decoder", p: "The reader builds memory. The writer cross-attends to it." },
            { n: "08", t: "Next-Token Loop", p: "Softmax picks the next token. The loop repeats until the end." },
          ].map((c) => (
            <div key={c.n} className="summary-card">
              <div className="n">{c.n}</div>
              <h4>{c.t}</h4>
              <p>{c.p}</p>
            </div>
          ))}
        </div>

        <div className="callout" style={{ marginTop: "1.6rem" }}>
          <p>
            You have now decoded the Transformer. It is an attention-driven machine that reads with the
            encoder, writes with the decoder, and predicts one token at a time. Everything from
            ChatGPT to Gemini is this same recipe, scaled up and polished.
          </p>
        </div>
      </Section>

      <Section id="thank-you" kicker="End" title="Thank You for Reading">
        <div className="prose">
          <p className="lead">
            You made it to the end. That is the whole Transformer, from raw text to predicted tokens.
          </p>
          <p>
            If this guide helped you understand attention, embeddings, or why residuals matters, consider
            sharing it with someone else who is curious about how AI actually works under the hood.
            The best way to learn is to teach.
          </p>
          <p>
            The Transformer architecture continues to evolve. Mixture of Experts, sparse attention,
            linear transformers, and more are pushing the boundaries of what is possible. But they all
            build on the foundations you just explored.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
          <h3 className="text-xl font-bold text-emerald-800 mb-2">Built with curiosity</h3>
          <p className="text-sm text-emerald-700 max-w-xl mx-auto leading-relaxed">
            This interactive guide was designed to make the Transformer architecture tangible.
            Every widget is open for you to poke, tweak, and break. Go back, play with the demos,
            and see what happens when you change the inputs. That is where real understanding lives.
          </p>
        </div>

        <div className="mt-5 text-center">
          <p className="text-xs text-muted-foreground">
            2026. Decoding the Transformer Architecture. An Interactive Guide.
          </p>
        </div>

        {/* Contact section */}
        <div className="mt-6 rounded-2xl border-2 border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-800 text-center mb-4">Connect with the Author</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:ryanferds23@gmail.com"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-all"
            >
              <svg className="h-5 w-5 text-slate-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span>ryanferds23@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ryan-fernandes-294136231/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#0077b5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>Ryan Fernandes</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}