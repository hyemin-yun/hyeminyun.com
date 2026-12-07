import { Fragment, useState, type ReactNode } from 'react'
import type { Focus, WorkCase } from '../content/work'
import { GRAPHICS, type GraphicKey } from './CaseGraphics'
import '../styles/case-story.css'
import '../styles/case-graphics.css'

function Gx({ k }: { k?: GraphicKey }) {
  if (!k) return null
  const C = GRAPHICS[k]
  return <C />
}

/* 랜딩페이지형 케이스 페이지.
   채용 담당자가 몇 초만 훑어도 읽히게: 큰 제목 → 숫자 → 문제 한 줄 → 기준 → 방안 카드 → 방안별 큰 그림.
   긴 설명은 "자세히"에 접어 두고, 화면 조각을 띄워 그래픽 요소로 써요. */

function lines(text: string): ReactNode {
  return text.split('\n').map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {l}
    </Fragment>
  ))
}

/** **핵심 구절** 굵게, ==구절== 케이스 색 밑줄 */
function rich(text: string): ReactNode {
  return text.split(/(\*\*.+?\*\*|==.+?==)/).map((p, i) =>
    p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('==') ? <mark key={i} className="hl">{p.slice(2, -2)}</mark> : <Fragment key={i}>{p}</Fragment>,
  )
}

type Img = { src: string; alt: string; aspect?: string; focus?: Focus; caption?: string }

