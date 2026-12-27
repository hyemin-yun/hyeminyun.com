import { useState } from 'react'

/* 처음 화면과 지금 화면을 손잡이로 밀어 비교해요. 키보드 방향키로도 움직여요 */
export function Compare({ before, after, width, height, label }: {
  before: { src: string; alt: string }
  after: { src: string; alt: string }
  width: number
  height: number
  label: string
}) {
  const [v, setV] = useState(50)
  return (
    <div className="oh-compare" style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={after.src} alt={after.alt} loading="lazy" width={width} height={height} />
      <img src={before.src} alt={before.alt} loading="lazy" width={width} height={height} style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} />
      <span className="oh-pill oh-pill--before" style={{ right: `calc(${100 - v}% + 12px)`, opacity: v < 16 ? 0 : 1 }}>Before</span>
      <span className="oh-pill oh-pill--after" style={{ left: `calc(${v}% + 12px)`, opacity: v > 84 ? 0 : 1 }}>After</span>
      <span className="oh-compare__bar" style={{ left: `${v}%` }} aria-hidden="true"><i /></span>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label={label} />
    </div>
  )
}
