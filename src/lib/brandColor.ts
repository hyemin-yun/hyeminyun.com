// 브랜드 색 하나로 10단계 팔레트를 만드는 계산 (포트폴리오 데모용으로 새로 작성)
// 규칙: 색상각(hue)과 채도는 브랜드 색에서 가져오고, 단계마다 "흰 바탕 대비"를 정해 OKLCH 밝기를 거꾸로 찾는다.

export type RGB = { r: number; g: number; b: number } // 0~1 sRGB

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function hexToRgb(hex: string): RGB | null {
  const m = hex.trim().replace('#', '').match(/^([0-9a-f]{6}|[0-9a-f]{3})$/i)
  if (!m) return null
  let h = m[1]
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h, 16)
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }
}

export function rgbToHex({ r, g, b }: RGB) {
  const to = (v: number) => Math.round(clamp01(v) * 255).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase()
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))
const fromLinear = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)

// WCAG 상대 휘도와 대비
export function luminance({ r, g, b }: RGB) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}
export function contrast(a: RGB, b: RGB) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

// sRGB ↔ OKLab ↔ OKLCH (Björn Ottosson의 공개 공식)
function rgbToOklab({ r, g, b }: RGB) {
  const lr = toLinear(r), lg = toLinear(g), lb = toLinear(b)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  }
}
function oklabToLinear(L: number, a: number, b: number) {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3)
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3)
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3)
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}
export function toOklch(c: RGB) {
  const { L, a, b } = rgbToOklab(c)
  return { L, C: Math.hypot(a, b), h: Math.atan2(b, a) }
}
// 화면에 낼 수 없는 색이면 채도를 줄여서 맞춤
export function fromOklch(L: number, C: number, h: number): RGB {
  let lo = 0, hi = C, out = oklabToLinear(L, C * Math.cos(h), C * Math.sin(h))
  const inGamut = (v: number[]) => v.every((x) => x >= -0.0001 && x <= 1.0001)
  if (!inGamut(out)) {
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2
      const t = oklabToLinear(L, mid * Math.cos(h), mid * Math.sin(h))
      if (inGamut(t)) { lo = mid; out = t } else hi = mid
    }
    out = oklabToLinear(L, lo * Math.cos(h), lo * Math.sin(h))
  }
  return { r: fromLinear(clamp01(out[0])), g: fromLinear(clamp01(out[1])), b: fromLinear(clamp01(out[2])) }
}

const WHITE: RGB = { r: 1, g: 1, b: 1 }
export const STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000] as const
// 단계마다 흰 바탕과의 목표 대비. 같은 단계면 어떤 색이든 대비가 같다
export const TARGETS = [1.08, 1.25, 1.6, 2.2, 3.0, 4.5, 6.0, 8.5, 12, 16]

// 목표 대비를 내는 밝기를 이분 탐색으로 찾기
function lightnessFor(target: number, C: number, h: number) {
  let lo = 0, hi = 1
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    const ct = contrast(fromOklch(mid, C, h), WHITE)
    if (ct > target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export function buildRamp(brand: RGB) {
  const { C, h } = toOklch(brand)
  return STEPS.map((step, i) => {
    // 아주 밝거나 어두운 단계는 채도를 조금 줄여 탁해지지 않게
    const c = C * (i <= 1 ? 0.45 : i >= 8 ? 0.7 : 1)
    const L = lightnessFor(TARGETS[i], c, h)
    const rgb = fromOklch(L, c, h)
    return { step, rgb, hex: rgbToHex(rgb), onWhite: contrast(rgb, WHITE) }
  })
}

// 4모드에서 primary와 그 위 글자가 쓰는 단계 (CoUI 시맨틱 매핑과 같은 자리)
export const MODES = [
  { id: 'light', name: 'Light', bg: '#FFFFFF', text: '#1D2025', primary: 700, onPrimary: 'white', min: 4.5 },
  { id: 'dark', name: 'Dark', bg: '#161718', text: '#F4F5F6', primary: 400, onPrimary: 1000, min: 4.5 },
  { id: 'hcl', name: 'HC Light', bg: '#FFFFFF', text: '#000000', primary: 800, onPrimary: 'white', min: 7 },
  { id: 'hcd', name: 'HC Dark', bg: '#000000', text: '#FFFFFF', primary: 200, onPrimary: 'black', min: 7 },
] as const
