import { Fragment, useState, type ReactNode } from 'react'
import type { Focus, WorkCase } from '../content/work'
import '../styles/case-story.css'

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
      {/* 1. 히어로: 색 판 위에 제목과 앱 화면, 화면 조각이 떠 있어요 */}
      <header className="page-pad">
        <div className="cs-hero">
          <div className="cs-hero__text">
            <p className="cs-badge"><i aria-hidden="true" />{s.status}</p>
            <p className="cs-eyebrow">{s.eyebrow}</p>
            <h1 className="cs-headline">{lines(s.headline)}</h1>
            <p className="cs-sub">{s.sub}</p>
          </div>
          <div className="cs-hero__stage">
            {item.heroVideo && <HeroVideo v={item.heroVideo} />}
            {s.floats.map((f) => (
              <img key={f.src} className={`cs-float cs-float--${f.pos}`} src={f.src} alt={f.alt} width={1236} height={300} />
            ))}
          </div>
        </div>
      </header>

      {/* 2. 숫자 + 역할: 첫 스크롤에서 규모와 내 몫이 보이게 */}
      <section className="page-pad cs-glance" aria-label="한눈에 보기">
        <ul className="cs-stats">
          {s.stats.map((n) => (
            <li key={n.label}>
              <p className="cs-stats__value">{n.value}</p>
              <p className="cs-stats__label">{n.label}</p>
            </li>
          ))}
        </ul>
        <dl className="cs-facts">
          {s.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. 문제: 큰 한 문장 + 원인 → 결과 그래픽 */}
      <section className="cs-section page-pad" aria-labelledby="cs-problem">
        <div className="cs-split">
          <div>
            <p className="cs-label">Problem</p>
            <h2 id="cs-problem" className="cs-title">{lines(s.problem.title)}</h2>
          </div>
          <div className="cs-pain" aria-label="원인과 결과">
            <div className="cs-pain__node">
              <span className="cs-pain__tag">원인</span>
              <p>{s.problem.cause}</p>
            </div>
            <svg className="cs-pain__line" viewBox="0 0 24 64" aria-hidden="true">
              <path d="M12 0 V56 M5 49 L12 56 L19 49" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="cs-pain__node cs-pain__node--dark">
              <span className="cs-pain__tag">결과</span>
              <p>{s.problem.effect}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 기준: 검정 띠. 실제 승인 카드 위에 보여 주기 → 묻기 → 바꾸기 흐름 */}
      <section className="cs-dark" aria-labelledby="cs-principle">
        <div className="page-pad cs-dark__inner">
          <div className="cs-dark__text">
            <p className="cs-label cs-label--dark">Principle</p>
            <h2 id="cs-principle" className="cs-title cs-title--xl">{lines(s.principle.title)}</h2>
          </div>
          <div className="cs-flow">
            <img className="cs-flow__card" src={s.principle.image.src} alt={s.principle.image.alt} loading="lazy" width={1236} height={254} />
            <ol className="cs-flow__steps">
              {s.principle.steps.map((st, i) => (
                <li key={st.title}>
                  <span className="cs-flow__no">{i + 1}</span>
                  <strong>{st.title}</strong>
                  <span>{st.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. 개선 방안 카드: 그림 · 제목 · 한 줄. 누르면 해당 방안으로 */}
      <section className="cs-section page-pad" aria-labelledby="cs-solutions">
        <div className="cs-center">
          <p className="cs-label">Solutions</p>
          <h2 id="cs-solutions" className="cs-title">이 기준으로 바꾼 세 가지</h2>
        </div>
        <ol className="cs-cards">
          {decisions.map((d, i) => (
            <li key={d.title}>
              <a href={`#cs-d${i + 1}`} className="cs-cards__item">
                <span className="cs-cards__art">
                  <img src={s.solutions[i]?.thumb} alt="" loading="lazy" width={1200} height={400} />
                </span>
                <span className="cs-cards__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="cs-cards__title">{d.title}</span>
                <span className="cs-cards__issue">{d.issue}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. 방안별: 글은 한 줄, 그림은 크게. 좌우를 번갈아 배치 */}
      {decisions.map((d, i) => {
        const [main, ...rest] = d.figure.images
        return (
          <section key={d.title} id={`cs-d${i + 1}`} className="cs-section cs-section--tight page-pad" aria-labelledby={`cs-d${i + 1}-t`}>
            <div className={`cs-alt${i % 2 ? ' cs-alt--flip' : ''}`}>
              <div className="cs-alt__text">
                <p className="cs-step"><span>{String(i + 1).padStart(2, '0')}</span>{d.issue}</p>
                <h2 id={`cs-d${i + 1}-t`} className="cs-title">{d.title}</h2>
                <p className="cs-lead">{rich(s.solutions[i]?.short ?? d.decision)}</p>
                <details className="cs-more">
                  <summary>자세히</summary>
                  <p>{rich(d.decision)}</p>
                  {d.why && <p className="cs-more__why"><span>이유</span>{d.why}</p>}
                </details>
              </div>
              <div className="cs-alt__media">
                {main && <Shot img={main} className="cs-shot--main" />}
                {rest.length > 0 && (
                  <div className="cs-alt__rest">
                    {rest.map((img) => <Shot key={img.src} img={img} />)}
                  </div>
                )}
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
