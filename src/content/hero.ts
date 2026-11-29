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
  /** 단서 뒤에 파란색으로 붙는 힌트 */
  hint?: string
  link?: { label: string; href: string }
}

export const GRID = { rows: 10, cols: 11 }

// 링크 주소는 케이스 페이지가 생기면 실제 주소로 바꿔 주세요.
export const WORDS: CrosswordWord[] = [
  {
    number: 1,
    answer: 'CONSISTENT',
    direction: 'down',
    row: 0,
    col: 9,
    clue: '코드를 정본 삼아 디자인과 같은 값을 맞추는 태도',
    hint: '일관된',
    link: { label: 'CoUI', href: '#coui' },
  },
  {
    number: 2,
    answer: 'DESIGN',
    direction: 'across',
    row: 2,
    col: 4,
    clue: '문제를 정하고 화면으로 푸는 일',
  },
  {
    number: 3,
    answer: 'BRAND',
    direction: 'down',
    row: 4,
    col: 4,
    clue: '이름도 로고도 없던 환전 앱에 처음부터 입힌 것',
    link: { label: '환전 앱(가명)', href: '#exchange-app' },
  },
  {
    number: 4,
    answer: 'COUI',
    direction: 'down',
    row: 4,
    col: 6,
    clue: '디자인과 코드가 같은 값을 쓰게 만든 디자인 시스템',
    link: { label: 'CoUI', href: '#coui' },
  },
  {
    number: 5,
    answer: 'MAKER',
    direction: 'across',
    row: 5,
    col: 0,
    clue: '필요한 도구를 직접 만들어 쓰는 사람',
    hint: '직접 만드는',
    link: { label: 'Tools', href: '#tools' },
  },
  {
    number: 6,
    answer: 'AGENT',
    direction: 'down',
    row: 5,
    col: 1,
    clue: '몰래 바꾸지 않고 먼저 묻는 AI 동료',
    link: { label: 'Cocode IDE', href: '#cocode' },
  },
  {
    number: 7,
    answer: 'ENGINEER',
    direction: 'across',
    row: 7,
    col: 3,
    clue: '그 화면을 직접 만들어 돌아가게 하는 일',
  },
]
