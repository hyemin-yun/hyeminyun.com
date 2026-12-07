import { Fragment, useState, type CSSProperties, type ReactNode } from 'react'
import type { Focus, WorkCase } from '../content/work'
import { Diagram } from './CaseDiagrams'
import '../styles/case-story.css'

/* 랜딩페이지형 케이스 페이지.
   섹션마다 같은 위계: 작은 색 라벨 → 굵은 제목(핵심어만 케이스 색) → 회색 설명 → 도식 → 실제 화면.
   몇 초만 훑어도 제목과 도식만으로 이야기가 읽히게 해요. */

/** \n 줄바꿈, ==핵심어== 케이스 색, **굵게** */
function rich(text: string): ReactNode {
  return text.split('\n').map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {line.split(/(\*\*.+?\*\*|==.+?==)/).map((p, i) =>
        p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('==') ? <em key={i} className="cs-key">{p.slice(2, -2)}</em> : <Fragment key={i}>{p}</Fragment>,
      )}
    </Fragment>
  ))
}

type Img = { src: string; alt: string; aspect?: string; focus?: Focus; caption?: string }

function Shot({ img }: { img: Img }) {
  const f = img.focus
  return (
    <figure className="cs-shot">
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

/** 라벨 · 제목 · 설명 묶음 */
function Head({ kicker, title, body, id, center }: { kicker: string; title: string; body?: string; id: string; center?: boolean }) {
  return (
    <div className={`cs-head${center ? ' cs-head--center' : ''}`}>
      <p className="cs-kicker">{kicker}</p>
      <h2 id={id} className="cs-h2">{rich(title)}</h2>
      {body && <p className="cs-desc">{rich(body)}</p>}
    </div>
  )
}

export function CaseStory({ item, demo }: { item: WorkCase; demo?: ReactNode }) {
  const s = item.story!
  const o = s.overview
  const decisions = item.decisions ?? []
  return (
    <div className="cs">
      {/* 1. 히어로: 배지 · 제목 · 앱 영상 */}
      <header className="page-pad">
        <div className="cs-hero">
          <p className="cs-badge"><i aria-hidden="true" />{s.badge}</p>
          <h1 className="cs-headline">{rich(s.headline)}</h1>
          {item.heroVideo && (
            <div className="cs-hero__stage">
              <HeroVideo v={item.heroVideo} />
            </div>
          )}
        </div>
      </header>

      {/* 2. 개요: 왼쪽 글 · 오른쪽 숫자 카드 */}
      <section className="cs-section page-pad cs-overview" aria-labelledby="cs-overview">
        <div>
          <Head kicker="Overview" title={o.title} body={o.body} id="cs-overview" />
          <dl className="cs-facts">
            {o.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="cs-bento">
          {o.stats.map((n) => (
            <li key={n.label}>
              <p className="cs-bento__label"><i aria-hidden="true" />{n.label}</p>
              <p className="cs-bento__value">{n.value}</p>
              <p className="cs-bento__note">{n.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. 문제: 왼쪽 제목 · 오른쪽 설명 */}
      <section className="cs-section page-pad cs-problem" aria-labelledby="cs-problem">
        <Head kicker="Problem" title={s.problem.title} id="cs-problem" />
        <p className="cs-problem__body">{rich(s.problem.body)}</p>
      </section>

      {/* 4. 기준: 가운데 제목 + 프로세스 도식 */}
      <section className="cs-section cs-section--tight page-pad" aria-labelledby="cs-principle">
        <Head kicker="Principle" title={s.principle.title} body={s.principle.body} id="cs-principle" center />
        <Diagram k={s.principle.diagram} />
      </section>

      {/* 5. 개선 방안: 제목 + 도식 + 실제 화면 */}
      {decisions.map((d, i) => {
        const sol = s.solutions[i]
        if (!sol) return null
        const id = `cs-d${i + 1}`
        const shots = [...d.figure.images, ...(d.figure.after ?? [])]
        const layout = sol.diagram ? (sol.layout ?? 'center') : 'center'
        return (
          <section key={d.title} id={id} className={`cs-section page-pad cs-sol cs-sol--${layout}${sol.diagram ? '' : ' cs-sol--shots'}`} aria-labelledby={`${id}-t`}>
            <div className="cs-sol__main">
              <Head kicker={`Solution ${String(i + 1).padStart(2, '0')}`} title={sol.title} body={sol.body} id={`${id}-t`} center={layout === 'center'} />
              {sol.diagram && <Diagram k={sol.diagram} />}
            </div>
            <div className="cs-evidence">
              {sol.diagram && <p className="cs-evidence__label">실제 화면</p>}
              <div className={`cs-evidence__row${shots.length === 1 ? ' cs-evidence__row--one' : ''}`} style={{ '--cols': Math.min(shots.length, 3) } as CSSProperties}>
                {shots.map((img) => <Shot key={img.src} img={img} />)}
              </div>
            </div>
          </section>
        )
      })}

      {/* 6. 결과: 트리 도식 + 권한 데모 */}
      <section className="cs-section page-pad" aria-labelledby="cs-impact">
        <Head kicker="Impact" title={s.impact.title} body={s.impact.body} id="cs-impact" center />
        {s.impact.diagram && <Diagram k={s.impact.diagram} />}
        {item.compare && (
          <ul className="cs-compare">
            {item.compare.map((c) => (
              <li key={c.title}>
                <p className="cs-compare__title">{c.title}</p>
                <p className="cs-compare__note">{c.note.replace(/\n/g, ' ')}</p>
                <div className="cs-compare__shots">
                  <figure>
                    <img src={c.before.src} alt={c.before.alt} loading="lazy" width={390} height={844} />
                    <figcaption>Before · AI로만 만든 화면</figcaption>
                  </figure>
                  <figure>
                    <img src={c.after.src} alt={c.after.alt} loading="lazy" width={390} height={844} />
                    <figcaption>After · 다시 설계한 화면</figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ul>
        )}
        {demo && <div className="cs-demo">{demo}</div>}
      </section>

      {/* 7. 회고 */}
      {item.retro?.points && (
        <section className="cs-section cs-section--tight page-pad" aria-labelledby="cs-retro">
          <p className="cs-kicker" id="cs-retro">Retrospective</p>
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
