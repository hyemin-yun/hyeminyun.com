import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { WORDS, type Direction } from '../content/hero'
import { useLinkTo } from './VariantBase'

const TITLES: Record<Direction, string> = { across: 'Across', down: 'Down' }

type Props = {
  words: typeof WORDS
  active: number | null
  onHover: (number: number | null) => void
  onSolve: (number: number) => void
}

function ClueList({ direction, words: all, active, onHover, onSolve }: Props & { direction: Direction }) {
  const linkTo = useLinkTo()
  const words = all.filter((w) => w.direction === direction)
  return (
    <section className={`clues__group clues__group--${direction}`} aria-labelledby={`clues-${direction}`}>
      <h2 id={`clues-${direction}`} className="clues__title">
        {TITLES[direction]}
      </h2>
      <ol className="clues__list">
        {words.map((w, i) => (
          <li
            key={w.number}
            className={`clue clue--${w.kind}${active === w.number ? ' is-active' : ''}`}
            style={{ '--d': i } as CSSProperties}
            data-obstacle
            onMouseEnter={() => onHover(w.number)}
            onMouseLeave={() => onHover(null)}
          >
            <span className="clue__num">{w.number}</span>
            <p className="clue__text">
              {/* 화면엔 안 보이지만 스크린리더는 정답 단어도 함께 읽어요 */}
              <span className="sr-only">{w.answer}: </span>
              {w.clue}
            </p>
            {/* 링크가 줄 전체를 덮어서(CSS ::after) 단서 어디를 눌러도 이동해요 */}
            <Link
              className={`clue__link${w.link.hidden ? ' clue__link--hidden' : ''}`}
              to={linkTo(w.link.to)}
              onFocus={() => onHover(w.number)}
              onBlur={() => onHover(null)}
              onClick={(e) => {
                // Cmd/Ctrl+클릭(새 탭)은 브라우저 기본 동작 그대로
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                e.preventDefault()
                onSolve(w.number)
              }}
            >
              {w.link.hidden ? (
                <span className="sr-only">{w.link.label}{w.link.to.startsWith('#') ? '로' : ' 페이지로'} 이동</span>
              ) : (
                <>
                  {w.link.label} <span aria-hidden="true">→</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Clues(props: Props) {
  return (
    <div className="clues">
      <ClueList direction="across" {...props} />
      <ClueList direction="down" {...props} />
    </div>
  )
}
