export default function About() {
  return (
    <div className="wrap" style={{ paddingTop: "4rem", paddingBottom: "4rem", maxWidth: "720px" }}>
      <div className="kicker">About</div>
      <h1 style={{ fontSize: "2.4rem", fontWeight: 600, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
        About swimp.com
      </h1>
      <div className="prose">
        <p>
          swimp.com is a home for interactive, hands-on explainers about modern machine
          learning. Every post pairs clear writing with a working demo — a real BPE
          tokenizer, a live attention visualizer, a step-through transformer pipeline — so
          you can feel the mechanics instead of taking them on faith.
        </p>
        <p>
          We believe the best way to understand an idea is to play with it. If you'd like to
          get in touch, suggest a topic, or report an issue, email{" "}
          <a href="mailto:ryanferds23@gmail.com">ryanferds23@gmail.com</a>.
        </p>
      </div>
    </div>
  )
}