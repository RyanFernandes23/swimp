export function softmax(arr: number[]): number[] {
  const max = Math.max(...arr)
  const exps = arr.map((x) => Math.exp(x - max))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map((x) => x / sum)
}

export function cosSim(a: number[], b: number[]): number {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

/* ----------------------------- navigation ----------------------------- */

export const NAV = [
  { id: "big-picture", label: "Big Picture" },
  { id: "why", label: "Why" },
  { id: "two-halves", label: "Two Halves" },
  { id: "tokens", label: "Tokens" },
  { id: "embeddings", label: "Embeddings" },
  { id: "positional", label: "Positional" },
  { id: "attention", label: "Attention" },
  { id: "multi-head", label: "Multi-Head" },
  { id: "feed-forward", label: "Feed-Forward" },
  { id: "residual", label: "Residual" },
  { id: "stacking", label: "Stacking" },
  { id: "encoder", label: "Encoder" },
  { id: "decoder", label: "Decoder" },
  { id: "complete-flow", label: "Full Flow" },
  { id: "next-token", label: "Next Token" },
  { id: "variants", label: "Variants" },
  { id: "power", label: "Power" },
  { id: "summary", label: "Summary" },
]

/* ----------------------------- tokenizer ----------------------------- */

export const TOKEN_MODELS = [
  { value: "cl100k_base", label: "GPT-4 / GPT-3.5 (cl100k_base)" },
  { value: "o200k_base", label: "GPT-4o (o200k_base)" },
  { value: "gpt2", label: "GPT-2 / GPT-3 (gpt2)" },
]

export const TOKEN_PRESETS: Record<string, string> = {
  hello:
    "Tokenization is the secret sauce behind modern LLMs! Spaces like \" hello\" are included directly inside tokens.",
  code:
    "def calculate_fibonacci(n):\n    if n <= 1:\n        return n\n    return calculate_fibonacci(n-1) + calculate_fibonacci(n-2)",
  emoji: "1234567890 🚀 Artificial Intelligence & Tokenization",
}

export const TIKTOKEN_URL =
  "https://cdn.jsdelivr.net/npm/js-tiktoken@1.0.12/+esm"

export interface TiktokenEncoder {
  encode(text: string): number[]
  decode(tokens: number[]): string
}

/* ----------------------------- embeddings ----------------------------- */

export interface EmbeddingWord {
  vec: number[]
  x: number
  y: number
  cat: string
  color: string
}

// 6 semantic dims: [Royalty/Power, Gender (M->F), Animal, Food, Tech, Geography]
export const EMBEDDINGS: Record<string, EmbeddingWord> = {
  King:     { vec: [0.92,  0.85, 0.05, 0.01, 0.02, 0.10], x: 120, y: 100, cat: "royalty", color: "#f43f5e" },
  Queen:    { vec: [0.94, -0.88, 0.04, 0.01, 0.02, 0.10], x: 160, y: 140, cat: "royalty", color: "#f43f5e" },
  Prince:   { vec: [0.75,  0.70, 0.05, 0.01, 0.01, 0.08], x: 100, y: 150, cat: "royalty", color: "#f43f5e" },
  Princess: { vec: [0.78, -0.72, 0.05, 0.01, 0.01, 0.08], x: 140, y: 180, cat: "royalty", color: "#f43f5e" },
  Man:      { vec: [0.10,  0.90, 0.10, 0.02, 0.05, 0.05], x: 80,  y: 240, cat: "royalty", color: "#f43f5e" },
  Woman:    { vec: [0.12, -0.92, 0.10, 0.02, 0.05, 0.05], x: 130, y: 270, cat: "royalty", color: "#f43f5e" },

  Dog:      { vec: [0.01,  0.10, 0.95, 0.05, 0.01, 0.02], x: 380, y: 80,  cat: "animals", color: "#10b981" },
  Puppy:    { vec: [0.01,  0.10, 0.88, 0.05, 0.01, 0.02], x: 420, y: 110, cat: "animals", color: "#10b981" },
  Cat:      { vec: [0.01, -0.10, 0.94, 0.05, 0.01, 0.02], x: 450, y: 70,  cat: "animals", color: "#10b981" },
  Kitten:   { vec: [0.01, -0.10, 0.86, 0.05, 0.01, 0.02], x: 490, y: 100, cat: "animals", color: "#10b981" },

  Computer: { vec: [0.02,  0.00, 0.01, 0.01, 0.96, 0.05], x: 520, y: 280, cat: "tech",    color: "#8b5cf6" },
  Software: { vec: [0.01,  0.00, 0.01, 0.01, 0.92, 0.05], x: 560, y: 310, cat: "tech",    color: "#8b5cf6" },
  Algorithm:{ vec: [0.01,  0.00, 0.01, 0.01, 0.89, 0.02], x: 490, y: 340, cat: "tech",    color: "#8b5cf6" },
  Code:     { vec: [0.01,  0.00, 0.01, 0.01, 0.94, 0.02], x: 540, y: 360, cat: "tech",    color: "#8b5cf6" },

  Apple:    { vec: [0.01,  0.00, 0.05, 0.95, 0.05, 0.02], x: 280, y: 300, cat: "food",    color: "#f59e0b" },
  Banana:   { vec: [0.01,  0.00, 0.05, 0.92, 0.01, 0.02], x: 240, y: 330, cat: "food",    color: "#f59e0b" },
  Pizza:    { vec: [0.01,  0.00, 0.02, 0.96, 0.01, 0.08], x: 310, y: 350, cat: "food",    color: "#f59e0b" },
  Burger:   { vec: [0.01,  0.00, 0.02, 0.94, 0.01, 0.08], x: 270, y: 370, cat: "food",    color: "#f59e0b" },

  Paris:    { vec: [0.08,  0.00, 0.01, 0.05, 0.02, 0.95], x: 120, y: 330, cat: "places",  color: "#06b6d4" },
  France:   { vec: [0.10,  0.00, 0.01, 0.05, 0.02, 0.98], x: 90,  y: 360, cat: "places",  color: "#06b6d4" },
  Tokyo:    { vec: [0.08,  0.00, 0.01, 0.05, 0.02, 0.93], x: 180, y: 340, cat: "places",  color: "#06b6d4" },
  Japan:    { vec: [0.10,  0.00, 0.01, 0.05, 0.02, 0.97], x: 150, y: 370, cat: "places",  color: "#06b6d4" },
}

export const EMBED_CATS: Record<string, { label: string; color: string }> = {
  royalty: { label: "Royalty", color: "#f43f5e" },
  animals: { label: "Animals", color: "#10b981" },
  tech:    { label: "Technology", color: "#8b5cf6" },
  food:    { label: "Food", color: "#f59e0b" },
  places:  { label: "Geography", color: "#06b6d4" },
}

export const ANALOGIES = [
  { id: "royalty", label: "King − Man + Woman = Queen", a: "King", b: "Queen" },
  { id: "geography", label: "Paris − France + Japan = Tokyo", a: "Paris", b: "Tokyo" },
  { id: "animals", label: "Dog − Puppy + Kitten = Cat", a: "Dog", b: "Cat" },
]

/* ----------------------------- attention ----------------------------- */

export interface AttentionPreset {
  id: string
  label: string
  words: string[]
  focusIndex: number
  weights: Record<number, number[]>
}

export const ATTENTION_PRESETS: AttentionPreset[] = [
  {
    id: "pronoun1",
    label: "Pronoun Ref 1: 'it' = animal",
    words: ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "tired."],
    focusIndex: 7,
    weights: {
      7: [0.01, 0.62, 0.02, 0.03, 0.01, 0.05, 0.02, 0.05, 0.02, 0.02, 0.15],
    },
  },
  {
    id: "pronoun2",
    label: "Pronoun Ref 2: 'it' = street",
    words: ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "wide."],
    focusIndex: 7,
    weights: {
      7: [0.01, 0.06, 0.02, 0.03, 0.02, 0.58, 0.02, 0.05, 0.02, 0.02, 0.17],
    },
  },
  {
    id: "ambiguity1",
    label: "Word Meaning 1: River 'bank'",
    words: ["The", "river", "bank", "was", "flooded", "with", "water."],
    focusIndex: 2,
    weights: {
      2: [0.02, 0.52, 0.08, 0.02, 0.12, 0.02, 0.22],
    },
  },
  {
    id: "ambiguity2",
    label: "Word Meaning 2: Financial 'bank'",
    words: ["She", "deposited", "her", "money", "in", "the", "bank."],
    focusIndex: 6,
    weights: {
      6: [0.02, 0.38, 0.03, 0.45, 0.02, 0.02, 0.08],
    },
  },
]

