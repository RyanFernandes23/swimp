import Section from "@/components/Section"

export default function Intro() {
  return (
    <>
      <Section id="intro" kicker="Introduction" title="The Model That Changed Everything">
        <div className="prose">
          <p className="lead">
            In 2017, a team at Google Brain published a paper titled <em>"Attention Is All You Need"</em>.
            It introduced a new architecture called the <strong>Transformer</strong> that would go on to
            power ChatGPT, Claude, Gemini, Midjourney, and nearly every major AI system today.
          </p>
          <p>
            Before Transformers, language models read words one at a time, like a person reading a book
            through a straw. The Transformer changed this. It reads <em>all words at once</em>, and for
            every word, it asks: <strong>"Which other words in this sentence matter to me?"</strong> That
            question, answered billions of times, is what we call <strong>attention</strong>.
          </p>
          <p>
            This guide is a <strong>hands-on walkthrough</strong> of the Transformer architecture. You will not
            just read about attention, embeddings, or positional encoding. You will <em>interact</em> with them.
            Each section has a live widget where you can tweak inputs and watch the math respond in real time.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border-2 border-sky-200 bg-sky-50 p-4">
            <h4 className="text-sm font-bold text-sky-800 mb-1">What you will learn</h4>
            <p className="text-sm leading-relaxed text-sky-700">
              How tokens become vectors, how attention blends meaning, how FFNs store knowledge, and how
              residuals keep deep networks stable.
            </p>
          </div>
          <div className="rounded-xl border-2 border-violet-200 bg-violet-50 p-4">
            <h4 className="text-sm font-bold text-violet-800 mb-1">What makes it special</h4>
            <p className="text-sm leading-relaxed text-violet-700">
              Parallel processing with all words at once, direct long-range connections with no fading memory,
              and a simple repeating block structure that scales to billions of parameters.
            </p>
          </div>
          <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4">
            <h4 className="text-sm font-bold text-emerald-800 mb-1">What you can do with it</h4>
            <p className="text-sm leading-relaxed text-emerald-700">
              Translation, summarization, code generation, image synthesis, and reasoning. The same architecture
              handles all of them, just trained on different data.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border-2 border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <div>
              <h4 className="text-sm font-bold text-amber-800 mb-1">How to use this guide</h4>
              <p className="text-sm leading-relaxed text-amber-700">
                Start at the top and work your way down. Each section builds on the previous one.
                Do not skip the interactive widgets. They are designed so you can experiment: change a word,
                drag a slider, toggle a switch, and see what happens. Understanding comes from playing.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="big-picture" kicker="The Big Picture" title="What is a Transformer?">
        <div className="prose">
          <p className="lead">
            A Transformer is a neural network that converts one sequence into another, all while
            keeping track of how every piece relates to every other piece.
          </p>
          <p>
            When ChatGPT replies to you, it isn't looking up answers. It is running a Transformer
            that, step by step, predicts the most likely <strong>next token</strong>. When DeepL
            translates a sentence, a Transformer reads the source language on one side and writes
            the target language on the other. Same engine, different jobs.
          </p>
        </div>

        <div className="prose">
          <p>
            We will dismantle this single model into its components: tokens, embeddings,
            positional encoding, attention, feed-forward networks, residuals and normalization.
            Then we will snap it all back together. Every piece gets an <em>interactive demo</em> so
            you can feel it work, not just read about it.
          </p>
        </div>
      </Section>

      <Section id="why" step="01" kicker="Motivation" title="Why Transformers?">
        <div className="prose">
          <p>
            Before Transformers (2017), sequence models were dominated by <strong>RNNs</strong>{" "}
            and <strong>LSTMs</strong>. They worked, but they had two painful limitations that the
            Transformer simply erased.
          </p>
        </div>

        <div className="why-anim">
          <div className="lane seq">
            <div className="lane-title">
              RNN / LSTM <span className="pill slow">Sequential</span>
            </div>
            <div className="lane-words">
              <span className="wchip">je</span>
              <span className="wchip">suis</span>
              <span className="wchip">étudiant</span>
            </div>
            <div className="lane-note">
              Words must be processed one at a time. Word 3 waits for word 2, which waits for word
              1. Slow to train, slow to run, and context fades over long distances.
            </div>
          </div>

          <div className="lane par">
            <div className="lane-title">
              Transformer <span className="pill fast">Parallel</span>
            </div>
            <div className="lane-words">
              <span className="wchip">je</span>
              <span className="wchip">suis</span>
              <span className="wchip">étudiant</span>
            </div>
            <div className="lane-note">
              All words are processed at once. Each token looks directly at every other token via
              attention, no matter how far apart they are.
            </div>
          </div>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Parallel training</strong>. GPUs shine when work happens simultaneously.
              Whole sentences move through the network in one shot.
            </li>
            <li>
              <strong>Direct long-range connections</strong>. An RNN needs many steps for word 1
              to influence word 100. Attention is a single hop.
            </li>
            <li>
              <strong>No vanishing gradient</strong>. Information never has to survive a long
              chain of multiplications to reach its target.
            </li>
          </ul>
          <div className="callout">
            <p>
              The paper that introduced this was simply titled <em>"Attention Is All You Need"</em>{" "}
              (Vaswani et al., 2017). The name is a promise: you do not need recurrence. Attention
              is enough.
            </p>
          </div>
        </div>
      </Section>

      <Section id="two-halves" step="02" kicker="Architecture" title="Two Halves of One Brain">
        <div className="prose">
          <p>
            The Transformer is split into two cooperating halves.
          </p>
          <ul>
            <li>
              <strong>Encoder</strong>. Reads the entire input sequence and builds a rich,
              context-aware representation of it (the "memory").
            </li>
            <li>
              <strong>Decoder</strong>. Generates the output sequence token by token, peeking at
              the encoder's memory whenever it needs to (the "writer").
            </li>
          </ul>
          <p>
            Both halves are built from the <strong>same stack of blocks</strong>: a multi-head
            self-attention layer, a feed-forward network, and a residual + normalization wrapping
            each. That stack is the entire recipe, repeated N times (typically 6 to 48).
          </p>
          <p>
            From here on, we dissect that single block layer by layer, starting with how words
            become numbers.
          </p>
          <p>
            From here on, we dissect that single block layer by layer — starting with how words
            become numbers.
          </p>
        </div>
      </Section>
    </>
  )
}