// 케이스(작업) 데이터. 문구는 Figma "Wireframe v0.4 · 실제 화면"에서 그대로 옮겼어요.
// 아직 확인이 안 된 값은 지어내지 않고 TBD(확인 필요)로 둬요. 화면에는 빨간 글씨로 보여요.

export const TBD = '(확인 필요)'

export type MetaRow = { label: string; value: string; unconfirmed?: boolean }

export type WorkCase = {
  slug: string
  kind: 'main' | 'short'
  number: string // 목록 번호 (04) 등
  title: string
  /** 케이스 페이지 큰 제목 */
  heroTitle: string
  heroLabel: string
  heroPill: string
  dates: [string, string?] // [위, 아래(회색)]
  tags: string[]
  summary: string
  org: string
  highlight?: string // 목록 메타 줄에 검정으로 보이는 성과 한 줄
  overviewLead: string
  overviewBody?: string
  meta: MetaRow[]
  note?: string // 가명 안내 등
  /** Context 섹션: 제목 질문, 본문, 제약 */
  context?: { heading: string; body: string; constraints: { id: string; text: string }[] }
  /** Results 섹션의 근거 숫자 (확인된 것만) */
  results?: { value: string; label: string }[]
  /** Decision 섹션들 (문제 · 선택지 · 결정 · 이유 + 그림). MAIN_SECTIONS의 Decision 01~03 순서대로 */
  decisions?: {
    title: string
    problem: string
    options: string
    decision: string
    why: string
    figure: { caption: string; images: { src: string; alt: string; caption?: string; /** 원본 픽셀 폭 (화면에 크게 보이도록) */ w?: number }[] }
  }[]
  /** 케이스 상단에 자동 재생되는 화면 녹화 (mp4) */
  heroVideo?: {
    src: string
    srcHevc?: string
    poster: string
    label: string
    /** browser = 주소창 있는 웹 목업, app = 데스크톱 앱 창 (화면에 이미 제목 막대가 있음) */
    frame?: 'browser' | 'app'
    url?: string
  }
}

