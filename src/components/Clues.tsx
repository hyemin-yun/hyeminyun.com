import { WORDS, type Direction } from '../content/hero'

const TITLES: Record<Direction, string> = { across: 'Across', down: 'Down' }

function ClueList({ direction }: { direction: Direction }) {
  const words = WORDS.filter((w) => w.direction === direction)
  return (
    <section className={`clues__group clues__group--${direction}`} aria-labelledby={`clues-${direction}`}>
      <h2 id={`clues-${direction}`} className="clues__title">
        {TITLES[direction]}
      </h2>
      <ol className="clues__list">
        {words.map((w) => (
          <li key={w.number} className="clue" data-obstacle>
            <span className="clue__num">{w.number}</span>
            <p className="clue__text">
              {/* 화면엔 안 보이지만 스크린리더는 정답 단어도 함께 읽어요 */}
              <span className="sr-only">{w.answer}: </span>
              {w.clue}
              {w.hint && <span className="clue__hint">{w.hint}</span>}
            </p>
            {w.link && (
              <a className="clue__link" href={w.link.href}>
                {w.link.label} <span aria-hidden="true">→</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Clues() {
  return (
    <div className="clues">
      <ClueList direction="across" />
      <ClueList direction="down" />
    </div>
  )
}
