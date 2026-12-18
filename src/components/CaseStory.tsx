import { Fragment, useState, type CSSProperties, type ReactNode } from 'react'
import type { Focus, WorkCase } from '../content/work'
import { Diagram, type DiagramKey } from './CaseDiagrams'
import { FocusDim } from './FocusDim'
import '../styles/case-story.css'

/* 케이스 이야기 구간 (Problem 부터). 히어로와 개요는 배포 사이트와 같은 틀을 SubPages에서 그려요.
   위계: (라벨) → 제목 → 본문. 흑백 위주, 케이스 색은 원칙 제목의 핵심어와 도식의 핵심 노드에만.
   도식은 화면으로 안 보이는 흐름·규칙에만 쓰고, 나머지는 실제 화면을 크게 보여 줘요.
   메인 케이스(decisions), 짧은 케이스(points), Tools(decisions)가 같은 틀을 써요. */

/** \n 줄바꿈, **굵게**, ==핵심어== (accent일 때만 케이스 색, 아니면 그냥 글자) */
export function rich(text: string, accent = false): ReactNode {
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

export type Img = { src: string; alt: string; aspect?: string; focus?: Focus | Focus[]; caption?: string; video?: string; videoHevc?: string }

function Shot({ img, big }: { img: Img; big?: boolean }) {
  const f = img.focus
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <figure className={`cs-shot${big ? ' cs-shot--big' : ''}`}>
      <div className="cs-shot__frame">
        {img.video ? (
          <video poster={img.src} muted loop playsInline autoPlay={!reduce} controls={reduce} preload="metadata" aria-label={img.alt} width={1600} height={1000}>
            {img.videoHevc && <source src={img.videoHevc} type='video/mp4; codecs="hvc1"' />}
            <source src={img.video} type="video/mp4" />
          </video>
        ) : (
          <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
        )}
        {f && <FocusDim focus={f} aspect={img.aspect} />}
      </div>
      {img.caption && <figcaption className="body-s muted">{img.caption}</figcaption>}
    </figure>
  )
}

export function Label({ children, id }: { children: ReactNode; id?: string }) {
  return <p id={id} className="mono-l muted caps cs-label">({children})</p>
}

