import Intro from "@/sections/Intro"
import TokensEmbeddings from "@/sections/TokensEmbeddings"
import Positional from "@/sections/Positional"
import AttentionSection from "@/sections/AttentionSection"
import FeedForwardSection from "@/sections/FeedForwardSection"
import Structure from "@/sections/Structure"
import Decoder from "@/sections/Decoder"
import CompleteFlow from "@/sections/CompleteFlow"
import Closing from "@/sections/Closing"

export default function TransformerPost() {
  return (
    <article>
      <Intro />
      <TokensEmbeddings />
      <Positional />
      <AttentionSection />
      <FeedForwardSection />
      <Structure />
      <Decoder />
      <CompleteFlow />
      <Closing />
    </article>
  )
}