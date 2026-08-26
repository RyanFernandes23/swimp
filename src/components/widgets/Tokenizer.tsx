import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  TOKEN_MODELS,
  TOKEN_PRESETS,
  TIKTOKEN_URL,
  type TiktokenEncoder,
} from "@/data"
import WidgetCard, { ControlField, WidgetControls, WidgetVisual } from "@/components/WidgetCard"

const encoderCache = new Map<string, Promise<TiktokenEncoder>>()

function loadEncoder(name: string): Promise<TiktokenEncoder> {
  if (!encoderCache.has(name)) {
    encoderCache.set(
      name,
      import(/* @vite-ignore */ TIKTOKEN_URL).then(
        (mod) =>
          (mod as unknown as { getEncoding: (n: string) => TiktokenEncoder }).getEncoding(
            name
          )
      )
    )
  }
  return encoderCache.get(name)!
}

interface TokenRow {
  id: number
  raw: string
  bytes: number
}

function formatRaw(raw: string): string {
  return raw.replace(/ /g, "␣").replace(/\n/g, "↵\n")
}

export default function Tokenizer() {
  const [model, setModel] = useState("cl100k_base")
  const [text, setText] = useState(TOKEN_PRESETS.hello)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [rows, setRows] = useState<TokenRow[]>([])
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    setStatus("loading")
    loadEncoder(model)
      .then((enc) => {
        if (cancelled) return
        const ids = enc.encode(text)
        const tokenRows = ids.map((id) => {
          const raw = enc.decode([id])
          return { id, raw, bytes: new TextEncoder().encode(raw).length }
        })
        setRows(tokenRows)
        setStatus("ready")
      })
      .catch(() => {
        if (!cancelled) setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [text, model])

  const charCount = text.length
  const byteCount = new TextEncoder().encode(text).length
  const ratio = rows.length > 0 ? charCount / rows.length : 0

  const metrics = useMemo(
    () => [
      { v: rows.length, l: "Tokens" },
      { v: charCount, l: "Characters" },
      { v: byteCount, l: "Bytes" },
      { v: ratio.toFixed(2), l: "Chars / Token" },
    ],
    [rows.length, charCount, byteCount, ratio]
  )

  return (
    <WidgetCard title="GPT Tokenizer Explorer" hint="Type text and BPE splits it in real time">
      <WidgetControls>
        <ControlField label="Model encoding" grow>
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TOKEN_MODELS.map((m) => (
                <SelectItem key={m.value} value={m.value}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ControlField>
        <ControlField label="Try an example">
          <div className="flex gap-1.5">
            {Object.entries(TOKEN_PRESETS).map(([key, value]) => (
              <Button
                key={key}
                variant="outline"
                size="sm"
                onClick={() => setText(value)}
                className="rounded-full text-xs bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-700 hover:text-white hover:border-slate-700"
              >
                {key === "hello" ? "English" : key === "code" ? "Code" : "Emoji"}
              </Button>
            ))}
          </div>
        </ControlField>
        <div className="ml-auto flex items-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold"
            style={{
              background: status === "ready" ? "#ecfdf5" : status === "error" ? "#fef2f2" : "#fffbeb",
              color: status === "ready" ? "#065f46" : status === "error" ? "#991b1b" : "#92400e",
              borderColor: status === "ready" ? "#a7f3d0" : status === "error" ? "#fecaca" : "#fde68a",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: status === "ready" ? "#10b981" : status === "error" ? "#ef4444" : "#f59e0b" }}
            />
            {status === "ready" ? "Encoder active" : status === "error" ? "Load failed" : "Loading…"}
          </span>
        </div>
      </WidgetControls>

      <div className="mb-4 rounded-2xl border-2 border-sky-500 bg-sky-50/40 p-3 shadow-[0_0_0_6px_rgba(14,165,233,0.08),0_8px_24px_rgba(14,165,233,0.12)]">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-sky-500" />
          <label htmlFor="tokenizer-input" className="text-xs font-bold uppercase tracking-widest text-sky-700">
            Your text: type or paste here
          </label>
          <span className="ml-auto rounded-full border border-sky-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-sky-700 shadow-sm">
            Live → tokens update instantly
          </span>
        </div>
        <Textarea
          id="tokenizer-input"
          name="tokenizer-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Try: Hello world! Type anything to see how GPT splits it into tokens."
          autoFocus
          className="min-h-[112px] resize-y rounded-xl border-sky-200 bg-white font-mono text-[13.5px] leading-6 shadow-sm placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:ring-[4px] focus-visible:ring-sky-500/20"
        />
        <p className="mt-2 text-center text-[11px] font-medium text-sky-700/70">
          The highlighted box above is the input. Edit it to see the colored tokens below.
        </p>
      </div>

      <div className="metric-row">
        {metrics.map((m) => (
          <div key={m.l} className="metric">
            <div className="v">{m.v}</div>
            <div className="l">{m.l}</div>
          </div>
        ))}
      </div>

      <WidgetVisual className="mb-4 break-all font-mono text-[15px] leading-8">
        {rows.length === 0 ? (
          <span className="text-sm text-muted-foreground italic">No tokens yet. Type something above.</span>
        ) : (
          rows.map((r, i) => (
            <span
              key={i}
              className={`tok-chip tok-${i % 6}${hover === i ? " active-hover" : ""}`}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              {formatRaw(r.raw) || "\u00A0"}
            </span>
          ))
        )}
      </WidgetVisual>

      <ScrollArea className="h-[264px] rounded-xl border bg-white">
        <table className="tbl">
          <thead>
            <tr>
              <th className="w-[48px]">#</th>
              <th>Token ID</th>
              <th>Text</th>
              <th className="w-[96px]">Bytes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={i}
                className="rowlink"
                style={hover === i ? { background: "color-mix(in srgb, var(--accent) 8%, transparent)" } : undefined}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <td className="text-muted-foreground">{i + 1}</td>
                <td className="font-semibold">{r.id}</td>
                <td>
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">"{formatRaw(r.raw)}"</code>
                </td>
                <td className="text-muted-foreground text-xs">{r.bytes} B</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>
    </WidgetCard>
  )
}