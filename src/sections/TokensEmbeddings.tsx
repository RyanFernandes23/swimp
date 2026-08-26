import Section from "@/components/Section"
import Tokenizer from "@/components/widgets/Tokenizer"
import Embeddings from "@/components/widgets/Embeddings"
import { CosineSimEq } from "@/components/MathEq"

export default function TokensEmbeddings() {
  return (
    <>
      <Section id="tokens" step="03" kicker="Step 1: Input" title="Words Become Tokens">
        <div className="prose">
          <p>
            Models do not read characters or whole words. They read <strong>tokens</strong>,
            chunks of text from a fixed vocabulary produced by <em>Byte-Pair Encoding (BPE)</em>.
            Common words get their own token. Rare words break into smaller pieces.
          </p>
          <ul>
            <li>
              <strong>Spaces attach to words</strong>. <code> hello</code> and <code>hello</code>{" "}
              are different tokens. The space is baked in to save tokens.
            </li>
            <li>
              <strong>Numbers and emoji</strong>. A rocket emoji might be 2 to 4 tokens. Digit sequences split at
              unexpected places.
            </li>
            <li>
              <strong>Efficiency</strong>. Tokenizing is the first thing any LLM does, and it
              directly affects cost and speed (tokens are what you are billed for).
            </li>
          </ul>
          <p>
            Try it yourself. This widget runs a <em>real</em> BPE tokenizer (the same one GPT-4
            uses) entirely in your browser.
          </p>
        </div>

        <Tokenizer />
      </Section>

      <Section id="embeddings" step="04" kicker="Step 2: Meaning" title="Tokens Become Vectors">
        <div className="prose">
          <p>
            A token ID is just an index, meaningless on its own. The model looks each token up in
            a learned table and pulls out a <strong>dense vector</strong> (typically 768 to 4096
            numbers). These vectors are the <em>embeddings</em>, and their positions encode{" "}
            <strong>meaning</strong>. Words used similarly end up close together.
          </p>
          <p>
            Similarity is measured by the <strong>cosine of the angle</strong> between two vectors.
            And meaning is compositional. The famous example <code>king - man + woman ~ queen</code>{" "}
            really works with trained embeddings.
          </p>
        </div>

        <CosineSimEq />

        <Embeddings />
      </Section>
    </>
  )
}