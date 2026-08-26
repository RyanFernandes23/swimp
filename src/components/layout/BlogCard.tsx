import { Link } from "react-router-dom"
import type { Post } from "@/posts"

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="post-card">
      <img src={post.cover} alt="" loading="lazy" className="cover" />
      <div className="meta">
        <span className="cat">{post.category}</span>
        <span>{post.readTime}</span>
        <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
      </div>
      <h3>{post.title}</h3>
      <p className="excerpt">{post.excerpt}</p>
      <span className="readmore">Read more →</span>
    </Link>
  )
}