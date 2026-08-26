import Section from "@/components/Section"
import FeedForward from "@/components/widgets/FeedForward"
import LayerNorm from "@/components/widgets/LayerNorm"
import { FFNEq, ResidualEq } from "@/components/MathEq"

export default function FeedForwardSection() {
  return (
    <>
      <Section id="feed-forward" step="08" kicker="Step 6: Thinking Per Token" title="Feed-Forward Network">
        <div className="prose">
          <p>
            Attention lets tokens <em>talk to each other</em>. The feed-forward network is where
            each token <em>thinks alone</em>. It's a two-layer MLP applied identically to every
            token's vector:
          </p>
        </div>

        <FFNEq />

        <div className="prose">
          <ul>
            <li>
              <strong>First layer</strong>. Expands to a wider space (for example, 4 times d_model) and applies a
              nonlinear activation (ReLU, GELU, or SwiGLU).
            </li>
            <li>
              <strong>Second layer</strong>. Projects back to d_model.
            </li>
            <li>
              It is where most of the model's <strong>parameters</strong> live (about two-thirds of them), and
              where much of the factual “knowledge” gets encoded.
            </li>
          </ul>
          <p>Drag the inputs and switch activations to watch the signal propagate.</p>
        </div>

        <FeedForward />
      </Section>

      <Section id="residual" step="09" kicker="Step 7: Stability" title="Residual Connections">
        <div className="prose">
          <p>
            The first trick is the <strong>skip</strong>: <code>y = x + Sublayer(x)</code>. If a layer
            is useless it learns <code>F(x) ~ 0</code> and just passes <code>x</code> through. Gradients
            get a highway. Even 96 layers can train.
          </p>
        </div>

        <ResidualEq />
      </Section>

      <Section id="layernorm" step="10" kicker="Step 8: Stability" title="Layer Normalization">
        <div className="prose">
          <p>
            The second trick <strong>re-centers</strong> every token vector to mean 0 and variance 1,
            then gently rescales with learnable <code>gamma</code> and shifts with <code>beta</code>. No
            exploding numbers, stable training.
          </p>
        </div>
        <LayerNorm />
      </Section>
    </>
  )
}