import Section from "@/components/Section"
import Attention from "@/components/widgets/Attention"
import MultiHead from "@/components/widgets/MultiHead"
import { AttentionEq, SoftmaxEq } from "@/components/MathEq"

export default function AttentionSection() {
  return (
    <>
      <Section id="attention" step="06" kicker="Step 4: The Core Idea" title="Self-Attention">
        <div className="prose">
          <p>
            Here is the heart of the Transformer. For every token, the model asks:{" "}
            <em>"Which other tokens are relevant to me right now, and how much?"</em> Each token
            produces three vectors:
          </p>
          <ul>
            <li>
              <strong>Query (Q)</strong>. "What am I looking for?"
            </li>
            <li>
              <strong>Key (K)</strong>. "What do I offer?"
            </li>
            <li>
              <strong>Value (V)</strong>. "What do I carry?"
            </li>
          </ul>
          <p>
            The attention score between two tokens is the dot product of its Query with the other's
            Key, divided by <code>&radic;d_k</code> (or scaled by <code>1/&radic;d_k</code>), then
            normalized by <code>softmax</code> so the weights of one token sum to 1. The output is
            the weighted sum of Values, a blend of context.
          </p>
          <p>
            That is how <code>it</code> resolves to <code>animal</code>, and how <code>bank</code>{" "}
            hears <code>river</code> or <code>money</code>. Click words below to watch the
            attention arcs redraw.
          </p>
        </div>

        <AttentionEq />
        <SoftmaxEq />

        <Attention />
      </Section>

      <Section id="multi-head" step="07" kicker="Step 5: Many Perspectives" title="Multi-Head Attention">
        <div className="prose">
          <p>
            One attention pattern is not enough. A sentence has pronouns, syntax, verb-object
            relations and position. Different jobs need different views. So the model runs{" "}
            <strong>h separate attention heads in parallel</strong>, each with its own Q/K/V
            projections, then concatenates and projects their outputs.
          </p>
          <p>
            Research has found heads that specialize. One tracks coreference, another links
            adjectives to nouns, another acts like a sliding window over nearby tokens. Inspect
            each head's weight matrix below.
          </p>
        </div>

        <MultiHead />
      </Section>
    </>
  )
}