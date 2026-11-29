import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { WORK } from '../content/work'
import { Placeholder } from './Sections'

/* /work 페이지의 그리드 보기 (Figma "Home · Gallery view 1440" 기준).
   위쪽 줄에서 분류와 정렬을 고르면 카드가 바로 바뀌어요. */

type Category = 'all' | 'main' | 'short'
type Sort = 'number' | 'year'

type Cell = { key: string; to: string; title: string; label: string; number: string; year: string; kind: string }

const CELLS: Cell[] = [
  ...WORK.map((w) => ({
    key: w.slug,
    to: `/work/${w.slug}`,
    title: w.title,
    label: w.tags.slice(0, 2).join(' · '),
    number: w.number,
    year: w.dates[0].slice(0, 4),
    kind: w.kind,
  })),
  // 마지막 칸: 직접 만든 도구 모음
  { key: 'tools', to: '/tools', title: 'Tools', label: 'Kit · Plugin', number: '08', year: '2026', kind: 'tools' },
]

export function WorkGrid() {
  const [category, setCategory] = useState<Category>('all')
  const [sort, setSort] = useState<Sort>('number')

  const cells = useMemo(() => {
    const list = CELLS.filter((c) => category === 'all' || c.kind === category)
    return sort === 'year'
      ? [...list].sort((a, b) => b.year.localeCompare(a.year) || a.number.localeCompare(b.number))
      : list
  }, [category, sort])

  return (
    <section className="work-grid page-pad" aria-labelledby="work-grid-title">
      <h1 id="work-grid-title" className="sr-only">
        Work
      </h1>

      <div className="work-grid__filters mono-l">
        <label className="work-grid__filter">
          <span className="caps">Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            <option value="all">All</option>
            <option value="main">Selected work</option>
            <option value="short">Short cases</option>
          </select>
        </label>
        <span className="work-grid__divider" aria-hidden="true" />
        <label className="work-grid__filter">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="number">Number</option>
            <option value="year">Year</option>
          </select>
        </label>
      </div>

      <ul className="work-grid__cells">
        {cells.map((c, i) => (
          <li key={c.key} className="work-cell">
            <div className="work-cell__top mono-l">
              <h2 className="mono-l">
                {/* 칸 전체가 링크 (::after) */}
                <Link className="work-cell__link" to={c.to}>
                  {c.title}
                </Link>
              </h2>
              <span>{c.label}</span>
            </div>
            <Placeholder label="cover" className={`work-cell__cover${i % 2 ? ' is-strong' : ''}`} />
            <p className="mono-l">
              ({c.number}) {c.year}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