/* ----------------------------- multi-head ----------------------------- */

export const MH_TOKENS = ["The", "animal", "didn't", "cross", "street", "because", "it", "was", "tired"]

export interface MHHead {
  name: string
  desc: string
  weights: number[][]
}

export const MH_HEADS: MHHead[] = [
  {
    name: "Pronoun Coreference",
    desc: "Head 1 focuses on long-range coreference resolution, strongly connecting 'it' to 'animal'.",
    weights: [
      [0.70, 0.10, 0.05, 0.05, 0.02, 0.02, 0.02, 0.02, 0.02],
      [0.05, 0.80, 0.03, 0.03, 0.03, 0.02, 0.02, 0.01, 0.01],
      [0.02, 0.05, 0.70, 0.15, 0.02, 0.02, 0.02, 0.01, 0.01],
      [0.02, 0.10, 0.05, 0.65, 0.12, 0.02, 0.02, 0.01, 0.01],
      [0.05, 0.05, 0.02, 0.10, 0.70, 0.02, 0.02, 0.02, 0.02],
      [0.02, 0.02, 0.02, 0.05, 0.02, 0.75, 0.05, 0.05, 0.02],
      [0.01, 0.78, 0.01, 0.02, 0.01, 0.02, 0.10, 0.03, 0.02],
      [0.02, 0.02, 0.02, 0.02, 0.02, 0.05, 0.10, 0.70, 0.05],
      [0.02, 0.35, 0.02, 0.02, 0.02, 0.02, 0.05, 0.10, 0.40],
    ],
  },
  {
    name: "Syntactic Modifiers",
    desc: "Head 2 links articles and modifiers to their governing nouns (for example, 'The' to 'animal').",
    weights: [
      [0.10, 0.85, 0.01, 0.01, 0.01, 0.00, 0.00, 0.01, 0.01],
      [0.10, 0.70, 0.05, 0.05, 0.05, 0.01, 0.01, 0.01, 0.02],
      [0.01, 0.05, 0.80, 0.10, 0.02, 0.01, 0.00, 0.00, 0.01],
      [0.01, 0.05, 0.10, 0.75, 0.05, 0.02, 0.01, 0.00, 0.01],
      [0.02, 0.05, 0.02, 0.20, 0.65, 0.02, 0.02, 0.01, 0.01],
      [0.01, 0.01, 0.02, 0.05, 0.01, 0.80, 0.05, 0.03, 0.02],
      [0.01, 0.05, 0.01, 0.01, 0.01, 0.10, 0.75, 0.04, 0.02],
      [0.01, 0.01, 0.01, 0.01, 0.01, 0.02, 0.10, 0.80, 0.03],
      [0.01, 0.10, 0.01, 0.01, 0.01, 0.02, 0.05, 0.10, 0.70],
    ],
  },
  {
    name: "Verb-Object Relations",
    desc: "Head 3 focuses on predicate-argument structures. For example, 'cross' attends heavily to 'street'.",
    weights: [
      [0.80, 0.10, 0.02, 0.04, 0.02, 0.01, 0.00, 0.00, 0.01],
      [0.10, 0.70, 0.05, 0.10, 0.02, 0.01, 0.01, 0.00, 0.01],
      [0.02, 0.05, 0.60, 0.25, 0.05, 0.01, 0.01, 0.00, 0.01],
      [0.02, 0.08, 0.10, 0.15, 0.60, 0.02, 0.01, 0.01, 0.01],
      [0.02, 0.02, 0.02, 0.30, 0.60, 0.02, 0.01, 0.00, 0.01],
      [0.01, 0.01, 0.02, 0.10, 0.05, 0.70, 0.05, 0.04, 0.02],
      [0.01, 0.10, 0.01, 0.02, 0.01, 0.05, 0.70, 0.08, 0.02],
      [0.01, 0.01, 0.01, 0.02, 0.01, 0.02, 0.10, 0.70, 0.13],
      [0.01, 0.15, 0.01, 0.02, 0.01, 0.02, 0.05, 0.15, 0.59],
    ],
  },
  {
    name: "Local Positional Context",
    desc: "Head 4 acts as a local sliding window, attending primarily to adjacent neighbor tokens.",
    weights: [
      [0.60, 0.35, 0.03, 0.01, 0.00, 0.00, 0.00, 0.00, 0.01],
      [0.25, 0.50, 0.20, 0.03, 0.01, 0.00, 0.00, 0.00, 0.01],
      [0.02, 0.25, 0.45, 0.25, 0.02, 0.00, 0.00, 0.00, 0.01],
      [0.00, 0.02, 0.25, 0.45, 0.25, 0.02, 0.00, 0.00, 0.01],
      [0.00, 0.00, 0.02, 0.25, 0.45, 0.25, 0.02, 0.00, 0.01],
      [0.00, 0.00, 0.00, 0.02, 0.25, 0.45, 0.25, 0.02, 0.01],
      [0.00, 0.00, 0.00, 0.00, 0.02, 0.25, 0.45, 0.25, 0.03],
      [0.00, 0.00, 0.00, 0.00, 0.00, 0.02, 0.25, 0.45, 0.28],
      [0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.03, 0.35, 0.62],
    ],
  },
]