function Shot({ img, className = '' }: { img: Img; className?: string }) {
  const f = img.focus
  return (
    <figure className={`cs-shot ${className}`}>
      <div className="cs-shot__frame">
        <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
        {f && <span className="cs-shot__focus" aria-hidden="true" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%` }} />}
      </div>
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  )
}

function HeroVideo({ v }: { v: NonNullable<WorkCase['heroVideo']> }) {
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <video
      className="cs-hero__video"
      poster={v.poster}
      muted
      loop
      playsInline
      autoPlay={!reduce}
      controls={reduce}
      preload="metadata"
      aria-label={v.label}
      width={1600}
      height={1000}
      ref={(el) => {
        if (el) el.playbackRate = v.rate ?? 1.25
      }}
    >
      {v.srcHevc && <source src={v.srcHevc} type='video/mp4; codecs="hvc1"' />}
      <source src={v.src} type="video/mp4" />
    </video>
  )
}

export function CaseStory({ item, demo }: { item: WorkCase; demo?: ReactNode }) {
  const s = item.story!
  const decisions = item.decisions ?? []
  return (
    <div className="cs">
      {/* 1. 히어로: 케이스 색 한 가지가 번지는 판 위에 제목 · 역할 · 앱 화면. 숫자 막대가 판 아래에 걸쳐요 */}
      <header className="page-pad cs-top">
        <div className="cs-hero">
          <div className="cs-hero__text">
            <p className="cs-badge"><i aria-hidden="true" />{s.eyebrow} · {s.status}</p>
            <h1 className="cs-headline">{lines(s.headline)}</h1>
            <p className="cs-sub">{s.sub}</p>
            <dl className="cs-chips">
              {s.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="cs-hero__stage">
            {item.heroVideo && <HeroVideo v={item.heroVideo} />}
            {s.floats.map((f) => (
              <img key={f.src} className={`cs-float cs-float--${f.pos}`} src={f.src} alt={f.alt} width={1236} height={300} />
            ))}
          </div>
        </div>
        <ul className="cs-stats" aria-label="숫자로 보는 작업">
          {s.stats.map((n) => (
            <li key={n.label}>
              <p className="cs-stats__value">{n.value}</p>
              <p className="cs-stats__label">{n.label}</p>
            </li>
          ))}
        </ul>
      </header>

      {/* 2. 문제 → 기준: 한 띠 안에서 "왜"와 "그래서 무엇을 기준으로"가 이어져요 */}
      <section className="cs-dark" aria-labelledby="cs-principle">
        <div className="page-pad">
          <div className="cs-problem">
            <div>
              <p className="cs-label cs-label--dark">Problem</p>
              <h2 className="cs-problem__title">{lines(s.problem.title)}</h2>
              <p className="cs-problem__chain">
                <svg viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6 H36 M31 1 L37 6 L31 11" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
                <span>{s.problem.effect}</span>
              </p>
            </div>
            <Gx k={s.problem.graphic} />
          </div>
          <div className="cs-dark__inner">
            <div>
              <p className="cs-label cs-label--dark">Principle</p>
              <h2 id="cs-principle" className="cs-title cs-title--xl">{lines(s.principle.title)}</h2>
              <ol className="cs-steps">
                {s.principle.steps.map((st, i) => (
                  <li key={st.title}>
                    <span>{i + 1}</span>
                    <strong>{st.title}</strong>
                    <small>{st.text}</small>
                  </li>
                ))}
              </ol>
            </div>
            <Gx k={s.principle.graphic} />
          </div>
        </div>
      </section>

      {/* 3. 개선 방안: 큰 번호 · 한 줄 요약 · 큰 그림. 좌우를 번갈아 배치하고 보조 그림은 글 쪽에 */}
      {decisions.map((d, i) => {
        const [main, ...rest] = d.figure.images
        return (
          <section key={d.title} id={`cs-d${i + 1}`} className="cs-section page-pad" aria-labelledby={`cs-d${i + 1}-t`}>
            <div className={`cs-alt${i % 2 ? ' cs-alt--flip' : ''}`}>
              <div className="cs-alt__text">
                <p className="cs-alt__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                <p className="cs-step">{d.issue}</p>
                <h2 id={`cs-d${i + 1}-t`} className="cs-title">{d.title}</h2>
                <p className="cs-lead">{rich(s.solutions[i]?.short ?? d.decision)}</p>
                <details className="cs-more">
                  <summary>자세히</summary>
                  <p>{rich(d.decision)}</p>
                  {d.why && <p className="cs-more__why"><span>이유</span>{d.why}</p>}
                </details>
              </div>
              <div className="cs-alt__media">
                {s.solutions[i]?.graphic ? <Gx k={s.solutions[i].graphic} /> : main && <Shot img={main} className="cs-shot--main" />}
              </div>
            </div>
            <div className="cs-evidence">
              <p className="cs-evidence__label">실제 화면</p>
              <div className="cs-evidence__row">
                {(s.solutions[i]?.graphic ? d.figure.images : rest).map((img) => <Shot key={img.src} img={img} />)}
              </div>
            </div>
          </section>
        )
      })}

      {/* 7. 결과: 권한 바꿔 보기 데모를 크게 */}
      <section className="cs-section page-pad" aria-labelledby="cs-impact">
        <div className="cs-center">
          <p className="cs-label">Impact</p>
          <h2 id="cs-impact" className="cs-title">{s.impact.title}</h2>
          <p className="cs-lead">{s.impact.body}</p>
        </div>
        {s.impact.graphic && <div className="cs-impact-gx"><Gx k={s.impact.graphic} /></div>}
        {demo && <div className="cs-demo">{demo}</div>}
      </section>

      {/* 8. 그 밖의 화면: 가로 한 줄 */}
      {item.outputs && (
        <section className="cs-section cs-section--tight page-pad" aria-labelledby="cs-outputs">
          <h2 id="cs-outputs" className="cs-label">More screens</h2>
          <div className="cs-outputs">
            {item.outputs.map((o) => <Shot key={o.src} img={o} />)}
          </div>
        </section>
      )}

      {/* 9. 회고: 짧게 세 칸 */}
      {item.retro?.points && (
        <section className="cs-section cs-section--tight page-pad" aria-labelledby="cs-retro">
          <h2 className="cs-label" id="cs-retro">Retrospective</h2>
          <ol className="cs-retro">
            {item.retro.points.map((p) => (
              <li key={p.label}>
                <p className="cs-retro__label">{p.label}</p>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
