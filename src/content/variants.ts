// 지원하는 회사별 맞춤 홈. 케이스 상세 페이지는 그대로 같이 쓰고,
// 홈의 소개 문장, 케이스 순서, 목록 한 줄 설명, "공고와 이어지는 경험"만 바꿔요.
// 메뉴에는 연결하지 않고, 검색 엔진에도 노출하지 않아요(seo.ts의 noindex).

export type FitRow = {
  /** 공고 쪽 키워드 */
  label: string
  /** 연결되는 케이스 slug */
  case: string
  /** 근거 한두 문장. 케이스에 실제로 있는 내용만 */
  proof: string
}

export type Variant = {
  slug: string
  company: string
  /** 홈 (About) 자리 문장 */
  statement: string
  /** 메인·짧은 케이스 순서 (slug) */
  main: string[]
  short: string[]
  /** 목록 한 줄 설명을 이 회사용으로 바꿀 때 */
  summaries?: Record<string, string>
  /** 이 버전에서만 바꾸는 케이스 첫 문장 (==핵심 구절== 표기 그대로) */
  cases?: Record<string, { overviewLead?: string }>
  fitTitle: string
  fit: FitRow[]
  meta: { title: string; description: string }
}

export const VARIANTS: Variant[] = [
  {
    slug: 'tossbank',
    company: 'Toss Bank',
    statement:
      '복잡한 정책을 쉬운 화면으로 바꾸는 프로덕트 디자이너. 사용자가 실제로 겪는 흐름을 살피고, 규칙을 설계하고 시스템으로 정리한 뒤, 직접 만들어 확인합니다.',
    main: ['bottari', 'cocode-ide', 'coui'],
    short: ['store-operations-flow', 'notification-rules', 'cocode-im'],
    summaries: {
      bottari: '처음 보는 사람끼리 직접 만나 현금을 바꾸는 C2C 환전 앱과 운영 콘솔을 브랜드부터 설계',
      'cocode-ide': '권한에 따라 달라지는 화면과, 바꾸기 전에 보여 주고 묻는 에이전트 흐름을 설계한 데스크톱 앱',
      coui: '사람, 코드, AI 에이전트가 같은 규칙을 보도록 다시 만든 디자인 시스템',
      'store-operations-flow': '운영팀 인터뷰와 매장 QA로 상품 처리 단계를 6단계에서 3단계로 줄인 무인매장 운영 도구',
      'notification-rules': '기관투자자용 B2B SaaS에서 10가지 알림을 중요도와 문장 규칙으로 정리',
    },
    cases: {
      bottari: {
        overviewLead:
          'Bottari FX는 처음 보는 사람끼리 만나 현금을 바꾸는 환전 앱입니다. 하루 거래 한도 같은 규칙과 처음 만나는 사람에 대한 불안을 풀어, ==사용자가 안심하고 거래할 수 있는 흐름을== 앱과 운영 콘솔에 설계했습니다.',
      },
      'store-operations-flow': {
        overviewLead:
          'Mobile ERP는 AI 무인매장 운영자가 입고, 재고 확인, 폐기를 처리하는 내부 운영 도구입니다. 운영팀 인터뷰와 매장 QA로 ==운영자가 실제로 일하는 순서를== 찾고, 그 순서대로 흐름을 다시 설계했습니다.',
      },
      'notification-rules': {
        overviewLead:
          'Norric은 기관투자자의 실사 질의서(DDQ)를 팀이 함께 작성하는 B2B SaaS입니다. 여러 사람이 함께 고치는 문서에서 누가 무엇을 했는지 놓치지 않도록 ==알림과 편집 기록의 규칙==을 설계했습니다.',
      },
      'cocode-ide': {
        overviewLead:
          'Cocode IDE는 말로 앱을 만들고 AI가 코드를 고쳐 주는 데스크톱 앱입니다. Free, Pro, Admin 권한마다 다른 정보를 ==하나의 화면 구조로== 정리하는 서비스 기획과 UX·UI 디자인을 맡아 2026년 10월에 출시했습니다.',
      },
    },
    fitTitle: '토스뱅크 공고와 이어지는 경험',
    fit: [
      {
        label: '외환 · 금융',
        case: 'bottari',
        proof: '처음 보는 사람과 현금을 바꾸는 불안을 안전한 만날 장소, 대화 안의 위험 안내, 본인인증과 후기로 풀었습니다.',
      },
      {
        label: '인터널 제품',
        case: 'store-operations-flow',
        proof: '매장 운영자의 실제 업무 순서를 따라가 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      },
      {
        label: '복잡한 정책',
        case: 'notification-rules',
        proof: '10가지 알림 이벤트를 중요도별로 나누고, 누가 무엇을 했는지 바로 읽히는 문장 규칙을 정했습니다.',
      },
      {
        label: '데스크톱 UI',
        case: 'cocode-ide',
        proof: 'Free, Pro, Admin 권한과 창 폭에 따라 달라지는 화면을 하나의 홈 구조로 설계했습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · Toss Bank Product Designer 지원',
      description: '복잡한 정책을 쉬운 화면으로 바꾸는 프로덕트 디자이너 윤혜민입니다. 환전 앱, 운영 도구, 기관투자자용 SaaS의 알림 규칙을 설계했습니다.',
    },
  },
]

export const findVariant = (slug: string) => VARIANTS.find((v) => v.slug === slug)
