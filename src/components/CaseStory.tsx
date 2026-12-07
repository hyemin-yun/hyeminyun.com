import { Fragment, type CSSProperties, type ReactNode } from 'react'
import type { Focus, WorkCase } from '../content/work'
import { Diagram } from './CaseDiagrams'
import '../styles/case-story.css'

/* 케이스 이야기 구간 (Problem 부터). 히어로와 개요는 배포 사이트와 같은 틀을 SubPages에서 그려요.
   위계: (라벨) → 제목 → 본문. 흑백 위주, 케이스 색은 원칙 제목의 핵심어와 도식의 핵심 노드에만.
   도식은 화면으로 안 보이는 흐름·규칙에만 쓰고, 나머지는 실제 화면을 크게 보여 줘요. */

/** \n 줄바꿈, **굵게**, ==핵심어== (accent일 때만 케이스 색, 아니면 그냥 글자) */
function rich(text: string, accent = false): ReactNode {
  return text.split('\n').map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {line.split(/(\*\*.+?\*\*|==.+?==)/).map((p, i) =>
        p.startsWith('**') ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : p.startsWith('==') ? (
          accent ? <em key={i} className="cs-key">{p.slice(2, -2)}</em> : <Fragment key={i}>{p.slice(2, -2)}</Fragment>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </Fragment>
  ))
}

type Img = { src: string; alt: string; aspect?: string; focus?: Focus; caption?: string }

function Shot({ img, big }: { img: Img; big?: boolean }) {
  const f = img.focus
  return (
    <figure className={`cs-shot${big ? ' cs-shot--big' : ''}`}>
      <div className="cs-shot__frame">
        <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
        {f && <span className="cs-shot__focus" aria-hidden="true" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%` }} />}
      </div>
      {img.caption && <figcaption className="body-s muted">{img.caption}</figcaption>}
    </figure>
  )
}

function Label({ children, id }: { children: ReactNode; id?: string }) {
  return <p id={id} className="mono-l muted caps cs-label">({children})</p>
}

export function CaseStory({ item, demo, outputs }: { item: WorkCase; demo?: ReactNode; outputs?: ReactNode }) {
  const s = item.story!
  const decisions = item.decisions ?? []
  const stats = s.overview.stats
  const extraResults = (item.results ?? []).filter((r) => !stats.some((n) => n.value === r.value))
  return (
    <div className="cs">
      {/* 문제: 왼쪽 제목, 오른쪽 설명과 조건 */}
      <section className="cs-section page-pad cs-problem" aria-labelledby="cs-problem">
        <div>
          <Label>Problem</Label>
          <h2 id="cs-problem" className="h1 cs-title">{rich(s.problem.title)}</h2>
        </div>
        <div className="cs-problem__side">
          <p className="body-l">{rich(s.problem.body)}</p>
          {item.context && item.context.constraints.length > 0 && (
            <dl className="cs-constraints">
              {item.context.constraints.map((c) => (
                <div key={c.id}>
                  <dt className="mono-s muted">{c.id}</dt>
                  <dd className="body-m">{c.text}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* 원칙: 케이스 색은 여기 핵심어에만 */}
      <section className="cs-section page-pad" aria-labelledby="cs-principle">
        <Label>Principle</Label>
        <h2 id="cs-principle" className="h1 cs-title">{rich(s.principle.title, true)}</h2>
        <p className="body-m muted cs-lead">{rich(s.principle.body)}</p>
        <Diagram k={s.principle.diagram} />
      </section>

      {/* 개선 방안: 제목 → 돌아보기 · 개선 방안 · 이유 → (도식) → 큰 화면 1장 + 보조 */}
      {decisions.map((d, i) => {
        const sol = s.solutions[i]
        if (!sol) return null
        const id = `cs-d${i + 1}`
        const shots = [...d.figure.images, ...(d.figure.after ?? [])]
        const [main, ...rest] = shots
        const cells = (
          [
            ['돌아보기', d.problem, false],
            ['개선 방안', d.decision, true],
            ['이유', d.why, false],
          ] as const
        ).filter(([, v]) => v)
        return (
          <section key={d.title} id={id} className="cs-section page-pad cs-sol" aria-labelledby={`${id}-t`}>
            <Label>Solution {String(i + 1).padStart(2, '0')}</Label>
            <h2 id={`${id}-t`} className="h1 cs-title">{rich(sol.title)}</h2>
            <dl className="decision__cells cs-cells" style={{ '--cols': cells.length } as CSSProperties}>
              {cells.map(([label, v, key]) => (
                <div key={label} className={`decision__cell${key ? ' is-key' : ''}`}>
                  <dt className="mono-l">{label}</dt>
                  <dd className="body-m">{rich(v!)}</dd>
                </div>
              ))}
            </dl>
            {sol.diagram && <Diagram k={sol.diagram} />}
            {main && (
              <div className="cs-shots">
                <Shot img={main} big />
                {rest.length > 0 && (
                  <div className="cs-shots__rest" style={{ '--cols': 3 } as CSSProperties}>
                    {rest.map((img) => <Shot key={img.src} img={img} />)}
                  </div>
                )}
              </div>
            )}
          </section>
        )
      })}

      {outputs}

      {/* 결과: 숫자 줄 → 결과 문장 → 비교·데모 */}
      <section className="cs-section page-pad" aria-labelledby="cs-impact">
        <Label>Impact</Label>
        <h2 id="cs-impact" className="h1 cs-title">{rich(s.impact.title)}</h2>
        <p className="body-m muted cs-lead">{rich(s.impact.body)}</p>
        <dl className="cs-nums">
          {stats.map((n) => (
            <div key={n.label}>
              <dt className="mono-l muted">{n.label}</dt>
              <dd className="cs-nums__value">{n.value}</dd>
              <dd className="body-s muted">{n.note}</dd>
            </div>
          ))}
        </dl>
        {extraResults.length > 0 && (
          <ul className="cs-results">
            {extraResults.map((r) => (
              <li key={r.label} className="body-m"><strong>{r.value}</strong> {r.label}</li>
            ))}
          </ul>
        )}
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

      {item.retro?.points && (
        <section className="cs-section page-pad" aria-labelledby="cs-retro">
          <Label id="cs-retro">Retrospective</Label>
          <ol className="retro-points">
            {item.retro.points.map((p) => (
              <li key={p.label} className="retro-points__item">
                <p className="mono-l muted">{p.label}</p>
                <p className="body-l">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
