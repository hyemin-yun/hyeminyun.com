import type { CSSProperties } from 'react'
import { GRID, WORDS, findWord, letterIndex, wordsAt } from '../content/hero'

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

// 손글씨 글자: 같은 글자도 3가지 버전(1~3)이 있어서 칸마다 돌려 가며 쓰고,
// 기울기·위치를 칸마다 조금씩 다르게 줘서 사람이 직접 채운 것처럼 보이게 해요.
// 매번 새로고침할 때 바뀌지 않도록 칸 위치로 계산한 고정값을 써요.
function handwriting(row: number, col: number) {
  const seed = (row * 31 + col * 17) % 97
  const variant = ((row * 7 + col * 3) % 3) + 1
  const rotate = ((seed % 13) - 6) * 1.1 // -6.6° ~ 6.6°
  const dx = ((seed * 7) % 5) - 2 // -2 ~ 2px
  const dy = ((seed * 11) % 5) - 2
  const scale = 0.94 + ((seed * 3) % 9) * 0.015 // 0.94 ~ 1.06
  return { variant, rotate, dx, dy, scale }
}

const across = WORDS.filter((w) => w.direction === 'across').map((w) => w.answer)
const down = WORDS.filter((w) => w.direction === 'down').map((w) => w.answer)
const LABEL = `가로세로 퍼즐. 가로: ${across.join(', ')}. 세로: ${down.join(', ')}. 아래 단서 목록에서 각 낱말의 페이지로 갈 수 있어요.`

type Props = {
  active: number | null
  solving: number | null
  onHover: (number: number | null) => void
  onSolve: (number: number) => void
}

export function Crossword({ active, solving, onHover, onSolve }: Props) {
  const activeWord = findWord(active)
  const solvingWord = findWord(solving)

  // 마우스가 올라간 칸의 단어 고르기.
  // 이미 고른 단어 위를 지나가는 중이면 그대로 두고(겹치는 칸에서 갑자기 바뀌지 않게),
  // 새로 들어온 칸이 두 단어에 걸쳐 있으면 작업 단어(work)를 먼저 골라요. (Figma: "겹치는 칸은 Work")
  const pick = (cell: Cell) => {
    const words = wordsAt(cell.row, cell.col)
    if (activeWord && words.includes(activeWord)) return activeWord
    return words.find((w) => w.kind === 'work') ?? words[0]
  }

  return (
    // role="img" + aria-label: 스크린리더는 글자 하나하나 대신 단어 목록을 한 번에 읽어요.
    // 마우스로 누르는 칸은 키보드로 갈 수 없어서, 같은 이동을 아래 단서 링크로도 할 수 있게 했어요.
    <div
      className="crossword"
      role="img"
      aria-label={LABEL}
      data-active-kind={activeWord?.kind}
      style={{ '--cols': GRID.cols, '--rows': GRID.rows } as CSSProperties}
      onPointerLeave={() => onHover(null)}
    >
      {CELLS.map((cell) => {
        const inActive = activeWord && wordsAt(cell.row, cell.col).includes(activeWord)
        const inSolving = solvingWord && wordsAt(cell.row, cell.col).includes(solvingWord)
        const classes = ['crossword__cell']
        if (inActive) classes.push('is-active')
        if (inSolving) classes.push('is-solved')
        return (
          <div
            key={`${cell.row}-${cell.col}`}
            className={classes.join(' ')}
            data-obstacle
            style={{
              gridRow: cell.row + 1,
              gridColumn: cell.col + 1,
              // 단어 안에서 몇 번째 글자인지: 호버 물결·클릭 채우기를 첫 글자부터 차례로
              '--i':
                inSolving && solvingWord
                  ? letterIndex(solvingWord, cell.row, cell.col)
                  : inActive && activeWord
                    ? letterIndex(activeWord, cell.row, cell.col)
                    : 0,
              // 처음 들어왔을 때 왼쪽 위에서 오른쪽 아래로 칸이 차례로 나타나는 순서
              '--d': cell.row + cell.col,
            } as CSSProperties}
            onPointerEnter={() => onHover(pick(cell)?.number ?? null)}
            onClick={() => {
              const word = pick(cell)
              if (word) onSolve(word.number)
            }}
          >
            {cell.number !== undefined && (
              <span className="crossword__num">{String(cell.number).padStart(2, '0')}</span>
            )}
            {(() => {
              const h = handwriting(cell.row, cell.col)
              return (
                <img
                  className="crossword__hand"
                  src={`/handwriting/${cell.letter}${h.variant}.png`}
                  alt=""
                  draggable={false}
                  style={{
                    transform: `translate(${h.dx}px, ${h.dy}px) rotate(${h.rotate}deg) scale(${h.scale})`,
                  }}
                />
              )
            })()}
            {/* 실제 글자도 남겨 둬요 (복사·검색용, 화면엔 안 보임) */}
            <span className="sr-only">{cell.letter}</span>
          </div>
        )
      })}
    </div>
  )
}