/* ----------------------------- feed-forward ----------------------------- */

export const FFN_W1 = [
  [0.8, -0.6],
  [-0.4, 1.1],
  [0.9, 0.5],
]
export const FFN_B1 = [0.1, -0.2, 0.0]
export const FFN_W2 = [1.2, -0.8, 0.7]
export const FFN_B2 = -0.1

export const ACT_FNS = [
  { value: "relu", label: "ReLU: max(0, z)" },
  { value: "sigmoid", label: "Sigmoid: 1 / (1 + e⁻ᶻ)" },
  { value: "tanh", label: "Tanh: tanh(z)" },
]

/* ----------------------------- cross-attention ----------------------------- */

export const CA_Q = [
  [1.0, 0.5],
  [0.2, 1.5],
]
export const CA_K = [
  [0.8, 0.1],
  [0.1, 1.2],
  [0.5, 0.9],
]
export const CA_V = [
  [1.0, 0.0],
  [0.0, 2.0],
  [0.5, 0.5],
]
export const CA_DK = 2

/* ----------------------------- next-token ----------------------------- */

export interface NextOption {
  w: string
  p: number
}
export interface NextContext {
  id: string
  prefix: string[]
  prompt: string
  options: NextOption[]
}

export const NEXT_CONTEXTS: NextContext[] = [
  {
    id: "cat",
    prefix: ["The", "cat", "sat", "on", "the"],
    prompt: "The cat sat on the ___",
    options: [
      { w: "mat", p: 0.42 },
      { w: "floor", p: 0.18 },
      { w: "chair", p: 0.14 },
      { w: "table", p: 0.11 },
      { w: "roof", p: 0.07 },
      { w: "fence", p: 0.05 },
      { w: "window", p: 0.03 },
    ],
  },
  {
    id: "math",
    prefix: ["2", "+", "2", "="],
    prompt: "2 + 2 = ___",
    options: [
      { w: "4", p: 0.61 },
      { w: "22", p: 0.18 },
      { w: "5", p: 0.09 },
      { w: "3", p: 0.06 },
      { w: "0", p: 0.03 },
    ],
  },
  {
    id: "story",
    prefix: ["Once", "upon", "a"],
    prompt: "Once upon a ___",
    options: [
      { w: "time", p: 0.74 },
      { w: "story", p: 0.08 },
      { w: "day", p: 0.06 },
      { w: "moon", p: 0.04 },
      { w: "journey", p: 0.03 },
    ],
  },
]