export const WORK: WorkCase[] = [
  {
    slug: 'coui',
    heroVideo: {
      src: '/media/coui-docs.mp4',
      srcHevc: '/media/coui-docs-hevc.mp4',
      poster: '/media/coui-docs-poster.jpg',
      url: 'coui.cocode.im',
      label: 'CoUI 문서 사이트에서 홈을 스크롤하고 Button 문서로 들어가 크기·모양 옵션을 바꿔 본 뒤 어두운 테마로 전환하는 화면',
    },
    kind: 'main',
    number: '01',
    title: 'CoUI Pipeline',
    heroTitle: 'CoUI',
    heroLabel: 'Design System · Design Engineering',
    heroPill: '디자인과 코드를 잇는 파이프라인',
    dates: ['2026', 'Now'],
    tags: ['System', 'Tokens', 'Accessibility'],
    summary: '코드를 정본으로 두고 Figma와 문서를 맞추는, 디자인과 코드를 잇는 파이프라인',
    org: 'Cocode',
    highlight: '160+ components',
    overviewLead: '코코드의 UI 컴포넌트 시스템 CoUI를 코드 기준으로 정리했습니다.',
    overviewBody:
      'Figma 라이브러리는 코드에서 생성하고, 디자이너가 Figma에서 바꾼 내용은 이슈로 받아 코드에 반영합니다. Flutter와 Web이 같은 이름과 같은 토큰을 쓰고, 문서 사이트 coui.cocode.im에서 확인합니다.',
    meta: [
      { label: 'Period', value: '2026.08 ~ 현재' },
      { label: 'Team', value: TBD, unconfirmed: true },
      { label: 'Role', value: 'Lead Product Designer' },
      {
        label: 'What I did',
        value: '문서 사이트 설계와 구현, cc-coui-sync 제작, 브랜드 컬러 제너레이터 제작, Token Sync 만드는 데 기여',
      },
    ],
  },
  {
    slug: 'cocode-ide',
    heroVideo: {
      src: '/media/cocode-ide.mp4',
      srcHevc: '/media/cocode-ide-hevc.mp4',
      poster: '/media/cocode-ide-poster.jpg',
      frame: 'app',
      label: 'Cocode IDE에서 에이전트의 변경을 승인 카드로 확인하고 허용한 뒤, 한도에 닿자 넘길 내용을 확인하고 다른 에이전트로 이어받는 화면 (샘플 데이터)',
    },
    context: {
      heading: '코드를 모르는 사람도 AI 에이전트에게 앱을 맡길 수 있을까',
      body: '처음에는 코드로만 만든 사내 데스크톱 앱이었습니다. 체험해 보고 결제하는 SaaS로 방향을 정하면서, 코드를 모르는 사업자도 외부 에이전트에게 앱 수정을 맡기게 됐습니다. 에이전트가 무엇을 바꾸는지 보이지 않으면 믿고 맡기기 어렵다고 보고, 바꾸기 전에 보여 주고 묻는 것을 기준으로 삼았습니다. 사내 개발 도구로도 계속 써야 해서 다크 모드가 기본이고, 개발 도구에 가까운 톤을 목표로 했습니다.',
      constraints: [
        { id: 'C01', text: '기존 기능은 유지' },
        { id: 'C02', text: '다크 기본, 개발 도구 톤' },
        { id: 'C03', text: '외부 에이전트 4종과 모델 공급자 연결' },
        { id: 'C04', text: '가격이 정해지기 전에 결제 흐름 설계' },
      ],
    },
    results: [
      { value: '185', label: '권한별로 설계한 화면 (Free 24 · Pro 24 · Admin 137)' },
      { value: '40+', label: '막히는 순간을 위한 예외 상태 화면' },
    ],
    decisions: [
      {
        title: '에이전트를 몰래 바꾸지 않는다',
        problem: '한도나 오류가 나면 다른 에이전트로 자동 전환하는 편이 빨라 보입니다. 하지만 사용자는 누가 내 코드를 고치고 있는지 알 수 없게 됩니다.',
        options: '자동 전환. 오류만 알리기. 먼저 제안하고 사람이 고르기.',
        decision: '채팅 머리에 현재 에이전트를 항상 보여 줍니다. 파일 쓰기와 명령 실행은 승인 카드로 묻고, 세션을 넘길 때는 목표, 한 일, 바뀐 파일, 남은 일을 먼저 보여 줍니다. 비밀값은 넘기지 않습니다.',
        why: '한도나 오류가 날 때마다 에이전트가 바뀌면 지금 누가 작업 중인지 화면에서 알 수 없었습니다.',
        figure: {
          caption: 'Fig. 01  승인 카드 · 넘길 내용 확인 · 이어받은 세션',
          images: [
            { src: '/media/ide-approval.jpg', w: 810, alt: '바뀔 파일 3개와 허용, 변경 보기, 거절 버튼이 있는 승인 카드', caption: '승인 카드: 바뀔 파일을 보여 주고 허용을 받아요' },
            { src: '/media/ide-handoff.jpg', w: 600, alt: '받을 에이전트와 넘길 내용을 고르는 창', caption: '넘길 내용 확인: 받을 에이전트와 넘길 내용을 골라요' },
            { src: '/media/ide-resumed.jpg', w: 790, alt: '이어받은 에이전트가 끝난 것, 남은 것, 지킬 것을 정리해 보여 주는 메시지', caption: '이어받은 세션: 이해한 내용을 먼저 확인받아요' },
          ],
        },
      },
      {
        title: '잠긴 기능은 숨기지 않는다',
        problem: 'Free 사용자가 Pro 기능이 있는지 모르면 결제할 이유도 모릅니다. 권한마다 메뉴를 숨기면 화면 구조가 세 벌로 갈라집니다.',
        options: '권한별로 메뉴 숨기기. 모두 열어 두고 누르면 결제창. 잠금 표시와 이유, 다음 행동을 함께 보여 주기.',
        decision: '잠긴 기능은 자리에 두고 잠금 표시, 이유, 다음 행동을 보여 줍니다. 등급은 서버가 판정하고, 바뀌면 앱을 다시 켜지 않아도 반영됩니다.',
        why: '사이드바 컴포넌트에 Role 축(Free, Pro, Admin)을 두면 세 권한이 같은 구조를 씁니다.',
        figure: {
          caption: 'Fig. 02  Free에서 잠긴 기능을 보여 주는 방법',
          images: [
            { src: '/media/ide-lock-apps.jpg', w: 1156, alt: '내 앱 목록에서 잠금 아이콘과 Pro 에서 앱을 더 만들 수 있어요 문구가 있는 빈 자리', caption: '잠긴 자리는 숨기지 않고 잠금 표시와 함께 둬요' },
            { src: '/media/ide-lock-share.jpg', w: 1156, alt: '공유 화면의 Pro 에서 열리는 공유 목록', caption: 'Pro에서 열리는 기능도 같은 화면에 보여 줘요' },
            { src: '/media/ide-lock-limit.jpg', w: 520, alt: '체험에서는 앱을 1개만 만들 수 있어요 안내와 지금 앱 고치기, Pro 로 바꾸기 버튼', caption: '누르면 이유와 다음 행동을 함께 알려 줘요' },
          ],
        },
      },
      {
        title: '라이브러리 업데이트는 픽셀로 비교한다',
        problem: '2026년 11월 6일 CoUI 라이브러리 업데이트 뒤 Button의 바탕 레이어가 지워져 primary, secondary, tonal, destructive 바탕이 사라졌습니다. RadioGroup 120개 변형 중 1개만 라벨 속성에 연결돼 "Radio" 글자가 나타났습니다.',
        options: '화면을 하나씩 눈으로 확인. 업데이트를 미루기. 같은 배율로 구역을 찍어 전후 비교.',
        decision: '26개 구역을 같은 배율로 찍어 픽셀을 비교했습니다. 원인을 정리해 코드 쪽에서 바탕 레이어와 라벨 연결을 복구했습니다.',
        why: '185개 화면을 눈으로 다 볼 수 없고, 바뀐 곳이 작아서 놓치기 쉬웠습니다.',
        figure: { caption: 'Fig. 03  업데이트 전후 26구역 비교', images: [] },
      },
    ],
    kind: 'main',
    number: '02',
    title: 'Cocode IDE',
    heroTitle: 'Cocode IDE',
    heroLabel: 'Product · Permissions · Agent UX',
    heroPill: '말로 앱을 만들고 AI 에이전트로 이어서 고치는 IDE',
    dates: ['2026', 'Now'],
    tags: ['Product', 'Permissions', 'Agent UX'],
    summary: '말로 앱을 만들고, 원하는 AI 에이전트로 이어서 고치는 데스크톱 IDE',
    org: 'Cocode',
    highlight: 'Free · Pro · Admin',
    overviewLead: 'AI 에이전트가 혼자 바꾸지 않고 먼저 묻는 데스크톱 IDE를 기획하고 디자인했습니다.',
    overviewBody:
      '바뀔 파일을 보여 주고 허용을 받는 승인 카드, 한도에 닿아도 몰래 넘기지 않고 이어받을 에이전트와 넘길 내용을 고르게 하는 흐름을 만들었습니다. 같은 제품을 코드를 모르는 사업자와 개발팀이 함께 쓰기 때문에, 권한마다 보이는 것과 할 수 있는 일을 나눴습니다.',
    meta: [
      { label: 'Period', value: '2026.10' },
      { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
      { label: 'Role', value: '기획 · 디자인' },
      { label: 'What I did', value: '승인·이어받기 흐름 설계, 권한별 화면 설계, 예외 상태 설계, 창 크기별 작업 공간 규칙' },
    ],
  },
  {
    slug: 'meetswap',
    kind: 'main',
    number: '03',
    title: 'Meetswap (가명)',
    heroTitle: 'Meetswap',
    heroLabel: 'Brand · Mobile · Console',
    heroPill: '개인 간 환전 앱과 운영 콘솔',
    dates: ['2026'],
    tags: ['Brand', 'Mobile', 'Console'],
    summary: '브랜드부터 만든 개인 간 환전 앱과 운영 콘솔',
    org: 'Client project',
    highlight: '106 screens · 727 links · 0 broken',
    overviewLead: '개인 간 환전 앱과 웹 운영 콘솔을 브랜드부터 만든 외주 프로젝트입니다.',
    overviewBody:
      '화면을 먼저 완성한 뒤 CoUI로 옮겼고, 옮기면서 나온 차이는 CoUI 개선으로 돌려보냈습니다. 개발을 마치고 출시를 준비하고 있습니다.',
    meta: [
      { label: 'Period', value: `2026 ${TBD}`, unconfirmed: true },
      { label: 'Team', value: TBD, unconfirmed: true },
      { label: 'Role', value: '브랜드 · 앱 · 콘솔 디자인' },
      { label: 'What I did', value: '브랜드, 화면 106개, 프로토타입, CoUI 적용과 개선' },
    ],
    note: '클라이언트 요청으로 일부 정보를 바꿨어요.',
  },
  {
    slug: 'cocode-im',
    kind: 'short',
    number: '04',
    title: 'cocode.im',
    heroTitle: 'cocode.im',
    heroLabel: 'Web · Prompt demo',
    heroPill: '회사 사이트 개편',
    dates: ['2026'],
    tags: ['Web', 'Prompt demo'],
    summary: '한 줄 요청이 서비스가 되는 과정을 첫 화면에서 보여 주는 회사 사이트 개편',
    org: 'Cocode · 출시됨',
    overviewLead:
      '코코드를 앱, 웹, 서버를 한 팀이 만들고 넘기는 개발사로 다시 소개하는 개편입니다. 운영 중인 고객 사례가 거의 없어서 숫자 대신 만드는 과정을 보여 주기로 했습니다.',
    meta: [
      { label: 'Period', value: '2026.09 ~ 2026.11' },
      { label: 'Role', value: '디자인 · 카피 (범위 확인 필요)', unconfirmed: true },
      { label: 'Status', value: '출시됨' },
    ],
  },
  {
    slug: 'miracle-alarm',
    kind: 'short',
    number: '05',
    title: 'Miracle Alarm',
    heroTitle: 'Miracle Alarm',
    heroLabel: 'Mobile · Brand',
    heroPill: '알람이 울리면 고른 유튜브 영상이 켜지는 알람 앱',
    dates: ['2026'],
    tags: ['Mobile', 'Brand'],
    summary: '알람이 울리면 고른 유튜브 영상이 켜지는 알람 앱',
    org: 'Cocode · 출시됨',
    overviewLead:
      '앱(iOS, Android, 태블릿), 운영 콘솔, 제품 사이트를 함께 디자인했습니다. 가장 오래 붙잡은 것은 OS 알람 규격이었습니다.',
    meta: [
      { label: 'Period', value: `2026 ${TBD}`, unconfirmed: true },
      { label: 'Role', value: '브랜드 · 앱 · 콘솔 · 사이트' },
      { label: 'Status', value: '출시됨' },
    ],
  },
  {
    slug: 'store-operations-flow',
    kind: 'short',
    number: '06',
    title: 'Store Operations Flow',
    heroTitle: 'Store Operations Flow',
    heroLabel: 'Workflow · Field QA',
    heroPill: '무인매장 ERP 운영 흐름 개선',
    dates: ['2023', '~ 2024'],
    tags: ['Workflow', 'Field QA'],
    summary: '바코드로 상품을 찾고 필요한 업무로 잇는 무인매장 운영 흐름',
    org: 'Fainders.AI',
    highlight: '6 → 3 steps',
    overviewLead:
      'AI 무인매장을 운영하는 사람이 쓰는 Web과 Mobile ERP를 맡았습니다. 매장 운영과 디지털 시스템이 동시에 돌아가야 하는 환경이라 현장에서 검증했습니다.',
    meta: [
      { label: 'Period', value: '2023.05 ~ 2024.06' },
      { label: 'Role', value: 'Product Designer' },
      { label: 'Status', value: '선임 디자이너 피드백을 받으며 주도' },
    ],
  },
  {
    slug: 'notification-rules',
    kind: 'short',
    number: '07',
    title: 'Notification Rules',
    heroTitle: 'Notification Rules',
    heroLabel: 'Audit log · UX writing',
    heroPill: '협업 알림과 기록 규칙',
    dates: ['2026'], // 목록은 연도만. 정확한 기간(2026.02 ~ 05)은 케이스 페이지 Period에
    tags: ['Audit log', 'UX writing'],
    summary: '기관투자자용 SaaS의 협업 알림과 기록 규칙',
    org: 'Norric · B2B SaaS',
    overviewLead:
      '기관투자자의 실사 질의서(DDQ)를 자동화하는 뉴욕 기반 SaaS에서 일했습니다. 여러 화면에 걸쳐 적용되는 규칙을 정리하는 일을 주로 맡았습니다.',
    meta: [
      { label: 'Period', value: '2026.02 ~ 2026.05' },
      { label: 'Role', value: 'Product Designer' },
    ],
  },
]

// Figma 케이스 페이지의 섹션 순서. 내용은 아직 와이어프레임 자리표시예요.
export const MAIN_SECTIONS = [
  'Results',
  'Context',
  'Decision 01',
  'Decision 02',
  'Decision 03',
  'Outputs',
  'Interactive demo',
  'Validation',
  'Retrospective',
]
export const SHORT_SECTIONS = ['Visual', 'Points']

export const findCase = (slug?: string) => WORK.find((w) => w.slug === slug)
