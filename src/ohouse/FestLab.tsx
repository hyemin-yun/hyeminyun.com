import { useEffect, useRef, useState } from 'react'
import { checkRules, type RuleResult } from './checkRules'

const PAGES = [
  { id: 'first', name: 'AI가 처음 만든 화면', note: '짧은 요청 한 번으로 나온 결과' },
  { id: 'final', name: '다듬은 최종 화면', note: '배너, 아이콘, 쿠폰, 글자를 고친 결과' },
  { id: 'no-rules', name: '규칙 없이 새로 만든 화면', note: '새 대화에 같은 요청문과 아이콘만 넣은 결과' },
  { id: 'with-rules', name: '규칙을 붙여 새로 만든 화면', note: '여기에 고친 이유를 정리한 규칙 문서를 더한 결과' },
]

/* 캡처가 아니라 실제 HTML 화면이에요. 폰 안에서 스크롤하고, 규칙 검사도 그 자리에서 실행해요 */
export function FestLab() {
  const root = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [near, setNear] = useState(false)
  const [page, setPage] = useState('final')
  const [ready, setReady] = useState(false)
  const [rows, setRows] = useState<RuleResult[] | null>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const pick = (id: string) => {
    if (id === page) return
    setPage(id)
    setReady(false)
    setRows(null)
  }
  const passed = rows?.filter((r) => r.pass).length

  return (
    <div className="oh-fest" ref={root}>
      <div className="oh-fest__side">
        <ul className="oh-fest__tabs">
          {PAGES.map((p) => (
            <li key={p.id}>
              <button type="button" aria-pressed={p.id === page} onClick={() => pick(p.id)}>
                <b>{p.name}</b>
                <span>{p.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="oh-phone">
        <div className="oh-phone__screen">
          {near && (
            <iframe
              key={page}
              ref={frame}
              src={`/ohouse/fest/${page}/index.html`}
              title={`${PAGES.find((p) => p.id === page)!.name} (스크롤할 수 있어요)`}
              onLoad={() => setReady(true)}
            />
          )}
        </div>
      </div>
      <div className="oh-check" aria-live="polite">
        <div className="oh-check__head">
          <b>화면 규칙 검사기</b>
          {rows && <span className={passed === 8 ? 'is-pass' : 'is-fail'}>{passed} / 8 통과</span>}
        </div>
        {rows ? (
          <ul>
            {rows.map((r, i) => (
              <li key={r.name} style={{ animationDelay: `${i * 60}ms` }}>
                <i className={r.pass ? 'is-pass' : 'is-fail'}>{r.pass ? '통과' : '실패'}</i>
                <span>{r.name}</span>
                <span>{r.value}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>지금 보고 있는 화면이 규칙 8개를 지켰는지 바로 검사합니다.</p>
        )}
        <button type="button" className="oh-check__run" disabled={!ready} onClick={() => frame.current?.contentWindow && setRows(checkRules(frame.current.contentWindow))}>
          {rows ? '다시 검사하기' : '이 화면 검사하기'}
        </button>
      </div>
    </div>
  )
}