export function StoryProblem({ title, body, constraints, constraintsLabel }: { title: string; body: string; constraints?: { id: string; text: string }[]; constraintsLabel?: string }) {
  return (
    <section className="cs-section page-pad cs-problem" aria-labelledby="cs-problem">
      <div>
        <Label>Problem</Label>
        <h2 id="cs-problem" className="h1 cs-title">{rich(title)}</h2>
      </div>
      <div className="cs-problem__side">
        <p className="body-l">{rich(body)}</p>
        {constraints && constraints.length > 0 && (
          <>
            {constraintsLabel && <p className="mono-l muted cs-constraints__label">{constraintsLabel}</p>}
            <dl className="cs-constraints">
              {constraints.map((c) => (
                <div key={c.id}>
                  <dt className="mono-s muted">{c.id}</dt>
                  <dd className="body-m">{c.text.replace(/ /g, ' ')}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </section>
  )
}

export type StoryItem = { title: string; basis?: string; problem?: string; decision?: string; why?: string; shots: Img[]; side?: boolean; diagram?: DiagramKey; extra?: ReactNode }

/** 방안 하나: 제목 → 돌아보기 · 개선 방안 · 이유 → (도식) → 큰 화면 1장 + 작은 보조 */
export function StorySolution({ s, label, id }: { s: StoryItem; label: string; id: string }) {
  const [main, ...rest] = s.shots
  const cells = (
    [
      ['돌아보기', s.problem, false],
      ['개선 방안', s.decision, true],
      ['이유', s.why, false],
    ] as const
  ).filter(([, v]) => v)
  return (
    <section id={id} className="cs-section page-pad cs-sol" aria-labelledby={`${id}-t`}>
      <Label>{label}</Label>
      <h2 id={`${id}-t`} className="h1 cs-title">{rich(s.title)}</h2>
      {s.basis && <p className="mono-l cs-basis"><span className="muted">운영팀에게 들은 것</span> {s.basis}</p>}
      <dl className="decision__cells cs-cells" style={{ '--cols': cells.length } as CSSProperties}>
        {cells.map(([l, v, key]) => (
          <div key={l} className={`decision__cell${key ? ' is-key' : ''}`}>
            <dt className="mono-l">{l}</dt>
            <dd className="body-m">{rich(v!.replace(/ /g, ' '))}</dd>
          </div>
        ))}
      </dl>
      {s.diagram && <Diagram k={s.diagram} />}
      {s.side ? (
        <div className="cs-shots">
          <div className="cs-shots__rest cs-shots__rest--side" style={{ '--cols': s.shots.length } as CSSProperties}>
            {s.shots.map((img) => <Shot key={img.src} img={img} />)}
          </div>
        </div>
      ) : main && (
        <div className="cs-shots">
          <Shot img={main} big />
          {rest.length > 0 && (
            <div className="cs-shots__rest" style={{ '--cols': Math.min(rest.length, 3) } as CSSProperties}>
              {rest.map((img) => <Shot key={img.src} img={img} />)}
            </div>
          )}
        </div>
      )}
      {s.extra}
    </section>
  )
}

/** 결과 숫자 줄 */
export function StoryNums({ stats }: { stats: { value: string; label: string; note: string }[] }) {
  return (
    <dl className="cs-nums" style={{ '--cols': Math.max(stats.length, 2) } as CSSProperties}>
      {stats.map((n) => (
        <div key={n.label}>
          <dt className="mono-l muted">{n.label}</dt>
          <dd className="cs-nums__value">{n.value}</dd>
          <dd className="body-s muted">{n.note}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CaseStory({ item, demo, outputs }: { item: WorkCase; demo?: ReactNode; outputs?: ReactNode }) {
  const s = item.story!
  const stats = s.stats ?? []
  const extraResults = (item.results ?? []).filter((r) => !stats.some((n) => n.value === r.value))

  // 메인 케이스는 decisions, 짧은 케이스는 points
  const items: StoryItem[] = item.decisions
    ? item.decisions.map((d) => ({ title: d.title, problem: d.problem, decision: d.decision, why: d.why, shots: [...d.figure.images, ...(d.figure.after ?? [])], side: d.figure.side }))
    : (item.points ?? []).map((pt) => ({ title: pt.title, basis: pt.basis, problem: pt.problem, decision: pt.decision, why: pt.why, shots: pt.image ? [pt.image] : [] }))
  items.forEach((it, i) => {
    const o = s.solutions?.[i]
    if (o?.title) it.title = o.title
    if (o?.diagram) it.diagram = o.diagram
  })
  const short = item.kind === 'short'

  return (
    <div className="cs">
      <StoryProblem title={s.problem.title} body={s.problem.body} constraints={item.context?.constraints} constraintsLabel={item.context?.constraintsLabel} />

      {s.principle && (
        <section className="cs-section page-pad" aria-labelledby="cs-principle">
          <Label>Principle</Label>
          <h2 id="cs-principle" className="h1 cs-title">{rich(s.principle.title, true)}</h2>
          <p className="body-m muted cs-lead">{rich(s.principle.body)}</p>
          <Diagram k={s.principle.diagram} />
        </section>
      )}

      {items.map((it, i) => (
        <StorySolution key={it.title} s={it} id={`cs-d${i + 1}`} label={`${short ? 'Point' : 'Solution'} ${String(i + 1).padStart(2, '0')}`} />
      ))}

      {outputs}

      {s.impact && (
        <section className="cs-section page-pad" aria-labelledby="cs-impact">
          <Label>Impact</Label>
          <h2 id="cs-impact" className="h1 cs-title">{rich(s.impact.title)}</h2>
          <p className="body-l cs-impact__desc">{rich(s.impact.body)}</p>
          {stats.length > 0 && <StoryNums stats={stats} />}
          {extraResults.length > 0 && (
            <ul className="cs-results">
              {extraResults.map((r) => (
                <li key={r.label} className="body-m"><strong>{r.value}</strong> {r.label}</li>
              ))}
            </ul>
          )}
          {s.impact.diagram && <Diagram k={s.impact.diagram} />}
          {item.compare && (
            <ul className={`cs-compare${item.compare.length === 1 ? ' cs-compare--single' : ''}`}>
              {item.compare.map((c) => (
                <li key={c.title}>
                  <p className="cs-compare__title">{c.title}</p>
                  <p className="cs-compare__note">{c.note.replace(/\n/g, ' ')}</p>
                  <div className="cs-compare__shots">
                    <figure>
                      <img src={c.before.src} alt={c.before.alt} loading="lazy" width={390} height={844} />
                      <figcaption>{item.compareLabels?.[0] ?? 'Before · AI로만 만든 화면'}</figcaption>
                    </figure>
                    <figure>
                      <img src={c.after.src} alt={c.after.alt} loading="lazy" width={390} height={844} />
                      <figcaption>{item.compareLabels?.[1] ?? 'After · 다시 설계한 화면'}</figcaption>
                    </figure>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {demo && <div className="cs-demo">{demo}</div>}
        </section>
      )}

      {item.retro && (
        <section className="cs-section page-pad" aria-labelledby="cs-retro">
          <Label id="cs-retro">Retrospective</Label>
          {item.retro.points ? (
            <ol className="retro-points">
              {item.retro.points.map((p) => (
                <li key={p.label} className="retro-points__item">
                  <p className="mono-l muted">{p.label}</p>
                  <p className="body-l">{p.text}</p>
                </li>
              ))}
            </ol>
          ) : (
            <div className="cs-retro">
              {item.retro.body && <p className="h2 cs-retro__quote">{rich(item.retro.body)}</p>}
              {item.retro.next && (
                <div>
                  <p className="mono-l muted">출시 뒤 확인하고 싶은 것</p>
                  <ol className="cs-retro__next">
                    {item.retro.next.map((n) => <li key={n} className="body-m">{n}</li>)}
                  </ol>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
