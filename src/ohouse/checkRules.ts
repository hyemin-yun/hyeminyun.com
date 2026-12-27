// AI가 만든 화면이 규칙 8개를 지켰는지 브라우저에서 바로 검사해요.
// 기획전 작업에서 쓴 검사 도구(check.js)와 같은 규칙이에요.

export type RuleResult = { name: string; pass: boolean; value: string }

const nums = (s: string) => (s.match(/[\d.]+/g) ?? []).map(Number)
const lum = (c: number[]) => {
  const [r, g, b] = c.slice(0, 3).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: number[], b: number[]) => {
  const [x, y] = [lum(a), lum(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

export function checkRules(win: Window): RuleResult[] {
  const doc = win.document
  const emoji = /\p{Extended_Pictographic}/u
  const sizes = new Set<string>(), weights = new Set<string>(), radii = new Set<string>(), shadows = new Set<string>()
  let emojis = 0, low = 0, small = 0

  for (const el of doc.querySelectorAll('body *')) {
    const c = win.getComputedStyle(el)
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent!.trim()).join('')
    if (c.borderRadius !== '0px') c.borderRadius.split(/[\s/]+/).filter((v) => parseFloat(v)).forEach((v) => radii.add(v))
    if (c.boxShadow !== 'none') shadows.add(c.boxShadow)
    const box = el.getBoundingClientRect()
    // 화면 읽기 프로그램에만 들리는 1px짜리 숨은 글자는 빼고 세요
    const hidden = c.position === 'absolute' && box.width === 1 && box.height === 1
    if (text && !hidden) {
      if (emoji.test(text)) emojis++
      if (text.replace(/[\p{Extended_Pictographic}\uFE0F\s]/gu, '')) {
        sizes.add(c.fontSize)
        weights.add(c.fontWeight)
        // 글자 뒤에 실제로 깔린 배경색(그라디언트면 모든 색)과 비교해요
        for (let p: Element | null = el; p; p = p.parentElement) {
          const s = win.getComputedStyle(p)
          const grad = s.backgroundImage.includes('gradient')
          if (!grad && nums(s.backgroundColor)[3] === 0) continue
          const colors = grad ? s.backgroundImage.match(/rgba?\([^)]+\)/g) ?? [] : [s.backgroundColor]
          const min = Math.min(...colors.map(nums).filter((v) => (v[3] ?? 1) === 1).map((v) => ratio(nums(c.color), v)))
          if (min < 4.5) low++
          break
        }
      }
    }
    if (el.matches('button, a, [role=button], .like') && box.width && box.height && (box.width < 44 || box.height < 44)) small++
  }
  const noUnit = [...doc.querySelectorAll('.price')].filter((e) => !e.textContent!.trim().endsWith('원')).length

  return [
    { name: '글자 크기 7개 이하', pass: sizes.size <= 7, value: `${sizes.size}개` },
    { name: '글자 굵기 3개 이하', pass: weights.size <= 3, value: `${weights.size}개` },
    { name: '모서리 둥글기 3개 이하', pass: radii.size <= 3, value: `${radii.size}개` },
    { name: '그림자 없음', pass: shadows.size === 0, value: `${shadows.size}개` },
    { name: '이모지 없음', pass: emojis === 0, value: `${emojis}곳` },
    { name: '글자 대비 4.5:1 이상', pass: low === 0, value: `미달 ${low}곳` },
    { name: '누르는 영역 44px 이상', pass: small === 0, value: `미달 ${small}곳` },
    { name: '가격 뒤에 “원”', pass: noUnit === 0, value: `빠짐 ${noUnit}곳` },
  ]
}
