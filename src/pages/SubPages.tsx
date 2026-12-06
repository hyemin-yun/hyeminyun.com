import { Fragment, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { SiteHeader } from '../components/SiteHeader'
import { WorkGrid } from '../components/WorkGrid'
import { CaseVideo } from '../components/CaseVideo'
import { BrandPlayground } from '../components/BrandPlayground'
import { ContactSection, Principles, Placeholder, ProfilePhoto, SectionHead, ToolsGrid } from '../components/Sections'
import { ABOUT, COLOPHON_STEPS, TOOLS } from '../content/site'
import { MAIN_SECTIONS, SHORT_SECTIONS, WORK, findCase, type Focus, type WorkCase } from '../content/work'
import { usePageTitle } from './usePageTitle'

/* 섹션 머리 이름. 맥락은 레퍼런스처럼 문제 정의로 읽히게 해요 */
const SECTION_LABELS: Record<string, string> = {
  Context: 'Problem · 문제 정의',
  Points: 'Solutions · 개선 방안',
  Results: 'Results · 결과',
  Result: 'Result · 결과',
  Retrospective: 'Retrospective · 회고',
}

/* 포인트 안의 짧은 인터랙션 영상. 동작 줄이기를 켠 사람에게는 자동 재생하지 않고 재생 버튼을 보여 줘요 */
function PointVideo({ src, srcHevc, poster, label, width = 1600, height = 1000 }: { src: string; srcHevc?: string; poster: string; label: string; width?: number; height?: number }) {
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <video poster={poster} muted loop playsInline autoPlay={!reduce} controls={reduce} preload="metadata" aria-label={label} width={width} height={height}>
      {srcHevc && <source src={srcHevc} type='video/mp4; codecs="hvc1"' />}
      <source src={src} type="video/mp4" />
    </video>
  )
}

/* Home 말고 나머지 페이지들. 지금은 와이어프레임 수준이에요. */

/** ==문구== 를 라임 형광펜으로 강조해요. 문장에서 가장 중요한 부분 하나만 칠해요 */
function Hl({ text }: { text: string }) {
  const parts = text.split(/==(.+?)==/)
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i} className="hl">{nb(p)}</mark> : <Fragment key={i}>{nb(p)}</Fragment>))}</>
}

/** 애매한 줄바꿈 막기: 짧은 괄호 묶음 "(2026년 10월 출시)"와 "40여 개" 같은 숫자+단위는 한 덩어리로 둔다 */
const NOBR = /(\([^()]{1,26}\)|\d[\d.,]*여? (?:개|건|가지|명|곳|단계|모드))/
function nb(text: string): ReactNode {
  const parts = text.split(NOBR)
  if (parts.length === 1) return text
  return parts.map((p, i) => (i % 2 ? <span key={i} className="nobr">{p}</span> : p))
}

/** **핵심 구절** 만 검정 굵게. 회색 본문 안에서 눈이 먼저 가는 곳을 하나둘 만들어요 */
function rich(text: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/)
  if (parts.length === 1) return nb(text)
  return parts.map((p, i) => (i % 2 ? <strong key={i} className="em">{nb(p)}</strong> : <Fragment key={i}>{nb(p)}</Fragment>))
}

