import Section from "@/components/Section"
import FlowStepper from "@/components/widgets/FlowStepper"
import NextToken from "@/components/widgets/NextToken"

export default function CompleteFlow() {
  return (
    <>
      <Section id="complete-flow" step="14" kicker="Putting It Together" title="The Full Pipeline">
        <div className="prose">
          <p>
            Now that every piece is familiar, here is the whole journey in one stepper. Tokenize,
            embed, add position, self-attend, feed-forward, repeat, cross-attend, and
            predict. Step through it slowly. This is the entire Transformer in eight moves.
          </p>
        </div>

        <FlowStepper />
      </Section>

      <Section id="next-token" step="15" kicker="The Output" title="Predicting the Next Token">
        <div className="prose">
          <p>
            The decoder's final hidden state passes through a linear layer that scores{" "}
            <em>every word in the vocabulary</em>. Then a softmax turns those scores into
            probabilities. The model picks (greedily, by beam search, or by sampling) and that
            token joins the output.
          </p>
          <p>
            Then the whole thing loops. The new token becomes part of the input, and the decoder
            predicts again. Every word ChatGPT writes is born from this one repeated act.
          </p>
        </div>

        <NextToken />
      </Section>
    </>
  )
}