/* ----------------------------- flow stepper ----------------------------- */

export type FlowChipKind = "in" | "ctx" | "out" | "new"
export interface FlowChip {
  t: string
  kind: FlowChipKind
}
export interface FlowRow {
  label: string
  chips: FlowChip[]
}
export interface FlowStep {
  title: string
  desc: string
  rows: FlowRow[]
}

export const FLOW_STEPS: FlowStep[] = [
  {
    title: "Input Sentence",
    desc: "A French sentence enters the encoder as a sequence of subword tokens.",
    rows: [
      { label: "Source tokens", chips: [{ t: "je", kind: "in" }, { t: "suis", kind: "in" }, { t: "étudiant", kind: "in" }] },
    ],
  },
  {
    title: "Embed + Add Position",
    desc: "Each token becomes a high-dimensional vector. Then a positional signal is added so order matters.",
    rows: [
      { label: "Word embeddings", chips: [{ t: "e(je)", kind: "in" }, { t: "e(suis)", kind: "in" }, { t: "e(étudiant)", kind: "in" }] },
      { label: "+ Positional encoding", chips: [{ t: "PE(0)", kind: "ctx" }, { t: "PE(1)", kind: "ctx" }, { t: "PE(2)", kind: "ctx" }] },
    ],
  },
  {
    title: "Self-Attention",
    desc: "Every token looks at every other token and collects context. 'suis' gathers meaning from 'je' and 'etudiant'.",
    rows: [
      { label: "Context vectors", chips: [{ t: "z(je)", kind: "ctx" }, { t: "z(suis)", kind: "ctx" }, { t: "z(étudiant)", kind: "ctx" }] },
    ],
  },
  {
    title: "Feed-Forward",
    desc: "A two-layer MLP transforms each context vector independently. It adds nonlinearity and capacity.",
    rows: [
      { label: "FFN output", chips: [{ t: "f(je)", kind: "out" }, { t: "f(suis)", kind: "out" }, { t: "f(étudiant)", kind: "out" }] },
    ],
  },
  {
    title: "Stacked Encoder Memory",
    desc: "After N layers the encoder produces a rich memory representation of the whole source sentence.",
    rows: [
      { label: "Encoder memory", chips: [{ t: "m₁", kind: "in" }, { t: "m₂", kind: "in" }, { t: "m₃", kind: "in" }] },
    ],
  },
  {
    title: "Decoder + Cross-Attention",
    desc: "The decoder starts with a <START> token. Its queries are matched against the encoder memory's keys and values.",
    rows: [
      { label: "Target (Queries)", chips: [{ t: "<START>", kind: "new" }] },
      { label: "Memory (K, V)", chips: [{ t: "m₁", kind: "in" }, { t: "m₂", kind: "in" }, { t: "m₃", kind: "in" }] },
    ],
  },
  {
    title: "Predict Next Token",
    desc: "A linear layer plus softmax over the entire vocabulary scores every possible next token.",
    rows: [
      { label: "Output", chips: [{ t: "I", kind: "out" }, { t: "am", kind: "out" }, { t: "a", kind: "out" }, { t: "student", kind: "out" }] },
    ],
  },
  {
    title: "Autoregressive Loop",
    desc: "The chosen token is fed back into the decoder. The loop repeats until an <END> token is produced.",
    rows: [
      { label: "Generated so far", chips: [{ t: "<START>", kind: "in" }, { t: "I", kind: "new" }, { t: "am", kind: "new" }, { t: "a", kind: "new" }, { t: "student", kind: "new" }] },
    ],
  },
]