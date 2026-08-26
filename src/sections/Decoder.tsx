import Section from "@/components/Section"
import CrossAttention from "@/components/widgets/CrossAttention"

export default function Decoder() {
  return (
    <Section id="decoder" step="13" kicker="Decoder" title="The Writer">
      <div className="prose">
        <p>
          The decoder generates the output token by token. Its blocks mirror the encoder's but add
          one crucial ingredient:
        </p>
        <ul>
          <li>
            <strong>Masked self-attention</strong>. Each output position can only look at the
            tokens <em>already generated</em>. It never peeks at the future (that would be
            cheating on the exam).
          </li>
          <li>
            <strong>Cross-attention</strong>. The decoder's queries are matched against the{" "}
            <strong>encoder's keys and values</strong>. This is the bridge between the two halves.
            The writer pulls the meaning it needs from the reader's memory.
          </li>
          <li>
            <strong>Feed-forward + residuals + layer norm</strong>. Same as the encoder.
          </li>
        </ul>
        <p>
          Cross-attention is why a French-to-English model knows which English words to produce
          after reading the French. The demo below shows queries from the target matching keys and
          values from the source.
        </p>
      </div>

      <CrossAttention />
    </Section>
  )
}