/** 그림 한 장: focus가 있으면 그 영역만 밝게 두고 케이스 색 선으로 묶어요 */
function FigImg({ img }: { img: { src: string; alt: string; aspect?: string; focus?: Focus } }) {
  const f = img.focus
  return (
    <div className={`fig-img${f ? ' fig-img--focus' : ''}`}>
      <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
      {f && <span className="fig-img__focus" aria-hidden="true" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%` }} />}
    </div>
  )
}

function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      <SiteHeader className="page-pad page__header" />
      {children}
    </div>
  )
}

/* ── /work ── */

/** "a, b(c, d), e" → 항목 단위로만 줄바꿈되게 쪼갠다 (괄호 안 쉼표는 유지) */
function metaItems(value: string) {
  const parts: string[] = []
  let depth = 0, cur = ''
  for (let i = 0; i < value.length; i++) {
    const ch = value[i]
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0 && value[i + 1] === ' ') { parts.push(cur); cur = ''; i++; continue }
    cur += ch
  }
  parts.push(cur)
  if (parts.length < 2) return value
  return parts.map((t, i) => (
    <Fragment key={i}><span className="meta-item">{t}{i < parts.length - 1 ? ',' : ''}</span>{i < parts.length - 1 ? ' ' : ''}</Fragment>
  ))
}

export function WorkIndexPage() {
  usePageTitle('Work')
  return (
    <PageShell>
      <WorkGrid />
      <ContactSection />
    </PageShell>
  )
}

/* 버튼으로 같은 화면의 권한별 모습을 바꿔 보는 작은 데모 */
function RoleDemo({ demo }: { demo: NonNullable<WorkCase['demo']> }) {
  const [active, setActive] = useState(0)
  const cur = demo.options[active]
  return (
    <div className="role-demo">
      <div className="role-demo__bar">
        <p className="body-m muted">{nb(demo.note)}</p>
        <div className="role-demo__switch" role="group" aria-label={demo.label}>
          {demo.options.map((o, i) => (
            <button key={o.name} type="button" className="mono-l" aria-pressed={i === active} onClick={() => setActive(i)}>
              {o.name}
            </button>
          ))}
        </div>
      </div>
      <figure className="role-demo__stage">
        {demo.options.map((o, i) => (
          <img key={o.src} src={o.src} alt={i === active ? o.alt : ''} aria-hidden={i !== active} className={i === active ? 'is-active' : ''} loading="lazy" width={2880} height={1800} />
        ))}
        <figcaption className="visually-hidden" aria-live="polite">{cur.name} 화면</figcaption>
      </figure>
    </div>
  )
}

/* 반경 규칙을 직접 만져 보는 데모: 컨트롤 반경 = 높이 × 0.25 (6~16), 안쪽 반경 = 바깥 반경 − 여백 */
function RadiusDemo({ note }: { note: string }) {
  const [h, setH] = useState(40)
  const [pad, setPad] = useState(6)
  const r = Math.min(16, Math.max(6, Math.round(h * 0.25)))
  const outer = 12
  const inner = Math.max(0, outer - pad)
  return (
    <div className="radius-demo">
      <p className="body-m muted radius-demo__note">{note}</p>
      <div className="radius-demo__grid">
        <figure className="radius-demo__stage">
          <div className="radius-demo__btn" style={{ height: h, borderRadius: r, paddingInline: h * 0.5 }}>저장하기</div>
          <figcaption className="mono-l">높이 {h} × 0.25 → 반경 {r}</figcaption>
          <label className="radius-demo__ctl body-s">
            컨트롤 높이
            <input type="range" min={24} max={64} step={4} value={h} onChange={(e) => setH(Number(e.target.value))} />
          </label>
        </figure>
        <figure className="radius-demo__stage">
          <div className="radius-demo__panel" style={{ borderRadius: outer, padding: pad }}>
            {['캘린더', '이모지 검색', '계산기'].map((t, i) => (
              <div key={t} className={`radius-demo__row${i === 0 ? ' is-on' : ''}`} style={{ borderRadius: inner }}>{t}</div>
            ))}
          </div>
          <figcaption className="mono-l">패널 {outer} − 여백 {pad} → 안쪽 {inner}</figcaption>
          <label className="radius-demo__ctl body-s">
            패널 여백
            <input type="range" min={2} max={10} step={1} value={pad} onChange={(e) => setPad(Number(e.target.value))} />
          </label>
        </figure>
      </div>
    </div>
  )
}

/* 결정 하나: 제목 → 문제 · 결정 · 이유 (비어 있는 칸은 생략) → 그림 */
function Wrap({ when, className, children }: { when: boolean; className: string; children: ReactNode }) {
  return when ? <div className={className}>{children}</div> : <>{children}</>
}

/** 결정마다 배치를 바꿔 같은 틀이 반복되지 않게 (흐름은 항상 돌아보기 → 개선 방안) */
const DECISION_LAYOUTS = ['split', 'around', 'side', 'contrast'] as const

function ContextBlock({ ctx }: { ctx: NonNullable<WorkCase['context']>; layout?: string }) {
  // 2026-12-06: 제목은 왼쪽, 본문과 목표, 조건은 오른쪽에 0.5px 선으로만 나눠요.
  // pain은 본문과 같은 이야기라 화면에는 내지 않아요 (데이터는 남겨 둠).
  return (
    <div className="ctx">
      <h3 className="h1 ctx__heading"><Hl text={ctx.heading} /></h3>
      <div className="ctx__side">
        <p className="body-l ctx__body"><Hl text={ctx.body} /></p>
        {ctx.hypothesis && (
          <div className="ctx__row">
            <p className="mono-l muted">Goal · 목표</p>
            <p className="body-m ctx__goal">{nb(ctx.hypothesis)}</p>
          </div>
        )}
        <div className="ctx__row">
          <p className="mono-l muted">{ctx.constraintsLabel ?? 'Constraints · 조건'}</p>
          <dl className="ctx__list">
            {ctx.constraints.map((c) => (
              <div key={c.id}>
                <dt className="mono-s muted">{c.id}</dt>
                <dd className="body-m">{nb(c.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}

type Card = NonNullable<NonNullable<WorkCase['decisions']>[number]['figure']['cards']>[number]

/** 이미지 대신 HTML로 그리는 그림 카드 */
function FigCard({ c }: { c: Card }) {
  return (
    <div className={`figure-card${c.flow ? ' figure-card--flow' : ''}${c.check ? ' figure-card--check' : ''}${c.stack ? ' figure-card--stack' : ''}${c.items.length > 5 ? ' figure-card--dense' : ''}`}>
      <p className="mono-l muted">{c.title}</p>
      {c.stat ? (
        <dl className="figure-card__stats">
          {c.items.map((it) => {
            const [v, l] = it.split('|')
            return (
              <div key={it}>
                <dt className="body-s muted">{l}</dt>
                <dd>{v}</dd>
              </div>
            )
          })}
        </dl>
      ) : (
        <ol>
          {c.items.map((it) => (
            <li key={it} className="body-m">{it}</li>
          ))}
        </ol>
      )}
      {c.check && <p className="figure-card__note">{c.check}</p>}
    </div>
  )
}

function DecisionBlock({ d, layout = 'split', annotated = false, n }: { d: NonNullable<WorkCase['decisions']>[number]; layout?: (typeof DECISION_LAYOUTS)[number]; annotated?: boolean; n?: number }) {
  const ord = annotated && n ? ` ${String(n).padStart(2, '0')}` : ''
  const text = annotated ? rich : nb
  // 그림과 캡션에는 a·b·c 같은 순번 표시를 달지 않아요
  const cap = (c: string | undefined) => c && <p className="body-s">{nb(c)}</p>
  const cells = [
    ['Problem', '문제', d.problem],
    ['Decision', '결정', d.decision],
    ['Why', '이유', d.why],
  ].filter(([, , text]) => text)
  const table = d.table && (
        <div className="role-table-wrap">
          <table className="role-table">
            <caption className="body-s muted">{nb(d.table.caption)}</caption>
            <thead>
              <tr>
                <th scope="col" className="mono-l">기능</th>
                {d.table.columns.map((c) => (
                  <th key={c} scope="col" className="mono-l">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.table.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="body-m">{nb(r.label)}</th>
                  {r.values.map((v, vi) => (
                    <td key={vi} className={v === '●' ? 'is-on' : 'is-off'}>
                      <span aria-hidden="true">{v}</span>
                      <span className="visually-hidden">{v === '●' ? '쓸 수 있음' : '안 보임'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
  )
  if (annotated) {
    // 짧은 케이스와 같은 틀: 큰 제목 하나 → 대표 그림 한 장 → 돌아보기 · 개선 방안 · 이유 세 칸.
    // 나머지 그림은 대표 그림 아래 작은 줄에 둬요
    // r: 그림의 높이/너비 비율. 아래 끝을 맞추는 계산에 씀
    const ratio = (aspect?: string) => {
      const m = aspect?.match(/([\d.]+)\s*\/\s*([\d.]+)/)
      return m ? Number(m[2]) / Number(m[1]) : 0.625
    }
    const items: { key: string; node: ReactNode; caption?: string; r: number }[] = [
      ...d.figure.images.map((img) => ({ key: img.src, node: <FigImg img={img} />, caption: img.caption, r: ratio(img.aspect) })),
      ...(d.figure.cards ?? []).map((c) => ({ key: c.title, node: <FigCard c={c} />, caption: c.caption, r: 0.625 })),
      ...(d.figure.after ?? []).map((img) => ({ key: img.src, node: <FigImg img={img} />, caption: img.caption, r: 0.625 })),
    ]
    const [main, ...rest] = items
    const figCaption = d.figure.caption.replace(/^Fig\.\s*\d+\s+/, '')
    // 변주: 위 그림(lead) → 왼쪽 글·오른쪽 그림(side) → 그림 나란히(row)
    const variant = (['lead', 'side', 'row'] as const)[((n ?? 1) - 1) % 3]
    const shown = variant === 'row' && rest.length > 0 && rest.length < 3 ? [] : rest
    const rowItems = variant === 'row' && rest.length > 0 && rest.length < 3 ? items : null
    // lead: 대표 그림 옆에 나머지를 세로로 쌓되, 양쪽 아래 끝이 같은 높이에서 끝나도록 오른쪽 폭을 계산
    const restR = rest.reduce((a, it) => a + it.r, 0)
    const leadSide = variant === 'lead' && rest.length > 0 && main.r / (main.r + restR) >= 0.28
    const mediaStyle = leadSide
      ? ({ '--r0': main.r, '--R': restR, '--n': rest.length, '--m0': main.caption || figCaption ? 1 : 0, '--k': rest.filter((it) => it.caption).length } as React.CSSProperties)
      : undefined
    return (
      <div className="decision decision--point">
        <div className={`points__item dp dp--${variant}`}>
          <div className="points__head">
            <p className="mono-l points__no">개선 방안{ord}</p>
            <h3 className="h1 points__title">{d.title}</h3>
          </div>
          <div className={`points__media dp__media${leadSide ? ' dp__media--side' : ''}`} style={mediaStyle}>
            {rowItems ? (
              <ul className="dp__rest dp__rest--all" style={{ '--n': rowItems.length } as React.CSSProperties}>
                {rowItems.map((it, k) => (
                  <li key={it.key}>
                    {it.node}
                    {(k === 0 ? it.caption || figCaption : it.caption) && <p className="body-s muted">{nb((k === 0 ? it.caption || figCaption : it.caption) as string)}</p>}
                  </li>
                ))}
              </ul>
            ) : (<>
            <figure className="dp__main">
              {main ? main.node : <Placeholder label="이미지 준비 중" className="decision__placeholder" />}
              {(main?.caption || figCaption) && <figcaption className="body-s muted">{nb(main?.caption || figCaption)}</figcaption>}
            </figure>
            {shown.length > 0 && (
              <ul className="dp__rest" style={{ '--n': shown.length } as React.CSSProperties}>
                {shown.map((it) => (
                  <li key={it.key}>
                    {it.node}
                    {it.caption && <p className="body-s muted">{nb(it.caption)}</p>}
                  </li>
                ))}
              </ul>
            )}
            </>)}
          </div>
          <dl className="points__cells">
            <div className="points__cell">
              <dt className="mono-l">돌아보기</dt>
              {d.issue && <dd className="h3 points__issue">{d.issue}</dd>}
              <dd className="body-m">{rich(d.problem)}</dd>
            </div>
            <div className="points__cell is-key">
              <dt className="mono-l">개선 방안</dt>
              <dd className="body-m">{rich(d.decision)}</dd>
            </div>
            {d.why && (
              <div className="points__cell">
                <dt className="mono-l">이유</dt>
                <dd className="body-m">{nb(d.why)}</dd>
              </div>
            )}
          </dl>
        </div>
        {table}
      </div>
    )
  }
  return (
    <div className={`decision${d.issue ? ` decision--story decision--${layout}` : ''}`}>
      <Wrap when={!!d.issue && layout === 'side'} className="story__row">
      {d.issue ? (
        // 레퍼런스처럼 "돌아보기 → 개선 방안" 두 단계로 읽히게: 문제를 주장하는 제목, 그다음 해결 제목
        <Wrap when={layout === 'side'} className="story__col">
          <div className="story__step story__step--before">
            <p className="mono-l story__eyebrow">돌아보기{ord}</p>
            <h3 className="h2 story__title">{d.issue}</h3>
            <p className="body-m">{text(d.problem)}</p>
          </div>
          <div className="story__step story__step--after">
            <p className="mono-l story__eyebrow">개선 방안{ord}</p>
            <h3 className="h2 story__title">{d.title}</h3>
            <p className="body-m">{text(d.decision)}</p>
            {d.why && (
              <p className="body-s story__why">
                <span className="mono-l">이유</span>
                <span>{nb(d.why)}</span>
              </p>
            )}
          </div>
        </Wrap>
      ) : (
        <>
          <h3 className="h2 decision__title">{d.title}</h3>
          <dl className="decision__cells" style={{ '--cols': cells.length } as React.CSSProperties}>
            {cells.map(([en, ko, text]) => (
              <div key={en} className={`decision__cell${en === 'Decision' ? ' is-key' : ''}`}>
                <dt className="mono-l">
                  {en} <span className="muted">{ko}</span>
                </dt>
                <dd className="body-m">{text}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <figure className="decision__figure">
        {d.figure.cards?.length ? (
          <ul className="decision__images">
            {d.figure.images.map((img) => (
              <li key={img.src}>
                {annotated ? (
                  <>
                    <FigImg img={img} />
                    {cap(img.caption)}
                  </>
                ) : (
                  <>
                    <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
                    {img.caption && <p className="body-s">{nb(img.caption)}</p>}
                  </>
                )}
              </li>
            ))}
            {d.figure.cards.map((c) => (
              <li key={c.title}>
                <FigCard c={c} />
                {cap(c.caption)}
              </li>
            ))}
            {d.figure.after?.map((img) => (
              <li key={img.src}>
                {annotated ? <FigImg img={img} /> : <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} />}
                {cap(img.caption)}
              </li>
            ))}
          </ul>
        ) : d.figure.images.length ? (
          // 같은 크기 프레임 3개를 나란히. 프레임마다 해당 기능 쪽으로 확대하고 나머지는 어둡게 처리한 이미지예요
          <ul className="decision__images">
            {d.figure.images.map((img) => (
              <li key={img.src}>
                {annotated ? (
                  <>
                    <FigImg img={img} />
                    {cap(img.caption)}
                  </>
                ) : (
                  <>
                    <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} style={img.aspect ? { aspectRatio: img.aspect } : undefined} />
                    {img.caption && <p className="body-s">{nb(img.caption)}</p>}
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder label="이미지 준비 중" className="decision__placeholder" />
        )}
        {d.figure.caption && <figcaption className="body-s muted">{nb(d.figure.caption)}</figcaption>}
      </figure>
      </Wrap>
      {table}
    </div>
  )
}

/* ── /work/:slug ── */
export function CasePage() {
  const { slug } = useParams()
  const item = findCase(slug)
  usePageTitle(item?.title ?? 'Not found')
  if (!item) return <NotFoundPage />

  const index = WORK.indexOf(item)
  // 케이스마다 배치 조합이 달라지도록 순서를 밀어요 (같은 모양이 페이지마다 반복되지 않게)
  const POINT_LAYOUTS = ['split', 'bento', 'wide', 'number', 'flip', 'center']
  const ctxLayout = ['card', 'split', 'quote', 'card', 'quote', 'split', 'card'][index % 7]
  const resLayout = index % 2 ? 'line' : 'tiles'
  const retroLayout = index % 2 ? 'cols' : 'quote'
  const next = WORK[(index + 1) % WORK.length]
  // 결정 개수가 케이스마다 달라서 Decision 칸은 데이터 수만큼 만들어요
  const decisionNames = (item.decisions ?? [0, 0, 0]).map((_, i) => `Decision ${String(i + 1).padStart(2, '0')}`)
  const sections =
    item.kind === 'main'
      ? MAIN_SECTIONS.flatMap((n) => (n === 'Decision 01' ? decisionNames : n.startsWith('Decision') ? [] : n === 'Interactive demo' && !item.demo && !item.radiusDemo ? [] : [n]))
      : SHORT_SECTIONS.filter(
          (n) =>
            (n === 'Visual' && item.results) ||
            (n === 'Context' && item.context) ||
            (n === 'Points' && item.points) ||
            (n === 'Outputs' && item.outputs) ||
            (n === 'Retrospective' && item.retro),
        )

  return (
    <PageShell>
      <article
        className={`case-page${item.annotated ? ' case-page--annotated' : ''}${item.figurePanel ? ' case-page--panel' : ''}`}
        key={item.slug}
        style={{ '--brand': item.brand ?? '#6b6b70' } as React.CSSProperties}
      >
        <header className="case-hero page-pad">
          <h1 className="display">{item.heroTitle}</h1>
          <div className="case-hero__strip">
            <p className="mono-l">{item.heroLabel}</p>
            <p className="pill-lg">{item.heroPill}</p>
            <p className="pill-lg">{item.dates[0]}</p>
            <p className="mono-l">By Hyemin Yun</p>
          </div>
          {item.note && <p className="case-hero__note body-s muted">{nb(item.note)}</p>}
        </header>

        <div className="page-pad case-hero-media">
          {item.heroImage ? (
            <div className="case-visual case-stage">
              <div className="browser-mock">
                <div className="browser-mock__bar" aria-hidden="true">
                  <span className="browser-mock__dots"><i /><i /><i /></span>
                  {item.heroImage.url && <span className="browser-mock__url">{item.heroImage.url}</span>}
                </div>
                <img className="case-video" src={item.heroImage.src} alt={item.heroImage.alt} width={1600} height={1000} />
              </div>
            </div>
          ) : item.heroVideo ? (
            <CaseVideo {...item.heroVideo} />
          ) : (
            <Placeholder label="hero visual" className="case-visual" />
          )}
        </div>

        <section className="overview page-pad" aria-labelledby="overview-label">
          <p id="overview-label" className="mono-l muted caps">
            (Overview)
          </p>
          <div className="overview__text">
            <p className="body-l"><Hl text={item.overviewLead} /></p>
            {item.overviewBody && <p className="body-m muted">{nb(item.overviewBody)}</p>}
            {item.site && (
              <a className="site-btn" href={item.site.href} target="_blank" rel="noreferrer">
                {item.site.label} 사이트 보기 <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (새 창)</span>
              </a>
            )}
          </div>
          <dl className="meta-table">
            {item.meta.map((m) => (
              <div key={m.label} className="meta-table__row">
                <dt className="mono-s muted">{m.label}</dt>
                <dd className={`body-s${m.unconfirmed ? ' accent' : ''}`}>{metaItems(m.value)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Figma 케이스 페이지와 같은 섹션 순서. 내용은 아직 자리표시 */}
        {sections.map((name, i) => (
          <section
            key={name}
            className={`wire-section page-pad wire-section--${name.toLowerCase().replace(/\s+/g, '-')}${
              name.startsWith('Decision') && !item.annotated && Number(name.slice(-2)) % 2 === 0 ? ' wire-section--panel' : ''
            }`}
          >
            <SectionHead
              title={SECTION_LABELS[name] ?? name}
              aside={<p className="mono-l muted">({String(i + 1).padStart(2, '0')})</p>}
            />
            {name.startsWith('Decision') && item.decisions?.[Number(name.slice(-2)) - 1] ? (
              <DecisionBlock d={item.decisions[Number(name.slice(-2)) - 1]} layout={DECISION_LAYOUTS[(index + Number(name.slice(-2)) - 1) % DECISION_LAYOUTS.length]} annotated={item.annotated} n={Number(name.slice(-2))} />
            ) : name === 'Context' && item.context ? (
              <ContextBlock ctx={item.context} layout={ctxLayout} />
            ) : name === 'Outputs' && item.outputs ? (
              <ul className="outputs">
                {item.outputs.map((o) => (
                  <li key={o.src}>
                    {o.video ? (
                      <PointVideo src={o.video} srcHevc={o.videoHevc} poster={o.src} label={o.alt} />
                    ) : (
                      <img src={o.src} alt={o.alt} loading="lazy" width={1600} height={1000} />
                    )}
                    <p className="body-m">{nb(o.caption)}</p>
                  </li>
                ))}
              </ul>
            ) : name === 'Interactive demo' && item.demo ? (
              <RoleDemo demo={item.demo} />
            ) : name === 'Interactive demo' && item.radiusDemo ? (
              <RadiusDemo note={item.radiusDemo.note} />
            ) : name === 'Validation' && item.validation ? (
              <dl className="validation">
                <div className="decision__cell">
                  <dt className="mono-l">How it was checked <span className="muted">검증</span></dt>
                  <dd className="body-m">{nb(item.validation.checked)}</dd>
                </div>
                <div className="decision__cell">
                  <dt className="mono-l">Limits <span className="muted">한계</span></dt>
                  <dd className="body-m">{nb(item.validation.limits)}</dd>
                </div>
              </dl>
            ) : name === 'Points' && item.points ? (
              <ol className="points">
                {item.points.map((pt, pi) => {
                  // 강약을 주려고 세 가지 배치를 돌아가며 써요: 색 패널 · 넓은 그림 + 카드 · 좌우 반전
                  const variant = POINT_LAYOUTS[(pi + index) % POINT_LAYOUTS.length]
                  const cells = (
                    [
                      ['Problem', '돌아보기', pt.problem],
                      ['Decision', '개선 방안', pt.decision],
                      ['Why', '이유', pt.why],
                    ] as const
                  ).filter(([en, , v]) => v || (en === 'Problem' && pt.issue))
                  return (
                    <li key={pt.title} className={`points__item points__item--${variant}`} data-n={String(pi + 1).padStart(2, '0')}>
                      <div className="points__head">
                        <p className="mono-l points__no">P{String(pi + 1).padStart(2, '0')}</p>
                        <h3 className="h1 points__title">{pt.title}</h3>
                        {pt.basis && <p className="mono-s points__basis"><span className="muted">운영팀</span> {pt.basis}</p>}
                        {pt.body && <p className="body-m">{nb(pt.body)}</p>}
                      </div>
                      <div className="points__media">
                        {pt.table ? (
                          <figure className="pt-table">
                            <div className="pt-table__scroll">
                              <table>
                                <thead><tr>{pt.table.columns.map((c) => <th key={c} scope="col" className="mono-s">{c}</th>)}</tr></thead>
                                <tbody>
                                  {pt.table.rows.map((r, ri) => (
                                    <tr key={ri} className={r[0] && ri > 0 && pt.table!.rows.some((x) => !x[0]) ? 'is-group' : undefined}>
                                      {r.map((c, ci) => {
                                        const [en, ko] = c.split('|')
                                        const body = <>{en}{ko && <span className="pt-table__ko">{ko}</span>}</>
                                        return ci === 0 ? <th key={ci} scope="row" className="body-s">{body}</th> : <td key={ci} className="body-s">{body}</td>
                                      })}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            <figcaption className="mono-s muted">{pt.table.caption}</figcaption>
                          </figure>
                        ) : pt.image?.video ? (
                          <PointVideo src={pt.image.video} srcHevc={pt.image.videoHevc} poster={pt.image.src} label={pt.image.alt} />
                        ) : pt.image && item.annotated && pt.image.focus ? (
                          <FigImg img={pt.image} />
                        ) : pt.image ? (
                          <img src={pt.image.src} alt={pt.image.alt} loading="lazy" width={1600} height={1000} style={pt.image.aspect ? { aspectRatio: pt.image.aspect } : undefined} />
                        ) : null}
                      </div>
                      {cells.length > 0 && (
                        <dl className="points__cells">
                          {cells.map(([en, ko, v]) => (
                            <div key={en} className={`points__cell${en === 'Decision' ? ' is-key' : ''}`}>
                              <dt className="mono-l">
                                {ko}
                              </dt>
                              {en === 'Problem' && pt.issue && <dd className="h3 points__issue">{pt.issue}</dd>}
                              {v && <dd className="body-m">{item.annotated ? rich(v) : v}</dd>}
                            </div>
                          ))}
                        </dl>
                      )}
                    </li>
                  )
                })}
              </ol>
            ) : name === 'Retrospective' && item.retro ? (
              item.retro.points ? (
              <ol className="retro-points">
                {item.retro.points.map((pt) => (
                  <li key={pt.label} className="retro-points__item">
                    <p className="mono-l muted">{pt.label}</p>
                    <p className="body-l">{nb(pt.text)}</p>
                  </li>
                ))}
              </ol>
              ) : (
              <div className={`retro retro--${retroLayout}`}>
                {item.retro.body && <p className="h2 retro__quote"><Hl text={item.retro.body} /></p>}
                {item.retro.next && (
                  <div className="retro__next">
                    <p className="mono-l muted">출시 뒤 확인하고 싶은 것</p>
                    <ol className="retro__cards">
                      {item.retro.next.map((n, ni) => (
                        <li key={n} className="retro__card">
                          <span className="mono-l muted">{String(ni + 1).padStart(2, '0')}</span>
                          <span className="body-m">{n}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
              )
            ) : name === 'Results' && item.compare ? (
              <ul className="compare">
                {item.compare.map((c) => (
                  <li key={c.title} className="compare__pair">
                    <p className="mono-l">{c.title}</p>
                    <div className="compare__shots">
                      <figure>
                        <img src={c.before.src} alt={c.before.alt} loading="lazy" width={390} height={844} />
                        <figcaption className="body-s muted"><span className="mono-l">Before</span>디자이너 없이 AI로만 만든 화면</figcaption>
                      </figure>
                      <figure>
                        <img src={c.after.src} alt={c.after.alt} loading="lazy" width={390} height={844} />
                        <figcaption className="body-s"><span className="mono-l">After</span>다시 설계한 화면</figcaption>
                      </figure>
                    </div>
                    <p className="body-m">{nb(c.note)}</p>
                  </li>
                ))}
              </ul>
            ) : name === 'Visual' && item.results && item.steps ? (
              <div className="steps-cmp">
                <div className="steps-cmp__num">
                  <p className="results__value">{item.results[0].value}</p>
                  <p className="body-m muted">{nb(item.results[0].label)}</p>
                </div>
                <dl className="steps-cmp__rows">
                  {([['Before', '기존', item.steps.before], ['After', '개선', item.steps.after]] as const).map(([en, ko, list]) => (
                    <div key={en} className={`steps-cmp__row steps-cmp__row--${en.toLowerCase()}`}>
                      <dt className="mono-l muted">{en} · {ko} {list.length}단계</dt>
                      <dd>
                        <ol className="steps-cmp__list">
                          {list.map((s) => <li key={s} className="body-s">{s}</li>)}
                        </ol>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (name === 'Results' || name === 'Visual') && item.results ? (
              <ul className={`results results--${resLayout}`}>
                {item.results.map((r) => (
                  <li key={r.label} className="results__item">
                    <p className="results__value">{r.value}</p>
                    <p className="body-m muted">{nb(r.label)}</p>
                  </li>
                ))}
              </ul>
            ) : (
            <div className="wire-section__body">
              <Placeholder label={`${name} · 준비 중`} className="wire-section__visual" />
              <div className="wire-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            )}
          </section>
        ))}

        <nav className="next-case page-pad" aria-label="다음 케이스">
          <p className="mono-l muted caps">(Next)</p>
          <Link className="next-case__link display-sm" to={`/work/${next.slug}`}>
            {next.title} →
          </Link>
        </nav>
      </article>
      <ContactSection />
    </PageShell>
  )
}

/* ── /tools ── */
export function ToolsPage() {
  usePageTitle('Tools')
  return (
    <PageShell>
      <h1 className="sr-only">Tools</h1>
      <div className="page__top-space" />
      <ToolsGrid />
      <ContactSection />
    </PageShell>
  )
}

/* ── /tools/:slug ── */
export function ToolPage() {
  const { slug } = useParams()
  const tool = TOOLS.find((t) => t.slug === slug)
  usePageTitle(tool?.name ?? 'Not found')
  if (!tool) return <NotFoundPage />
  return (
    <PageShell>
      <article className="case-page tool-page">
        <header className="case-hero page-pad">
          <h1 className="display">{tool.name}</h1>
          <div className="case-hero__strip">
            <p className="mono-l">{tool.type}</p>
            <p className="mono-l">By Hyemin Yun</p>
          </div>
        </header>
        {tool.io && (
          <section className="page-pad tool-io" aria-label="넣는 것과 나오는 것">
            <div className="tool-io__in">
              <p className="mono-l muted">Input · 넣는 것</p>
              {tool.io.prompt && (
                <p className="body-m tool-io__prompt">
                  <span className="sr-only">요청 예시: </span>
                  {tool.io.prompt}
                </p>
              )}
              <ol className="tool-io__inputs">
                {tool.io.inputs.map((it) => (
                  <li key={it.label}>
                    <p className="h2">{it.label}</p>
                    <p className="body-s muted-ink">{nb(it.text)}</p>
                  </li>
                ))}
              </ol>
            </div>
            <span className="tool-io__arrow h1" aria-hidden="true">→</span>
            <div className="tool-io__out">
              <p className="mono-l muted">Output · 나오는 것</p>
              <p className="h2">{tool.io.output.label}</p>
              <p className="body-s muted-ink">{nb(tool.io.output.text)}</p>
              {tool.io.output.image && (
                <img className="tool-io__img" src={tool.io.output.image.src} alt={tool.io.output.image.alt} width={1600} height={1000} />
              )}
            </div>
          </section>
        )}
        {tool.video && (
          <section className="page-pad tool-video" aria-labelledby="tool-video-title">
            <p className="mono-l muted">In Figma · 실제로 쓰는 모습</p>
            <h2 id="tool-video-title" className="sr-only">Figma에서 쓰는 모습</h2>
            <div className="case-stage tool-video__stage">
              <PointVideo src={tool.video.src} poster={tool.video.poster} label={tool.video.label} width={tool.video.width} height={tool.video.height} />
            </div>
          </section>
        )}
        {!tool.io && !tool.demo && tool.hero && (
          <div className="page-pad">
            <div className="case-visual tool-hero">
              <img src={tool.hero.src} alt={tool.hero.alt} width={1600} height={1000} />
            </div>
          </div>
        )}
        {tool.context && (
          <section className="page-pad tool-problem">
            <p className="mono-l muted">Problem · 왜 만들었나</p>
            <h2 className="h1 tool-problem__heading"><Hl text={tool.context.heading} /></h2>
            <div className="tool-problem__side">
            <p className="body-l">{nb(tool.context.body)}</p>
            <ul className="tool-problem__constraints">
              {tool.context.constraints.map((c) => (
                <li key={c.id} className="body-s">
                  <span className="mono-s muted">{c.id}</span>
                  {nb(c.text)}
                </li>
              ))}
            </ul>
            </div>
          </section>
        )}
        {tool.demo === 'brand' && (
          <section className="page-pad tool-try" aria-labelledby="tool-try-title">
            <p className="mono-l muted">Try · 직접 써 보기</p>
            <h2 id="tool-try-title" className="sr-only">직접 써 보기</h2>
            <BrandPlayground />
          </section>
        )}
        {tool.decisions && (
          <section className="page-pad tool-steps">
            <SectionHead title="Decisions · 내린 결정" aside={<p className="mono-l muted">(0{tool.decisions.length})</p>} />
            <ol className="tool-steps__list">
              {tool.decisions.map((d, di) => (
                <li key={d.title} className="tool-step">
                  <p className="mono-l tool-step__no">D{String(di + 1).padStart(2, '0')}</p>
                  <div className="tool-step__text">
                    {d.issue && <p className="body-s muted tool-step__issue">{nb(d.issue)}</p>}
                    <h3 className="h2">{d.title}</h3>
                    <p className="body-m">{nb(d.decision)}</p>
                    {d.why && (
                      <p className="body-s tool-step__why">
                        <span className="mono-l muted">이유</span>
                        {nb(d.why)}
                      </p>
                    )}
                  </div>
                  {(d.figure.images.length > 0 || d.figure.cards?.length) && (
                  <div className="tool-step__media">
                    {d.figure.images.map((img) => (
                      <img key={img.src} src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} />
                    ))}
                    {d.figure.cards?.map((c) => (
                      <div key={c.title} className="tool-tree">
                        <p className="mono-l muted">{c.title}</p>
                        <ul className="tool-tree__list mono-l">
                          {c.items.map((it, ii) => (
                            <li key={ii} style={{ paddingLeft: `${(it.length - it.trimStart().length) * 8}px` }}>{it.trim()}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  )}
                  {di === 0 && tool.specs && (
                    <ul className="tool-specs" aria-label="담은 스토어 규격">
                      {tool.specs.stores.map((st) => (
                        <li key={st} className="mono-l tool-specs__store">{st}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
        {(tool.result || tool.retro) && (
          <section className="page-pad tool-end">
            {tool.result && (
              <div className="tool-end__result">
                <p className="mono-l muted">Result · 결과</p>
                <p className="h1">{nb(tool.result)}</p>
              </div>
            )}
            {tool.checklist && (
              <div className="tool-end__check">
                <p className="mono-l muted">{tool.checklist.title}</p>
                <ul className="tool-check">
                  {tool.checklist.items.map((it) => (
                    <li key={it} className="body-s">{nb(it)}</li>
                  ))}
                </ul>
              </div>
            )}
            {tool.retro?.map((pt) => (
              <div key={pt.label} className="tool-end__retro">
                <p className="mono-l muted">{pt.label}</p>
                <p className="body-l">{nb(pt.text)}</p>
              </div>
            ))}
          </section>
        )}
        <div className="page-pad tool-back mono-l">
          <Link to="/tools">← All tools</Link>
        </div>
        {tool.points && (
          <section className="wire-section page-pad">
            <SectionHead title="Points" aside={<p className="mono-l muted">(0{tool.points.length})</p>} />
            <ol className="points">
              {tool.points.map((pt, pi) => (
                <li key={pt.title} className="points__item">
                  <div className="points__text">
                    <p className="mono-l muted">P{String(pi + 1).padStart(2, '0')}</p>
                    <h3 className="h2">{pt.title}</h3>
                    <p className="body-m">{nb(pt.body)}</p>
                  </div>
                  <img src={pt.image.src} alt={pt.image.alt} loading="lazy" width={1600} height={1000} />
                </li>
              ))}
            </ol>
          </section>
        )}
      </article>
      <ContactSection />
    </PageShell>
  )
}

/* ── /about ── */
export function AboutPage() {
  usePageTitle('About')
  return (
    <PageShell>
      <section className="about-intro page-pad">
        <figure className="about-intro__portrait">
          <ProfilePhoto className="about-intro__photo" sizes="(max-width: 1100px) 100vw, 456px" eager />
          <figcaption className="mono-s muted">(Fig.) Hyemin, 2026</figcaption>
        </figure>
        <div className="about-intro__text">
          <p className="mono-l muted caps">(About)</p>
          <h1 className="h1">{ABOUT.headline}</h1>
          <div className="about-intro__cols">
            {ABOUT.paragraphs.map((p) => (
              <p key={p} className="body-m">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="page-pad about-block">
        <SectionHead title="Experience" aside={<p className="h1">2023 ~ Now</p>} />
        <ul className="work-list__rows">
          {ABOUT.experience.map((e) => (
            <li key={e.company} className="work-row">
              <div className="work-row__date work-row__date--end">
                <p className="h2 work-row__years">
                  {e.from}
                  <span className="muted">{e.to}</span>
                </p>
              </div>
              <div className="work-row__title work-row__title--stack">
                <h3 className="h2">{e.company}</h3>
                <p className="mono-s muted">{e.role}</p>
              </div>
              <div className="work-row__desc work-row__desc--stack">
                <p className="body-m">{e.desc}</p>
                <p className="mono-s muted">{e.type}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-pad about-block">
        <SectionHead title="Capabilities" aside={<p className="mono-l muted">(04)</p>} />
        <ul className="card-grid card-grid--4">
          {ABOUT.capabilities.map((c, i) => (
            <li key={c.title} className="card card--cap">
              <h3 className="mono-s">
                (0{i + 1}) {c.title}
              </h3>
              <ul className="body-m card__list">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* 학력·수상: 왼쪽 라벨, 오른쪽에 기관 · 내용 · 연도 */}
      <section className="page-pad about-block" aria-label="Education and awards">
        {ABOUT.records.map((group) => (
          <div key={group.label} className="record-group">
            <h2 className="body-m muted">{group.label}</h2>
            <ul className="record-list">
              {group.items.map((it) => (
                <li key={it.title} className="record-row">
                  <span className="body-m muted">{it.org}</span>
                  <span className="record-row__title">
                    <span className="body-m">{it.title}</span>
                    {it.sub && <span className="body-m muted">{it.sub}</span>}
                  </span>
                  <span className="mono-l muted record-row__year">{it.year}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Principles />
      <ContactSection />
    </PageShell>
  )
}

/* ── /colophon : 이 사이트를 만든 과정 ── */
export function ColophonPage() {
  usePageTitle('Colophon')
  return (
    <PageShell>
      <section className="colophon-strip page-pad">
        <h1 className="mono-l">
          (00)
          <br />
          How this site was built:
          <br />
          Figma tokens to code, with AI.
          <br />© 2026
        </h1>
        <Placeholder label="(04) Token pipeline: Figma variables → JSON → CSS" className="colophon-strip__visual" />
      </section>

      <section className="page-pad about-block">
        <SectionHead title="Process" aside={<p className="mono-l muted">(0{COLOPHON_STEPS.length})</p>} />
        <ol className="step-list">
          {COLOPHON_STEPS.map((s) => (
            <li key={s.n} className="step-row">
              <span className="mono-l muted">({s.n})</span>
              <span className="h2">{s.title}</span>
              <span className="body-m muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-pad about-block">
        <p className="mono-l muted">(06) Where AI was wrong, and how I fixed it</p>
        <div className="two-up">
          <Placeholder label="AI output" className="two-up__item" />
          <Placeholder label="My fix · why" className="two-up__item" />
        </div>
      </section>

      <ContactSection />
    </PageShell>
  )
}

/* ── /contact ── */
export function ContactPage() {
  usePageTitle('Contact')
  return (
    <PageShell>
      <h1 className="sr-only">Contact</h1>
      <ContactSection />
    </PageShell>
  )
}

/* ── 없는 주소 ── */
export function NotFoundPage() {
  usePageTitle('Not found')
  return (
    <PageShell>
      <section className="not-found page-pad">
        <p className="mono-l muted caps">(404)</p>
        <h1 className="h1">이 칸은 아직 비어 있습니다.</h1>
        <div className="link-row mono-l">
          <Link to="/">← Home</Link>
          <Link to="/work">Work</Link>
        </div>
      </section>
    </PageShell>
  )
}
