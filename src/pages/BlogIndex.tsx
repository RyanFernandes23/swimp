import { Link } from "react-router-dom"
import { featuredPost, posts } from "@/posts"
import BlogCard from "@/components/layout/BlogCard"
import AdSlot from "@/components/AdSlot"

export default function BlogIndex() {
  return (
    <>
      <div className="blog-hero">
        <div className="wrap">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            New · Interactive Transformer guide
          </div>
          <h1>Our latest insights</h1>
          <p>
            Interactive, hands-on explainers for modern machine learning — built so you can
            feel how the math works, not just read about it.
          </p>
        </div>
      </div>

      <main className="wrap">
        {featuredPost && (
          <section className="featured-post !border-none !p-0">
            <Link to={`/blog/${featuredPost.slug}`} className="post-card featured group">
              <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition-all group-hover:shadow-md">
                <img src={featuredPost.cover} alt="" className="cover !mb-0 !rounded-none !border-0" />
                <div className="p-5 sm:p-6">
                  <div className="meta">
                    <span className="cat">{featuredPost.category}</span>
                    <span>{featuredPost.readTime}</span>
                    <span className="hidden sm:inline">·</span>
                    <span>{new Date(featuredPost.date).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                  </div>
                  <h2 className="!mb-2 group-hover:text-sky-600">{featuredPost.title}</h2>
                  <p className="excerpt !line-clamp-2">{featuredPost.excerpt}</p>
                  <span className="readmore mt-2 inline-flex items-center gap-1.5">
                    Read article <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {posts.length > 1 && (
          <section className="all-posts">
            <h2>All posts</h2>
            <div className="blog-grid">
              {posts.filter((p) => p.slug !== featuredPost?.slug).map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-8">
          <AdSlot slot="preFooter" />
        </div>
      </main>
    </>
  )
}