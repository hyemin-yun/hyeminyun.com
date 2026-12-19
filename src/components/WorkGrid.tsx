import { Link } from 'react-router'
import { WORK, type WorkCase } from '../content/work'
import { TOOLS } from '../content/site'
import { DeviceThumb } from './Sections'
import { useLinkTo, useVariantBase } from './VariantBase'
import type { Variant } from '../content/variants'

/* /work 페이지. 메인 케이스, 짧은 케이스, Tools가 한눈에 구분되도록 무게를 다르게 줘요.
   메인은 큰 썸네일 칸, 짧은 케이스는 한 줄 목록, Tools는 글 칸. */

const MAIN = WORK.filter((w) => w.kind === 'main')
const SHORT = WORK.filter((w) => w.kind === 'short')

/* 회사별 버전이면 그 버전의 순서와 한 줄 설명, 번호를 써요 */
function ordered(variant?: Variant) {
  if (!variant) return { main: MAIN, short: SHORT }
  const pick = (slugs: string[]) => slugs.map((s) => WORK.find((w) => w.slug === s)).filter((w): w is WorkCase => !!w)
  const fix = (w: WorkCase, i: number): WorkCase => ({ ...w, number: String(i + 1).padStart(2, '0'), summary: variant.summaries?.[w.slug] ?? w.summary })
  const main = pick(variant.main).map(fix)
  const short = pick(variant.short).map((w, i) => fix(w, main.length + i))
  return { main, short }
}

function Head({ title, count, note, id }: { title: string; count: number; note: string; id: string }) {
  return (
    <div className="wk-head">
      <h2 id={id} className="h2">
        {title} <span className="muted">({String(count).padStart(2, '0')})</span>
      </h2>
      <p className="body-s muted">{note}</p>
    </div>
  )
}

function Cover({ w, className }: { w: WorkCase; className: string }) {
  return <div className={`${className} work-cell__cover--${w.thumb?.frame}`}>{w.thumb && <DeviceThumb src={w.thumb.src} frame={w.thumb.frame} />}</div>
}

function MainCell({ w }: { w: WorkCase }) {
  const base = useVariantBase()
  return (
    <li className="wk-main__cell">
      <Cover w={w} className="wk-main__cover" />
      <div className="wk-main__text">
        <p className="mono-l muted">({w.number}) {w.org} · {w.dates[0]}</p>
        <h3 className="h1 wk-main__title">
          <Link className="work-cell__link" to={`${base}/work/${w.slug}`}>{w.title}</Link>
        </h3>
        <p className="body-m">{w.summary}</p>
        {w.highlight && <p className="mono-l wk-main__hl">{w.highlight}</p>}
      </div>
    </li>
  )
}

function ShortRow({ w }: { w: WorkCase }) {
  const base = useVariantBase()
  return (
    <li className="wk-short__row">
      <p className="mono-l muted wk-short__no">({w.number})</p>
      <h3 className="h2 wk-short__title">
        <Link className="work-cell__link" to={`${base}/work/${w.slug}`}>{w.title}</Link>
      </h3>
      <p className="body-m wk-short__sum">{w.summary}</p>
      <p className="mono-l muted wk-short__meta">{w.org} · {w.dates[0]}</p>
      <Cover w={w} className="wk-short__thumb" />
    </li>
  )
}

export function WorkGrid({ variant }: { variant?: Variant } = {}) {
  const linkTo = useLinkTo()
  const { main: MAIN, short: SHORT } = ordered(variant)
  return (
    <div className="wk page-pad">
      <h1 className="sr-only">Work</h1>

      <section className="wk-sec" aria-labelledby="wk-main">
        <Head id="wk-main" title="Selected work" count={MAIN.length} note="가장 깊게 맡은 프로젝트" />
        <ul className="wk-main">{MAIN.map((w) => <MainCell key={w.slug} w={w} />)}</ul>
      </section>

      <section className="wk-sec" aria-labelledby="wk-short">
        <Head id="wk-short" title="Short cases" count={SHORT.length} note="한 가지 문제에 집중한 작업" />
        <ul className="wk-short">{SHORT.map((w) => <ShortRow key={w.slug} w={w} />)}</ul>
      </section>

      <section className="wk-sec" aria-labelledby="wk-tools">
        <Head id="wk-tools" title="Tools" count={TOOLS.length} note="반복되는 일을 줄이려고 직접 만든 도구" />
        <ul className="wk-tools">
          {TOOLS.map((t) => (
            <li key={t.slug} className="wk-tool">
              <p className="mono-l muted">{t.type}</p>
              <h3 className="h2">
                <Link className="work-cell__link" to={linkTo(`/tools/${t.slug}`)}>{t.name}</Link>
              </h3>
              <p className="body-s">{t.description}</p>
              <span className="mono-l wk-tool__go" aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
