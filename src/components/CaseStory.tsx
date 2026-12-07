import { Fragment, type ReactNode } from 'react'
import { CaseVideo } from './CaseVideo'
import type { Focus, WorkCase } from '../content/work'
import '../styles/case-story.css'

/* 이야기형 케이스 페이지.
   한 섹션에 메시지 하나: 작은 라벨 → 한 문장 제목 → 두세 줄 설명 → 큰 그림 하나.
   가운데 한 줄로 읽히고, 개선 방안은 지도로 먼저 보여 준 뒤 하나씩 들어가요. */

/** \n 줄바꿈 */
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
    p.startsWith('**') ? (
      <strong key={i}>{p.slice(2, -2)}</strong>
    ) : p.startsWith('==') ? (
      <mark key={i} className="hl">{p.slice(2, -2)}</mark>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  )
}

function Shot({ img, big }: { img: { src: string; alt: string; aspect?: string; focus?: Focus; caption?: string }; big?: boolean }) {
  const f = img.focus
  return (
    <figure className={`cs-shot${big ? ' cs-shot--big' : ''}`}>
      <div className={`cs-shot__frame${f ? ' has-focus' : ''}`}>
        <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
        {f && <span className="cs-shot__focus" aria-hidden="true" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%` }} />}
      </div>
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="cs-label">{children}</p>
}

export function CaseStory({ item, demo }: { item: WorkCase; demo?: ReactNode }) {
  const s = item.story!
  const decisions = item.decisions ?? []
  return (
    <div className="cs">
      {/* 1. 히어로: 상태 배지 + 문장형 제목 + 영상 */}
      <header className="cs-hero page-pad">
        <p className="cs-badge"><i aria-hidden="true" />{s.status}</p>
        <p className="cs-eyebrow">{s.eyebrow}</p>
        <h1 className="cs-headline">{lines(s.headline)}</h1>
      </header>
      {item.heroVideo && (
        <div className="page-pad cs-hero-media">
          <CaseVideo {...item.heroVideo} />
        </div>
      )}

      {/* 2. 개요: 두 문장 + 정보 카드 */}
      <section className="cs-section page-pad" aria-labelledby="cs-overview">
        <div className="cs-col">
          <h2 id="cs-overview" className="cs-label">Overview</h2>
          <p className="cs-lead cs-lead--xl">{rich(item.overviewLead)}</p>
        </div>
        <dl className="cs-facts">
          {s.facts.map((f) => (
            <div key={f.label} className="cs-card">
              <dt className="cs-chip">{f.label}</dt>
              {f.lines.map((l) => <dd key={l}>{l}</dd>)}
            </div>
          ))}
        </dl>
      </section>

      {/* 3. 문제: 한 문장 + 원인 → 결과 + 조건 */}
      <section className="cs-section page-pad" aria-labelledby="cs-problem">
        <div className="cs-col">
          <Label>Problem</Label>
          <h2 id="cs-problem" className="cs-title">{lines(s.problem.title)}</h2>
          <p className="cs-lead">{s.problem.body}</p>
        </div>
        <div className="cs-pain">
          <div className="cs-card">
            <p className="cs-chip">원인</p>
            <p className="cs-pain__text">{s.problem.cause}</p>
          </div>
          <span className="cs-pain__arrow" aria-hidden="true">→</span>
          <div className="cs-card">
            <p className="cs-chip">결과</p>
            <p className="cs-pain__text">{s.problem.effect}</p>
          </div>
        </div>
        <div className="cs-conditions">
          <p className="cs-conditions__label">지켜야 했던 조건</p>
          <ol>
            {s.problem.conditions.map((c, i) => (
              <li key={c}><span>{String(i + 1).padStart(2, '0')}</span>{c}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. 기준 + 개선 방안 지도 (검정 배경으로 "여기부터 해결" 마디) */}
      <section className="cs-dark" aria-labelledby="cs-principle">
        <div className="page-pad">
          <div className="cs-col">
            <Label>Principle</Label>
            <h2 id="cs-principle" className="cs-title cs-title--xl">“{s.principle.title}”</h2>
            <p className="cs-lead">{s.principle.body}</p>
          </div>
          <ol className="cs-map">
            {decisions.map((d, i) => (
              <li key={d.title}>
                <a href={`#cs-d${i + 1}`} className="cs-map__item">
                  <span className="cs-map__no">{i + 1}</span>
                  <span className="cs-map__body">
                    <span className="cs-chip">{d.issue}</span>
                    <span className="cs-map__title">{d.title}</span>
                  </span>
                  <span className="cs-map__go" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. 개선 방안: 섹션마다 제목 + 설명 + 큰 그림 하나, 나머지는 작게 */}
      {decisions.map((d, i) => {
        const [main, ...rest] = d.figure.images
        return (
          <section key={d.title} id={`cs-d${i + 1}`} className="cs-section page-pad" aria-labelledby={`cs-d${i + 1}-t`}>
            <div className="cs-col">
              <p className="cs-step"><span>{String(i + 1).padStart(2, '0')}</span>개선 방안</p>
              <h2 id={`cs-d${i + 1}-t`} className="cs-title">{d.title}</h2>
              <p className="cs-problem"><span>문제</span>{d.problem}</p>
              <p className="cs-lead">{rich(d.decision)}</p>
            </div>
            {main && <Shot img={main} big />}
            {rest.length > 0 && (
              <div className={`cs-rest cs-rest--${rest.length}`}>
                {rest.map((img) => <Shot key={img.src} img={img} />)}
              </div>
            )}
          </section>
        )
      })}

      {/* 6. 결과: 큰 숫자 카드 + 권한 데모 */}
      <section className="cs-section page-pad" aria-labelledby="cs-impact">
        <div className="cs-col">
          <Label>Impact</Label>
          <h2 id="cs-impact" className="cs-title">{s.impact.title}</h2>
          <p className="cs-lead">{s.impact.body}</p>
        </div>
        <ul className="cs-numbers">
          {s.impact.numbers.map((n) => (
            <li key={n.label} className="cs-card">
              <p className="cs-chip">{n.label}</p>
              <p className="cs-number">{n.value}</p>
            </li>
          ))}
        </ul>
        {demo && <div className="cs-demo">{demo}</div>}
      </section>

      {/* 7. 결과물 */}
      {item.outputs && (
        <section className="cs-section page-pad" aria-labelledby="cs-outputs">
          <div className="cs-col">
            <Label>Outputs</Label>
            <h2 id="cs-outputs" className="cs-title">그 밖에 설계한 화면</h2>
          </div>
          <div className="cs-outputs">
            {item.outputs.map((o) => <Shot key={o.src} img={{ ...o }} />)}
          </div>
        </section>
      )}

      {/* 8. 회고 */}
      {item.retro?.points && (
        <section className="cs-section page-pad" aria-labelledby="cs-retro">
          <div className="cs-col">
            <Label>Retrospective</Label>
            <h2 id="cs-retro" className="cs-title">돌아보며</h2>
          </div>
          <ol className="cs-retro">
            {item.retro.points.map((p) => (
              <li key={p.label} className="cs-card">
                <p className="cs-chip">{p.label}</p>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
