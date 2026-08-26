import { useEffect, useRef } from "react"
import { ads, type AdSlotName } from "@/adConfig"

export default function AdSlot({
  slot,
  label = "Advertisement",
}: {
  slot: AdSlotName
  label?: string
}) {
  const insRef = useRef<HTMLModElement | null>(null)

  useEffect(() => {
    if (!ads.enabled) return
    const win = window as unknown as {
      adsbygoogle?: unknown[]
    }
    if (!win.adsbygoogle) win.adsbygoogle = []
    const slotId = ads.slots[slot]
    if (!insRef.current) return
    if (insRef.current.dataset.pushed) return
    insRef.current.dataset.pushed = "1"
    win.adsbygoogle.push({})
  }, [slot])

  if (!ads.enabled) return null

  return (
    <div className="ad-unit" aria-label={label}>
      <span className="ad-label">{label}</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ads.adsenseClient}
        data-ad-slot={ads.slots[slot]}
        data-ad-format={ads.adFormat}
        data-full-width-responsive="true"
      />
    </div>
  )
}