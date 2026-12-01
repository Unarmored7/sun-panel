// Single source for the Usagi Nav brand (header text and document.title must never diverge).
export interface UsagiBrand {
  cn: string
  en: string
}

const DEFAULT_BRAND: UsagiBrand = { cn: '乌萨奇导航', en: 'Usagi Nav' }

export function normalizeBrand(logoText?: string | null): UsagiBrand {
  const text = (logoText || '').trim()
  // Legacy values ("Sun-Panel", "Usagi Navigation", ...) all map to the bilingual Usagi brand.
  if (!text || text === 'Sun-Panel' || text === DEFAULT_BRAND.cn || /usagi/i.test(text))
    return { ...DEFAULT_BRAND }
  return { cn: text, en: DEFAULT_BRAND.en }
}

export function brandTitle(logoText?: string | null): string {
  const brand = normalizeBrand(logoText)
  return `${brand.cn} · ${brand.en}`
}
