import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { WORK, type WorkCase } from '../content/work'
import { useLinkTo, useVariantBase } from './VariantBase'
import { CONTACT_LINE, CONTACT_LINKS, PRINCIPLES, RESUME_PDF, STATEMENT, TOOLS } from '../content/site'

/* 여러 페이지에서 같이 쓰는 섹션들. 구조와 문구는 Figma Wireframe v0.4 · 실제 화면 기준이에요. */

/** 이미지가 들어갈 자리. 실제 이미지가 생기면 이 자리에 <img>를 넣으면 돼요. */
export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`placeholder ${className}`} aria-hidden="true">
      <span className="mono-s">{label}</span>
    </div>
  )
}

/** 프로필 사진 (4:5로 자른 JPG, 화면 크기에 맞춰 480/960px 중 하나를 받아요) */
export function ProfilePhoto({
  className = '',
  sizes = '456px',
  eager = false,
}: {
  className?: string
  sizes?: string
  /** 첫 화면에 바로 보이는 자리면 true (미리 불러옴) */
  eager?: boolean
}) {
  return (
    <img
      className={`profile-photo ${className}`}
      src="/images/profile-960.jpg"
      srcSet="/images/profile-480.jpg 480w, /images/profile-960.jpg 960w"
      sizes={sizes}
      width={960}
      height={1200}
      alt="해 질 녘 공원에서 휴대폰으로 하늘을 찍고 있는 윤혜민의 뒷모습"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export function SectionHead({ title, aside, muted }: { title: string; aside?: ReactNode; muted?: boolean }) {
  return (
    <div className={`section-head${muted ? ' is-muted' : ''}`}>
      <h2 className="body-m">{title}</h2>
      {aside}
    </div>
  )
}

export function Statement({ text = STATEMENT }: { text?: string } = {}) {
  const linkTo = useLinkTo()
  return (
    <section className="statement page-pad" aria-labelledby="statement-label">
      <p id="statement-label" className="mono-l muted caps statement__label">
        (About)
      </p>
      <div className="statement__text">
        <p className="h1">{text}</p>
        <div className="link-row mono-l">
          <Link to={linkTo('/about')}>More about me →</Link>
          <a href={RESUME_PDF} target="_blank" rel="noreferrer">
            Resume (PDF) ↗
          </a>
        </div>
      </div>
    </section>
  )
}

// 메인 작업물 썸네일: 케이스 상단 목업(브라우저 · 앱 창 · 폰)의 첫 화면을 작게. 배경 없이 그림자만
export function DeviceThumb({ src, frame, className = '' }: { src: string; frame: 'browser' | 'app' | 'phone'; className?: string }) {
  return (
    <div className={`${className} work-thumb work-thumb--${frame}`} aria-hidden="true">
      <div className="work-thumb__frame">
        {frame === 'browser' && (
          <span className="work-thumb__bar">
            <i />
            <i />
            <i />
          </span>
        )}
        <img src={src} alt="" loading="lazy" />
      </div>
    </div>
  )
}

function WorkThumb({ item }: { item: WorkCase }) {
  const t = item.thumb
  if (!t) return <Placeholder label="thumb" className="work-row__thumb" />
  return (
    <div className={`work-row__thumb work-thumb work-thumb--${t.frame}`} aria-hidden="true">
      <div className="work-thumb__frame">
        {t.frame === 'browser' && (
          <span className="work-thumb__bar">
            <i />
            <i />
            <i />
          </span>
        )}
        <img src={t.src} alt="" loading="lazy" />
      </div>
    </div>
  )
}

function WorkRow({ item, number, summary }: { item: WorkCase; number?: string; summary?: string }) {
  const base = useVariantBase()
  return (
    <li className={`work-row work-row--${item.kind}`}>
      {/* 줄 전체가 링크: ::after가 줄을 덮어요 */}
      <div className="work-row__date">
        {item.kind === 'main' ? <WorkThumb item={item} /> : (
          <span className="mono-l muted">({number ?? item.number})</span>
        )}
        <p className="h2 work-row__years">
          {item.dates[0]}
          {item.dates[1] && <span className="muted">{item.dates[1]}</span>}
        </p>
      </div>
      <div className="work-row__title">
        <h3 className="h2">
          <Link className="work-row__link" to={`${base}/work/${item.slug}`}>
            {item.title}
          </Link>
        </h3>
        <ul className="pills" aria-label="분야">
          {item.tags.map((t) => (
            <li key={t} className="pill mono-s">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="work-row__desc">
        <p className="body-m">{summary ?? item.summary}</p>
        <p className="mono-s work-row__meta">
          <span className="muted">{item.org}</span>
          {item.highlight && <span>{item.highlight}</span>}
        </p>
      </div>
    </li>
  )
}

/** 회사별 맞춤 홈에서 순서와 한 줄 설명을 바꿀 때 (content/variants.ts) */
type WorkOrder = { main: string[]; short: string[]; summaries?: Record<string, string> }

const pick = (slugs: string[]) => slugs.map((s) => WORK.find((w) => w.slug === s)).filter((w): w is WorkCase => !!w)

export function WorkList({ headingYear = '2026', order }: { headingYear?: string; order?: WorkOrder }) {
  const main = order ? pick(order.main) : WORK.filter((w) => w.kind === 'main')
  const short = order ? pick(order.short) : WORK.filter((w) => w.kind === 'short')
  const sum = (w: WorkCase) => order?.summaries?.[w.slug]
  return (
    <section className="work-list page-pad" id="work">
      <SectionHead title="Selected work" aside={<p className="h1">{headingYear}</p>} />
      <ul className="work-list__rows">
        {main.map((w) => (
          <WorkRow key={w.slug} item={w} summary={sum(w)} />
        ))}
      </ul>
      <div className="work-list__short-head">
        <SectionHead title="Short cases" muted aside={<p className="h1">2023 ~ 2026</p>} />
      </div>
      <ul className="work-list__rows">
        {short.map((w, i) => (
          // 순서를 바꿔도 번호는 위에서부터 이어지게
          <WorkRow
            key={w.slug}
            item={w}
            summary={sum(w)}
            number={order ? String(main.length + i + 1).padStart(2, '0') : undefined}
          />
        ))}
      </ul>
    </section>
  )
}

export function ToolsGrid() {
  const linkTo = useLinkTo()
  return (
    <section className="tools page-pad" id="tools">
      <SectionHead title="Tools I made" aside={<p className="mono-l muted">(0{TOOLS.length})</p>} />
      <ul className={`card-grid card-grid--${Math.min(TOOLS.length, 3)}`}>
        {TOOLS.map((t) => (
          <li key={t.slug} className="card">
            <div className="card__top mono-s">
              <h3 className="mono-s">
                <Link className="card__link" to={linkTo(`/tools/${t.slug}`)}>
                  {t.name}
                </Link>
              </h3>
              <span className="muted">{t.type}</span>
            </div>
            {t.hero ? (
              <img className="card__visual card__img" src={t.thumb ?? t.hero.src} alt="" loading="lazy" />
            ) : (
              <Placeholder label="tool screen" className="card__visual" />
            )}
            <p className="body-s">{t.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 회사별 맞춤 홈: 공고 키워드와 이어지는 케이스. 원칙 카드와 같은 모양 */
export function FitSection({ title, rows }: { title: string; rows: { label: string; case: string; proof: string }[] }) {
  const base = useVariantBase()
  return (
    <section className="principles fit page-pad" id="fit">
      <SectionHead title={title} aside={<p className="mono-l muted">(0{rows.length})</p>} />
      <ol className={`card-grid card-grid--${Math.min(rows.length, 4)}`}>
        {rows.map((r) => {
          const item = WORK.find((w) => w.slug === r.case)
          return (
            <li key={r.case} className="card card--principle">
              <div className="card__top mono-s">
                <span>{r.label}</span>
              </div>
              <div className="principle__body">
                <h3 className="h2">{item?.title}</h3>
                <p className="body-m">{r.proof}</p>
              </div>
              {item && (
                <Link className="card__link mono-l principle__link" to={`${base}/work/${item.slug}`}>
                  케이스 보기 <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

// 일하는 원칙 4가지. 칸마다 근거 한 줄과 해당 케이스 링크 (칸 전체가 링크)
export function Principles() {
  const linkTo = useLinkTo()
  return (
    <section className="principles page-pad" id="principles">
      <SectionHead title="Principles" aside={<p className="mono-l muted">(0{PRINCIPLES.length})</p>} />
      <ol className="card-grid card-grid--4">
        {PRINCIPLES.map((p) => {
          const item = WORK.find((w) => w.slug === p.case)
          return (
            <li key={p.n} className="card card--principle">
              <div className="card__top mono-s">
                <span>({p.n})</span>
              </div>
              {/* 빈 공간 대신 근거 숫자를 크게 */}
              <p className="principle__metric" aria-hidden="true">{p.metric}</p>
              <div className="principle__body">
                <h3 className="h2">{p.title}</h3>
                <p className="body-m">
                  <span className="sr-only">{p.metric}: </span>
                  {p.proof}
                </p>
              </div>
              {item && (
                <Link className="card__link mono-l principle__link" to={linkTo(`/work/${item.slug}`)}>
                  {item.title} <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function ContactSection({ links = CONTACT_LINKS }: { links?: typeof CONTACT_LINKS } = {}) {
  return (
    <section className="contact page-pad" id="contact" aria-labelledby="contact-title">
      {/* 사이트의 다른 섹션처럼: 왼쪽 라벨 + 오른쪽 문장, 그 아래 얇은 선으로 나눈 연락처 목록 */}
      <div className="contact__intro">
        <p className="mono-l muted caps">(Contact)</p>
        <h2 id="contact-title" className="h1">
          {CONTACT_LINE[0]}
          <br />
          {CONTACT_LINE[1]}
        </h2>
      </div>
      <ul className="contact__list">
        {links.map((l) => (
          <li key={l.label} className={`contact__row${l.href ? '' : ' is-todo'}`}>
            <span className="mono-l caps">{l.label}</span>
            {l.href ? (
              <a
                className="contact__link body-m"
                href={l.href}
                {...(l.href.startsWith('http') || l.href.endsWith('.pdf') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {l.display ?? l.label} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              // 주소가 정해지기 전까지는 자리표시
              <span className="body-m muted">링크 확인 필요</span>
            )}
          </li>
        ))}
      </ul>
      <footer className="site-footer mono-s muted">
        <span>© 2026 Hyemin Yun</span>
        <span>Seoul, KR</span>
        <button type="button" className="link-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </footer>
    </section>
  )
}
