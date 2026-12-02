import { useEffect, useRef, useState } from 'react'
import type { ProtoScreen } from '../content/bottariProto'

/* 폰 목업 안에서 누르면 다음 화면으로 넘어가는 앱 프로토타입.
   누를 수 있는 곳은 버튼이라 키보드(Tab, Enter)로도 움직일 수 있어요.
   빈 곳을 누르면 누를 수 있는 곳을 잠깐 보여 줘요(피그마 프로토타입과 같은 방식). */
export function AppProto({ width, start, screens, label }: { width: number; start: string; screens: ProtoScreen[]; label: string }) {
  const byId = Object.fromEntries(screens.map((s) => [s.id, s]))
  const [stack, setStack] = useState<string[]>([start])
  const [hint, setHint] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const cur = byId[stack[stack.length - 1]]

  // 화면 이미지를 미리 불러와서 넘어갈 때 깜빡이지 않게
  useEffect(() => {
    screens.forEach((s) => {
      const img = new Image()
      img.src = s.src
    })
  }, [screens])

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [cur.id])

  const go = (to: string) => {
    setHint(false)
    if (to === 'back') setStack((st) => (st.length > 1 ? st.slice(0, -1) : st))
    else setStack((st) => [...st, to])
  }
  const flash = () => {
    setHint(true)
    window.setTimeout(() => setHint(false), 700)
  }
  const pct = (v: number) => `${(v / width) * 100}%`

  return (
    <div className="case-visual case-stage app-proto" role="group" aria-label={label}>
      <div className="app-proto__phone">
        <div className="app-proto__screen" ref={scrollRef}>
          <div
            className={`app-proto__canvas${hint ? ' is-hint' : ''}`}
            style={{ aspectRatio: `${width} / ${cur.h}` }}
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'IMG') {
                if (cur.any) go(cur.any)
                else flash()
              }
            }}
          >
            <img key={cur.id} src={cur.src} alt={`${cur.name} 화면`} draggable={false} />
            {cur.hotspots.map((h) => (
              <button
                key={h.label + h.to}
                type="button"
                className="app-proto__hot"
                aria-label={h.label}
                style={{ left: pct(h.x), top: pct(h.y), width: pct(h.w), height: pct(h.h) }}
                onClick={() => go(h.to)}
              />
            ))}
            {cur.any && (
              <button type="button" className="visually-hidden" onClick={() => go(cur.any!)}>
                닫기
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="app-proto__bar">
        <p className="body-s muted" aria-live="polite">
          {cur.name} · 화면을 눌러 보세요
        </p>
        <button type="button" className="mono-l app-proto__reset" onClick={() => setStack([start])} disabled={stack.length === 1}>
          처음으로
        </button>
      </div>
    </div>
  )
}
