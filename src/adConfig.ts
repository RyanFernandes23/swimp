export type AdSlotName =
  | "postHero"
  | "inArticle1"
  | "inArticle2"
  | "inArticle3"
  | "preFooter"

export const ads = {
  enabled: false,
  adsenseClient: "ca-pub-XXXXXXXXXXXXXXXX",
  slots: {
    postHero: "1234567890",
    inArticle1: "1234567890",
    inArticle2: "1234567890",
    inArticle3: "1234567890",
    preFooter: "1234567890",
  } as Record<AdSlotName, string>,
  adFormat: "auto" as const,
}