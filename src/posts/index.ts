import type { ComponentType } from "react"
import TransformerPost from "./transformer"

export interface PostMeta {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  cover: string
  tags: string[]
  featured?: boolean
}

export interface Post extends PostMeta {
  component: ComponentType
}

export const posts: Post[] = [
  {
    slug: "decoding-the-transformer-architecture",
    title: "The Transformer Architecture",
    category: "Machine Learning",
    date: "2026-08-15",
    readTime: "15 min read",
    excerpt:
      "How machines read, reason, and write — a hands-on walk through the attention-driven neural network behind ChatGPT, Claude, and Gemini, with 8 interactive demos.",
    cover: "/covers/transformer.svg",
    tags: ["Transformers", "Attention", "LLMs"],
    featured: true,
    component: TransformerPost,
  },
]

export const getPost = (slug: string): Post | undefined =>
  posts.find((p) => p.slug === slug)

export const featuredPost: Post | undefined = posts.find((p) => p.featured)

export const otherPosts: Post[] = posts.filter((p) => !p.featured)