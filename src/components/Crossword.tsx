import type { CSSProperties } from 'react'
import { GRID, WORDS } from '../content/hero'

type Cell = { row: number; col: number; letter: string; number?: number }

// 단어 목록에서 칸 목록을 만든다. 가로·세로가 겹치는 칸은 한 번만 들어간다.
function buildCells(): Cell[] {
  const map = new Map<string, Cell>()
  for (const word of WORDS) {
    word.answer.split('').forEach((letter, i) => {
      const row = word.direction === 'down' ? word.row + i : word.row
      const col = word.direction === 'across' ? word.col + i : word.col
      const key = `${row}-${col}`
      const cell = map.get(key) ?? { row, col, letter }
      if (i === 0) cell.number = word.number
      map.set(key, cell)
    })
  }
  return [...map.values()]
}

const CELLS = buildCells()

const across = WORDS.filter((w) => w.direction === 'across').map((w) => w.answer)
const down = WORDS.filter((w) => w.direction === 'down').map((w) => w.answer)
const LABEL = `가로세로 퍼즐. 가로: ${across.join(', ')}. 세로: ${down.join(', ')}.`

export function Crossword() {
  return (
    // role="img" + aria-label: 스크린리더는 글자 하나하나 대신 단어 목록을 한 번에 읽어요.
    // 글자 자체는 이미지가 아닌 실제 텍스트라 확대하거나 선택할 수 있어요.
    <div
      className="crossword"
      role="img"
      aria-label={LABEL}
      style={{ '--cols': GRID.cols, '--rows': GRID.rows } as CSSProperties}
    >
      {CELLS.map((cell) => (
        <div
          key={`${cell.row}-${cell.col}`}
          className="crossword__cell"
          data-obstacle
          style={{ gridRow: cell.row + 1, gridColumn: cell.col + 1 }}
        >
          {cell.number !== undefined && (
            <span className="crossword__num">{String(cell.number).padStart(2, '0')}</span>
          )}
          <span className="crossword__letter">{cell.letter}</span>
        </div>
      ))}
    </div>
  )
}
