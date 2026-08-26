import { Suspense, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, Share2 } from "lucide-react"
import { getPost } from "@/posts"
import AdSlot from "@/components/AdSlot"
import type { ReactNode } from "react"

function PostBody({ children }: { children: ReactNode }) {
  return <>{children}</>
}

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPost(slug) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!post) {
    return (
      <div className="wrap" style={{ paddingTop: "6rem", paddingBottom: "6rem", textAlign: "center" }}>
        <h1>Post not found</h1>
        <p style={{ margin: "1rem 0 2rem" }}>The article you're looking for doesn't exist.</p>
        <Link to="/" className="readmore">← Back to the blog</Link>
      </div>
    )
  }

  const Body = post.component

  return (
    <>
      <div className="article-header">
        <div className="wrap">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm transition-colors hover:border-slate-300 hover:text-foreground"
          >
            <ArrowLeft size={14} /> Back to blog
          </Link>
          <div className="meta">
            <span className="cat">{post.category}</span>
            <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="sub">{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full border bg-white px-2.5 py-1 text-xs font-medium text-muted-foreground">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <main>
        <div className="wrap">
          <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
            <img src={post.cover} alt="" className="article-cover !m-0 !rounded-none !border-0 !shadow-none" />
          </div>
        </div>

        <Suspense
          fallback={
            <div className="wrap py-16 text-center text-sm text-muted-foreground">
              <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
              <p className="mt-3">Loading interactive article…</p>
            </div>
          }
        >
          <PostBody>
            <Body />
          </PostBody>
        </Suspense>

        <div className="wrap">
          <div className="share-row">
            <span>Share</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                navigator.clipboard?.writeText(window.location.href)
              }}
            >
              <Share2 size={14} /> Copy link
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
            >
              X / Twitter
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <AdSlot slot="preFooter" />
          <div className="mt-8 rounded-2xl border bg-slate-50 p-6 text-center">
            <h3 className="text-base font-bold">Enjoyed this guide?</h3>
            <p className="mx-auto mt-1 max-w-[560px] text-sm text-muted-foreground">
              More interactive explainers are on the way — transformers today, diffusion & RL next. Check back soon.
            </p>
            <Link
              to="/"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Browse all posts →
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}