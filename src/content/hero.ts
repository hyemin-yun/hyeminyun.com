// 히어로에 들어가는 글과 퍼즐 데이터를 한곳에 모아 둔 파일.
// 문구나 링크를 바꿀 때는 이 파일만 고치면 화면 전체에 반영돼요.

export type Direction = 'across' | 'down'

export type CrosswordWord = {
  number: number
  answer: string
  direction: Direction
  /** 시작 칸 (0부터 셈). row = 위에서 몇 번째 줄, col = 왼쪽에서 몇 번째 칸 */
  row: number
  col: number
  clue: string
  /** work = 작업 단어(누르면 케이스로), trait = 성격 단어(누르면 근거 케이스로). Figma Crossword/Cell 설명 기준 */
  kind: 'work' | 'trait'
  /** hidden = Figma처럼 링크 글자를 안 보이게 (줄은 그대로 눌러서 이동, 스크린리더는 읽음) */
  link: { label: string; to: string; hidden?: boolean }
}

export const GRID = { rows: 10, cols: 11 }

// to = 낱말이나 단서를 눌렀을 때 이동할 페이지 주소
export const WORDS: CrosswordWord[] = [
  {
    number: 1,
    answer: 'CONSISTENT',
    direction: 'down',
    row: 0,
    col: 9,
    clue: '코드를 정본 삼아 디자인과 같은 값을 맞추는 태도',
    kind: 'trait',
    link: { label: 'CoUI', to: '/work/coui' },
  },
  {
    number: 2,
    answer: 'DESIGN',
    direction: 'across',
    row: 2,
    col: 4,
    clue: '문제를 정하고 화면으로 푸는 일',
    kind: 'trait',
    link: { label: 'About', to: '/about', hidden: true },
  },
  {
    number: 3,
    answer: 'BRAND',
    direction: 'down',
    row: 4,
    col: 4,
    clue: '이름도 로고도 없던 환전 앱에 처음부터 입힌 것',
    kind: 'work',
    link: { label: 'Meetswap(가명)', to: '/work/meetswap' },
  },
  {
    number: 4,
    answer: 'COUI',
    direction: 'down',
    row: 4,
    col: 6,
    clue: '디자인과 코드가 같은 값을 쓰게 만든 디자인 시스템',
    kind: 'work',
    link: { label: 'CoUI', to: '/work/coui' },
  },
  {
    number: 5,
    answer: 'MAKER',
    direction: 'across',
    row: 5,
    col: 0,
    clue: '필요한 도구를 직접 만들어 쓰는 사람',
    kind: 'trait',
    link: { label: 'Tools', to: '/tools' },
  },
  {
    number: 6,
    answer: 'AGENT',
    direction: 'down',
    row: 5,
    col: 1,
    clue: '혼자 바꾸지 않고 먼저 묻는 AI 동료',
    kind: 'work',
    link: { label: 'Cocode IDE', to: '/work/cocode-ide' },
  },
  {
    number: 7,
    answer: 'ENGINEER',
    direction: 'across',
    row: 7,
    col: 3,
    clue: '화면을 직접 만들어 돌아가게 하는 일',
    kind: 'trait',
    link: { label: 'Colophon', to: '/colophon', hidden: true },
  },
]

export const findWord = (number: number | null) => WORDS.find((w) => w.number === number)

/** 이 칸(row, col)을 지나는 단어들 */
export function wordsAt(row: number, col: number) {
  return WORDS.filter((w) => {
    const len = w.answer.length
    return w.direction === 'across'
      ? row === w.row && col >= w.col && col < w.col + len
      : col === w.col && row >= w.row && row < w.row + len
  })
}

/** 단어 안에서 이 칸이 몇 번째 글자인지 (클릭 애니메이션 순서용) */
export function letterIndex(word: CrosswordWord, row: number, col: number) {
  return word.direction === 'across' ? col - word.col : row - word.row
}
