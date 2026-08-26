import Section from "@/components/Section"
import PositionalEncoding from "@/components/widgets/PositionalEncoding"
import { PositionalEq } from "@/components/MathEq"

export default function Positional() {
  return (
    <Section id="positional" step="05" kicker="Step 3: Order" title="Injecting Position">
      <div className="prose">
        <p>
          Transformers process all tokens simultaneously. So nothing in the architecture itself
          knows the order. "Dog bites man" and "Man bites dog" would look identical. The fix is a
          <strong> positional encoding</strong>: a pattern of sine and cosine waves that is added to
          each token's embedding.
        </p>
        <ul>
          <li>
            <strong>Even dimensions</strong> use <code>sin</code>. <strong>Odd dimensions</strong> use{" "}
            <code>cos</code>.
          </li>
          <li>
            <strong>Low dimensions</strong> alternate fast (high frequency).{" "}
            <strong>High dimensions</strong> change slowly across long distances.
          </li>
          <li>
            Because of wave math, the model can learn <em>relative</em> distances between tokens,
            like "3 words to the left", regardless of sequence length.
          </li>
        </ul>
        <p>Play with the heatmap. Each column is one token's positional fingerprint.</p>
      </div>

      <PositionalEq />

      <PositionalEncoding />
    </Section>
  )
}