import { useEffect, useRef, useState, type CSSProperties } from 'react'

/** 누를 수 있는 곳. 위치와 크기는 화면 대비 %, r은 이미지 픽셀 기준 모서리 둥글기 */
export type Spot = { x: number; y: number; w: number; h: number; r?: number; to: string; label: string }
export type Screen = { id: string; src: string; alt: string; spots: Spot[] }

const STEP_MS = 2600
const PRESS_MS = 900

/* 실제 화면을 이어 붙인 프로토타입.
   화면에 들어오면 커서가 스스로 눌러 보여 주고, 사람이 누르는 순간부터는 직접 조작해요.
   누를 수 없는 곳을 누르면 누를 수 있는 곳을 잠깐 표시해요. */
export function ClickPrototype({ screens, tour, frame, width, height, label }: {
  screens: Screen[]
  /** 자동 재생 순서: [화면 id, 누를 곳 번호] */
  tour: [string, number][]
  frame: 'tablet' | 'phone'
  width: number
  height: number
  label: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const [cur, setCur] = useState(tour[0][0])
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [seen, setSeen] = useState(false)
  const [near, setNear] = useState(false)
  const [step, setStep] = useState(0)
  const [press, setPress] = useState(false)
  const [hint, setHint] = useState(0)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const vis = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 })
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '800px' })
    vis.observe(el)
    pre.observe(el)
    return () => { vis.disconnect(); pre.disconnect() }
  }, [])

  const playing = auto && seen
  useEffect(() => {
    if (!playing) return
    const [id, n] = tour[step]
    const spot = screens.find((s) => s.id === id)!.spots[n]
    const a = setTimeout(() => setPress(true), STEP_MS - PRESS_MS)
    const b = setTimeout(() => {
      setPress(false)
      setCur(spot.to)
      setStep((step + 1) % tour.length)
    }, STEP_MS)
    return () => { clearTimeout(a); clearTimeout(b); setPress(false) }
  }, [playing, step, screens, tour])

  const go = (to: string) => { setAuto(false); setCur(to); setHint(0) }
  const replay = () => { setCur(tour[0][0]); setStep(0); setAuto(true) }
  const target = screens.find((s) => s.id === tour[step][0])!.spots[tour[step][1]]

  return (
    <div className={`oh-proto oh-proto--${frame}`} ref={root}>
      <div className="oh-proto__device">
        <div
          className="oh-proto__screen"
          style={{ aspectRatio: `${width} / ${height}` }}
          role="group"
          aria-label={label}
          onClick={() => { setAuto(false); setHint((h) => h + 1) }}
        >
          {screens.map((s) => (
            <img key={s.id} src={near || s.id === tour[0][0] ? s.src : undefined} alt={s.id === cur ? s.alt : ''} aria-hidden={s.id !== cur} className={s.id === cur ? 'is-on' : ''} width={width} height={height} draggable={false} />
          ))}
          {screens.find((s) => s.id === cur)!.spots.map((p) => (
            <button
              key={`${cur}-${p.label}-${hint}`}
              type="button"
              className={`oh-spot${hint ? ' is-hint' : ''}${auto ? '' : ' is-live'}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, borderRadius: `${((p.r ?? 16) / (p.w * width)) * 1e4}% / ${((p.r ?? 16) / (p.h * height)) * 1e4}%` }}
              aria-label={p.label}
              onClick={(e) => { e.stopPropagation(); go(p.to) }}
            />
          ))}
          {playing && (
            <span className={`oh-cursor${press ? ' is-press' : ''}`} style={{ left: `${target.x + target.w / 2}%`, top: `${target.y + target.h / 2}%` } as CSSProperties} aria-hidden="true" />
          )}
        </div>
      </div>
      <p className="oh-hint">
        <span>{auto ? '화면을 누르면 직접 써 볼 수 있어요' : '표시된 곳을 눌러 이동해 보세요'}</span>
        {!auto && <button type="button" onClick={replay}>자동 재생</button>}
      </p>
    </div>
  )
}
