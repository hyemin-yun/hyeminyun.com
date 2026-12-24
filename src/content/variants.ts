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
  /** About 페이지 소개 문단을 이 회사용으로 바꿀 때 */
  aboutParagraphs?: string[]
  /** About 경력 줄(회사 이름 기준)의 직함·설명을 바꿀 때 */
  aboutExperience?: Record<string, { role?: string; desc?: string }>
  /** About Capabilities를 통째로 바꿀 때 */
  aboutCapabilities?: { title: string; items: string[] }[]
  fitTitle: string
  fit: FitRow[]
  meta: { title: string; description: string }
}

export const VARIANTS: Variant[] = [
  {
    slug: 'tossbank',
    company: 'Toss Bank',
    aboutParagraphs: [
      '복잡한 정책과 업무를 사람이 따라가기 쉬운 흐름으로 정리하는 일을 해 왔습니다. C2C 환전 앱 Bottari를 처음부터 설계했고, 기관투자자용 금융 SaaS에서는 알림과 활동 기록(Audit Log) 기능을 설계했습니다.',
      '무인매장 ERP에서는 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다. 지금은 코코드의 유일한 디자이너로 문제 정의부터 출시까지 맡고 있습니다.',
    ],
    aboutExperience: {
      Cocode: { role: 'Product Designer', desc: 'C2C 환전 앱 Bottari 0→1, Cocode IDE 요금제·권한 설계, 디자인 시스템 CoUI' },
      Norric: { desc: '금융 SaaS 알림과 활동 기록(Audit Log), 디자인 시스템 0→1, UX writing과 QA 문서' },
      'Fainders.AI': { desc: '운영자 Mobile ERP 업무 흐름 개선, 키오스크·입장 게이트·전자영수증, 현장 QA' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['정책 · 권한 설계', 'Workflow · IA', '내부 운영 도구', 'UX writing'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Design engineering', items: ['Figma ↔ code', 'Claude Code · MCP', 'Figma plugins', 'GitHub'] },
      { title: 'Motion', items: ['Lottie', 'Video · motion graphics'] },
    ],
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
    fitTitle: '토스뱅크에서 이어갈 경험',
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
  {
    slug: 'apex',
    company: 'APEX Mobility',
    aboutParagraphs: [
      '고객이 쓰는 화면과 운영자가 쓰는 도구를 함께 설계해 왔습니다. C2C 환전 앱 Bottari에서는 고객 앱과 운영 콘솔을 처음부터 같이 만들었고, 무인매장 ERP에서는 매장 현장에서 직접 QA하며 운영자 흐름을 고쳤습니다.',
      '디자인 기준을 토큰과 AI 규칙으로 옮겨, 코드와 AI가 같은 기준으로 화면을 만들게 했습니다. 설계한 화면은 Claude Code로 직접 구현해, 실제로 동작하는 상태에서 확인합니다.',
    ],
    aboutExperience: {
      Cocode: { desc: '고객 앱·운영 콘솔 0→1(Bottari), 디자인 기준을 코드와 AI로 잇는 CoUI, Cocode IDE' },
      'Fainders.AI': { desc: '무인매장 운영자 도구와 현장 QA, 키오스크·입장 게이트·전자영수증 고객 화면' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['고객 · 운영자 흐름', 'Workflow · IA', '권한 설계', 'UX writing'] },
      { title: 'Design engineering', items: ['Figma ↔ code', 'AI 프로토타입', 'Claude Code · MCP', 'Figma plugins', 'GitHub'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Motion', items: ['Lottie', 'Video · motion graphics'] },
    ],
    statement:
      '복잡한 서비스를 쉬운 흐름으로 바꾸는 프로덕트 디자이너. 고객과 운영자의 경험을 함께 설계하고, 시스템으로 정리한 뒤, AI와 함께 구현합니다.',
    main: ['bottari', 'coui', 'cocode-ide'],
    short: ['store-operations-flow', 'cocode-im', 'notification-rules'],
    summaries: {
      bottari: '지도에서 만날 장소를 고르고 약속까지 이어지는 C2C 환전 앱과 운영 콘솔을 처음부터 설계',
      coui: '디자인 기준을 코드와 AI 에이전트가 같은 규칙으로 쓰도록 다시 만든 디자인 시스템',
      'cocode-ide': 'AI 에이전트가 일하는 동안 바뀌는 상태를 보여 주고 묻는 흐름을 설계한 데스크톱 앱',
      'store-operations-flow': '매장 운영자의 업무 순서를 따라가 상품 처리 단계를 6단계에서 3단계로 줄인 운영자 도구',
      'cocode-im': '15개 페이지 프로토타입을 AI 도구로 직접 만들어 넘긴 회사 사이트 개편',
    },
    cases: {
      bottari: {
        overviewLead:
          'Bottari FX는 처음 보는 사람끼리 만나 현금을 바꾸는 환전 앱입니다. 지도에서 만날 장소를 고르고 대화에서 약속을 잡는 흐름부터 운영 콘솔까지, ==고객과 운영자가 함께 쓰는 서비스를 처음부터== 설계했습니다.',
      },
      'cocode-ide': {
        overviewLead:
          'Cocode IDE는 말로 앱을 만들고 AI가 코드를 고쳐 주는 데스크톱 앱입니다. 에이전트가 일하는 동안 ==무엇이 바뀌는지 보여 주고 먼저 묻는 흐름==을 기획하고 디자인해 2026년 10월에 출시했습니다.',
      },
      'store-operations-flow': {
        overviewLead:
          'Mobile ERP는 AI 무인매장 운영자가 매장에서 입고, 재고 확인, 폐기를 처리하는 운영자 도구입니다. 재고와 유통기한처럼 계속 바뀌는 상태를 ==운영자가 일하는 순서대로== 볼 수 있게 다시 설계했습니다.',
      },
    },
    fitTitle: '에이펙스 모빌리티에서 이어갈 경험',
    fit: [
      {
        label: '고객 경험 0→1',
        case: 'bottari',
        proof: '로고도 없던 서비스를 브랜드부터 시작해, 지도에서 안전한 장소를 고르고 대화에서 약속을 잡는 흐름까지 설계했습니다.',
      },
      {
        label: '운영자 도구',
        case: 'store-operations-flow',
        proof: '운영팀 인터뷰와 매장 QA로 실제 업무 순서를 찾고, 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      },
      {
        label: '디자인 기준을 코드와 AI에',
        case: 'coui',
        proof: '디자인 규칙을 기여 가이드, 저장소 규칙, AI 에이전트 스킬 세 곳에 옮겨 사람과 AI가 같은 기준으로 만들게 했습니다.',
      },
      {
        label: 'AI로 만든 프로토타입',
        case: 'cocode-im',
        proof: '15개 페이지 프로토타입과 히어로 애니메이션을 Claude Code와 함께 코드로 만들어 개발팀에 넘겼습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · APEX Mobility Product Designer 지원',
      description: '상태가 복잡한 서비스를 쉬운 흐름으로 바꾸는 프로덕트 디자이너 윤혜민입니다. 고객 앱과 운영자 도구, 코드와 AI에 연결된 디자인 시스템을 만들었습니다.',
    },
  },
  {
    slug: 'bioresearch',
    company: 'Bio-Research.AI',
    aboutParagraphs: [
      '프로덕트와 브랜드를 함께 설계해 왔습니다. C2C 환전 앱 Bottari에서는 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 만들었고, 회사 사이트 cocode.im 개편에서는 비주얼과 모션 방향을 정했습니다.',
      '디자인 토큰과 컴포넌트 규칙을 정하고, 그 기준을 개발팀과 AI가 같은 저장소에서 쓰도록 옮겼습니다. 디자인 시스템 문서 사이트는 Claude Code로 직접 구현해 배포했습니다.',
    ],
    aboutExperience: {
      Cocode: { desc: '디자인 시스템 CoUI와 문서 사이트, C2C 환전 앱 Bottari 브랜드·앱 0→1, cocode.im 개편, Cocode IDE' },
      Norric: { desc: '기관투자자용 B2B SaaS 알림 규칙과 활동 기록(Audit Log), 디자인 시스템 0→1, UX writing과 QA 문서' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['Workflow · IA', 'B2B · Admin', '권한 설계', 'UX writing'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Brand', items: ['브랜드 가이드', '랜딩 페이지', 'Motion · 그래픽'] },
      { title: 'Design engineering', items: ['Claude Code · MCP', 'Figma ↔ code', 'Figma plugins', 'GitHub'] },
    ],
    statement:
      '복잡한 정보를 빠르게 읽히는 화면으로 정리하는 프로덕트 디자이너. 디자인 시스템과 브랜드 기준을 세우고, AI 도구로 직접 구현해 확인합니다.',
    main: ['coui', 'bottari', 'cocode-ide'],
    short: ['cocode-im', 'notification-rules'],
    summaries: {
      coui: '토큰과 컴포넌트 규칙을 다시 정하고, 개발팀과 AI가 같은 기준으로 쓰도록 문서 사이트까지 직접 구현한 디자인 시스템',
      bottari: '로고도 없던 C2C 환전 서비스의 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 설계',
      'cocode-ide': 'AI 에이전트가 일하는 동안 바뀌는 상태를 보여 주고 묻는 흐름을 설계한 데스크톱 앱',
      'cocode-im': '비주얼과 모션 방향을 정하고, 15개 페이지 프로토타입을 AI 도구로 직접 만들어 넘긴 회사 사이트 개편',
      'notification-rules': '기관투자자용 B2B SaaS에서 알림이 다음 할 일이 되도록 무엇을 누구에게 보여 줄지 정한 규칙',
    },
    fitTitle: 'Bio-Research.AI에서 이어갈 경험',
    fit: [
      {
        label: '토큰과 컴포넌트를 개발과 같은 기준으로',
        case: 'coui',
        proof: '디자인 규칙을 기여 가이드, 저장소 규칙, AI 에이전트 스킬 세 곳에 옮겨 개발자와 AI가 같은 기준으로 만들게 했고, 문서 사이트는 직접 구현해 배포했습니다.',
      },
      {
        label: '프로덕트와 브랜드를 함께',
        case: 'bottari',
        proof: '로고도 없던 서비스의 브랜드 가이드를 만들고, 고객 앱과 운영 콘솔 화면까지 처음부터 설계했습니다.',
      },
      {
        label: '랜딩 페이지 리뉴얼',
        case: 'cocode-im',
        proof: '회사 사이트 개편에서 비주얼과 모션 방향을 정하고, 15개 페이지 프로토타입을 Claude Code와 함께 코드로 만들어 넘겼습니다.',
      },
      {
        label: '투자기관이 쓰는 B2B SaaS',
        case: 'notification-rules',
        proof: '기관투자자용 SaaS에서 프로젝트를 열지 않아도 다음 할 일을 알 수 있도록 알림 규칙을 설계했습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · Bio-Research.AI Product Designer 지원',
      description: '복잡한 정보를 빠르게 읽히는 화면으로 정리하는 프로덕트 디자이너 윤혜민입니다. 디자인 시스템과 브랜드 기준을 세우고, AI 도구로 직접 구현해 확인합니다.',
    },
  },
  {
    slug: 'mpag',
    company: 'MPAG',
    aboutParagraphs: [
      '앱을 처음 만드는 단계부터 실제로 쓰이는 단계까지 설계해 왔습니다. C2C 환전 앱 Bottari에서는 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 만들었고, 무인매장 운영 앱에서는 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      '지금은 코코드의 유일한 디자이너로 디자인 시스템 CoUI를 총괄합니다. 160개 이상 컴포넌트의 규칙을 다시 정하고, 디자이너와 개발자, AI가 같은 기준으로 화면을 만들도록 가이드와 검수 기준을 세웠습니다.',
    ],
    aboutExperience: {
      Cocode: { role: 'Product Designer', desc: '디자인 시스템 CoUI 총괄, C2C 환전 앱 Bottari 브랜드·앱 0→1, Cocode IDE, cocode.im 개편' },
      Norric: { desc: '뉴욕 기관투자자용 B2B SaaS 디자인 시스템 0→1, 알림 규칙과 활동 기록(Audit Log), UX writing과 QA 문서' },
      'Fainders.AI': { desc: 'AI 무인매장 Mobile ERP 앱 업무 흐름 개선, 키오스크·입장 게이트·전자영수증, 현장 QA' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['App UX/UI', 'Workflow · IA', 'UX writing'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site', 'Guidelines · QA'] },
      { title: 'Brand · Graphic', items: ['브랜드 가이드', 'Motion · Lottie', 'Video · motion graphics'] },
      { title: 'Design engineering', items: ['Figma ↔ code', 'Claude Code · MCP', 'Figma plugins'] },
    ],
    statement:
      '앱의 경험과 기준을 함께 설계하는 프로덕트 디자이너. 디자인 시스템을 직접 만들고 운영하며, 화면과 브랜드를 같은 기준으로 다듬습니다.',
    main: ['bottari', 'coui', 'cocode-ide'],
    short: ['store-operations-flow', 'cocode-im', 'notification-rules'],
    summaries: {
      bottari: '로고도 없던 C2C 환전 앱의 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 설계',
      coui: '160개 이상 컴포넌트의 규칙을 다시 정하고, 디자이너와 개발자, AI가 같은 기준으로 쓰도록 운영하는 디자인 시스템',
      'cocode-ide': 'AI 에이전트가 일하는 동안 바뀌는 상태를 보여 주고 묻는 흐름을 설계해 출시한 데스크톱 앱',
      'store-operations-flow': '매장 운영자의 업무 순서를 따라가 상품 처리 단계를 6단계에서 3단계로 줄인 모바일 앱',
      'cocode-im': '비주얼과 모션 방향을 정하고, 시안과 실제 페이지를 1px까지 맞춘 회사 사이트 개편',
      'notification-rules': '뉴욕 기관투자자용 B2B SaaS에서 무엇을 누구에게 보여 줄지 정한 알림 규칙',
    },
    fitTitle: '엠피에이지에서 이어갈 경험',
    fit: [
      {
        label: '앱 경험 0→1',
        case: 'bottari',
        proof: '로고도 없던 서비스의 브랜드 가이드를 만들고, 고객 앱과 운영 콘솔 화면 106개를 처음부터 설계했습니다.',
      },
      {
        label: '디자인 시스템 구축과 운영',
        case: 'coui',
        proof: '160개 이상 컴포넌트의 색, 반경, 글자 규칙을 다시 정하고, 라이트·다크·고대비 4개 모드에서 새 대비 위반 0건을 지켰습니다.',
      },
      {
        label: '그래픽과 모션',
        case: 'cocode-im',
        proof: '회사 사이트 개편에서 비주얼과 모션 방향을 정하고, 본문과 경쟁하던 그래픽을 정리해 읽히는 화면으로 바꿨습니다.',
      },
      {
        label: '해외 사용자 대상 서비스',
        case: 'notification-rules',
        proof: '뉴욕 기관투자자를 위한 B2B SaaS에서 알림 규칙과 알림 문장 규칙을 설계했습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · MPAG Product Designer 지원',
      description: '앱의 경험과 기준을 함께 설계하는 프로덕트 디자이너 윤혜민입니다. 디자인 시스템을 직접 만들고 운영하며, 화면과 브랜드를 같은 기준으로 다듬습니다.',
    },
  },
  {
    slug: 'aroa',
    company: 'Aroa Labs',
    aboutParagraphs: [
      '현장의 업무 순서에서 문제를 찾아 왔습니다. 무인매장 운영 도구에서는 운영팀 인터뷰와 매장 QA로 실제 순서를 찾아 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였고, 기관투자자용 B2B SaaS에서는 알림과 활동 기록(Audit Log)을 설계했습니다.',
      '지금은 코코드의 유일한 디자이너로 디자인 시스템 CoUI를 총괄합니다. 토큰과 컴포넌트 규칙을 정하고, Claude Code와 함께 개발팀과 같은 저장소에 직접 반영합니다.',
    ],
    aboutExperience: {
      Cocode: { desc: '디자인 시스템 CoUI 총괄과 코드 반영, AI 에이전트 데스크톱 앱 Cocode IDE, C2C 환전 앱 Bottari 0→1' },
      Norric: { desc: '기관투자자용 B2B SaaS 알림 규칙과 활동 기록(Audit Log), 디자인 시스템 0→1, UX writing과 QA 문서' },
      'Fainders.AI': { desc: '운영자 Mobile ERP 업무 흐름 개선과 현장 QA, 키오스크·입장 게이트·전자영수증' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['Workflow · IA', 'B2B · Admin', '현장 리서치 · QA', 'UX writing'] },
      { title: 'Design engineering', items: ['Claude Code · MCP', 'Figma ↔ code', 'GitHub', 'Figma plugins'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Motion', items: ['Lottie', 'Video · motion graphics'] },
    ],
    statement:
      '설계한 것을 직접 만들어 확인하는 프로덕트 디자이너. 현장의 업무 순서에서 문제를 찾고, 화면과 규칙으로 풀어낸 뒤, 개발팀과 같은 코드로 완성합니다.',
    main: ['coui', 'cocode-ide', 'bottari'],
    short: ['store-operations-flow', 'notification-rules', 'cocode-im'],
    summaries: {
      coui: '토큰과 컴포넌트 규칙을 다시 정하고, Claude Code와 함께 개발팀 저장소에 직접 반영한 디자인 시스템',
      'cocode-ide': 'AI 에이전트가 일하는 동안 바뀌는 상태를 보여 주고 묻는 흐름을 기획부터 출시까지 맡은 데스크톱 앱',
      bottari: '고객 앱과 운영 콘솔을 처음부터 함께 설계한 C2C 환전 서비스',
      'store-operations-flow': '운영팀 인터뷰와 매장 QA로 업무 순서를 찾아 상품 처리 단계를 6단계에서 3단계로 줄인 운영자 도구',
      'notification-rules': '기관투자자용 B2B SaaS에서 알림이 다음 할 일이 되도록 무엇을 누구에게 보여 줄지 정한 규칙',
      'cocode-im': '15개 페이지 프로토타입을 Claude Code로 직접 만들어 개발팀에 넘긴 회사 사이트 개편',
    },
    cases: {
      'store-operations-flow': {
        overviewLead:
          'Mobile ERP는 AI 무인매장 운영자가 매장에서 입고, 재고 확인, 폐기를 처리하는 운영자 도구입니다. 운영팀 인터뷰와 매장 QA로 ==운영자가 실제로 일하는 순서==를 찾아 다시 설계했습니다.',
      },
    },
    fitTitle: '아로아랩스에서 이어갈 경험',
    fit: [
      {
        label: '현장의 업무 도구',
        case: 'store-operations-flow',
        proof: '운영팀 인터뷰와 매장 QA로 실제 업무 순서를 찾고, 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      },
      {
        label: '개발팀과 같은 저장소에서',
        case: 'coui',
        proof: '160개 이상 컴포넌트의 규칙을 다시 정하고, Claude Code와 함께 개발팀 저장소에 직접 반영하며 리디자인을 이끌었습니다.',
      },
      {
        label: '복잡한 B2B SaaS',
        case: 'notification-rules',
        proof: '기관투자자용 SaaS에서 여러 사람이 함께 쓰는 문서의 알림을 중요도와 문장 규칙으로 정리했습니다.',
      },
      {
        label: 'AI로 만든 동작하는 결과물',
        case: 'cocode-im',
        proof: '15개 페이지 프로토타입과 히어로 애니메이션을 Claude Code와 함께 코드로 만들어 개발팀에 넘겼습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · Aroa Labs Product Designer 지원',
      description: '설계한 것을 직접 만들어 확인하는 프로덕트 디자이너 윤혜민입니다. 현장의 업무 순서에서 문제를 찾고, 화면과 규칙으로 풀어낸 뒤, 개발팀과 같은 코드로 완성합니다.',
    },
  },
  {
    slug: 'ride',
    company: 'Ride',
    aboutParagraphs: [
      '서비스의 처음부터 운영까지 넓게 맡아 왔습니다. C2C 환전 앱 Bottari에서는 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 설계했고, 무인매장 운영 도구에서는 운영팀 인터뷰와 매장 QA로 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      '지금은 코코드의 유일한 디자이너로 앱과 데스크톱 제품, 회사 웹사이트, 디자인 시스템을 함께 맡고 있습니다. 설계한 화면은 Claude Code로 직접 구현해, 실제로 동작하는 상태에서 확인합니다.',
    ],
    aboutExperience: {
      Cocode: { role: 'Product Designer', desc: 'C2C 환전 앱 Bottari 브랜드·앱·운영 콘솔 0→1, 회사 사이트 cocode.im 개편, Cocode IDE, 디자인 시스템 CoUI' },
      Norric: { desc: 'B2B SaaS 기능 고도화와 UX writing 가이드, 알림 규칙과 활동 기록(Audit Log), 디자인 시스템 0→1' },
      'Fainders.AI': { desc: '운영자 Mobile ERP 업무 흐름 개선, 키오스크·입장 게이트·전자영수증, 현장 QA' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['Web · App', 'B2B · Admin', 'Workflow · IA', 'UX writing'] },
      { title: 'Brand · Graphic', items: ['브랜드 가이드', '웹사이트', 'Motion · Lottie'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Design engineering', items: ['Claude Code · MCP', 'Figma ↔ code', 'Figma plugins'] },
    ],
    statement:
      '서비스의 처음부터 운영까지 넓게 설계하는 프로덕트 디자이너. 고객 앱과 운영 어드민을 함께 만들고, 브랜드와 웹사이트까지 같은 기준으로 다듬습니다.',
    main: ['bottari', 'cocode-ide', 'coui'],
    short: ['store-operations-flow', 'cocode-im', 'notification-rules'],
    summaries: {
      bottari: '로고도 없던 C2C 환전 서비스의 브랜드 가이드부터 고객 앱과 운영 콘솔까지 처음부터 설계',
      'cocode-ide': 'Free·Pro·Admin 권한마다 다른 정보를 하나의 구조로 정리하고 기획부터 출시까지 맡은 데스크톱 앱',
      coui: '여러 제품이 같은 기준으로 만들어지도록 160개 이상 컴포넌트의 규칙을 다시 정한 디자인 시스템',
      'store-operations-flow': '운영팀 인터뷰와 매장 QA로 업무 순서를 찾아 상품 처리 단계를 6단계에서 3단계로 줄인 운영자 도구',
      'cocode-im': '비주얼과 모션 방향을 정하고, 프로토타입을 Claude Code로 직접 만들어 넘긴 회사 사이트 개편',
      'notification-rules': '누가 무엇을 했는지 바로 읽히도록 알림의 중요도와 문장 규칙을 정한 B2B SaaS 알림',
    },
    fitTitle: '라이드에서 이어갈 경험',
    fit: [
      {
        label: '고객 앱과 어드민을 함께',
        case: 'bottari',
        proof: '로고도 없던 서비스의 브랜드 가이드를 만들고, 고객 앱과 운영 콘솔 화면 106개를 처음부터 설계했습니다.',
      },
      {
        label: '현장의 반복 업무',
        case: 'store-operations-flow',
        proof: '운영팀 인터뷰와 매장 QA로 실제 업무 순서를 찾고, 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      },
      {
        label: '브랜드와 웹사이트',
        case: 'cocode-im',
        proof: '회사 사이트 개편에서 비주얼과 모션 방향을 정하고, 15개 페이지 프로토타입을 Claude Code와 함께 코드로 만들어 넘겼습니다.',
      },
      {
        label: 'UX 문구 기준',
        case: 'notification-rules',
        proof: '누가, 무엇을, 누구에게, 몇 건을 했는지 바로 읽히도록 알림 문장 규칙을 정했습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · Ride Product Designer 지원',
      description: '서비스의 처음부터 운영까지 넓게 설계하는 프로덕트 디자이너 윤혜민입니다. 고객 앱과 운영 어드민을 함께 만들고, 브랜드와 웹사이트까지 같은 기준으로 다듬습니다.',
    },
  },
  {
    slug: 'elice',
    company: 'Elice',
    aboutParagraphs: [
      'AI가 일하는 과정을 사용자가 이해하고 믿을 수 있는 화면으로 설계해 왔습니다. Cocode IDE에서는 AI가 파일을 바꾸기 전에 바뀔 내용을 보여 주고 허용을 묻는 흐름을 기획하고 디자인해 출시했습니다.',
      '여러 사용자가 함께 쓰는 제품의 요구사항을 하나의 흐름으로 정리하는 일도 해 왔습니다. 기관투자자용 B2B SaaS에서는 알림과 활동 기록(Audit Log)을, 무인매장에서는 고객 화면과 운영자 도구를 함께 설계했습니다. 지금은 디자인 시스템 CoUI를 총괄하며 확장 가능한 기준을 세우고 있습니다.',
    ],
    aboutExperience: {
      Cocode: { desc: 'AI 에이전트 데스크톱 앱 Cocode IDE, 디자인 시스템 CoUI 총괄, C2C 환전 앱 Bottari 0→1, cocode.im 개편' },
      Norric: { desc: '기관투자자용 B2B SaaS 알림 규칙과 활동 기록(Audit Log), 디자인 시스템 0→1, UX writing과 QA 문서' },
      'Fainders.AI': { desc: '운영자 Mobile ERP 업무 흐름 개선, 키오스크·입장 게이트·전자영수증 고객 화면, 현장 QA' },
    },
    aboutCapabilities: [
      { title: 'Product design', items: ['AI agent UX', 'B2B · SaaS', '권한 설계', 'Workflow · IA'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
      { title: 'Design engineering', items: ['Claude Code · MCP', 'Figma ↔ code', 'Figma plugins', 'GitHub'] },
      { title: 'Motion', items: ['Lottie', 'Video · motion graphics'] },
    ],
    statement:
      'AI가 일하는 과정을 이해하고 믿을 수 있는 화면으로 설계하는 프로덕트 디자이너. 여러 사용자의 요구를 하나의 흐름으로 정리하고, 디자인 시스템으로 확장 가능한 기준을 세웁니다.',
    main: ['cocode-ide', 'coui', 'bottari'],
    short: ['notification-rules', 'store-operations-flow', 'cocode-im'],
    summaries: {
      'cocode-ide': 'AI 에이전트가 일하는 동안 무엇이 바뀌는지 보여 주고 먼저 묻는 흐름을 기획부터 출시까지 맡은 데스크톱 앱',
      coui: '여러 제품이 같은 기준으로 확장되도록 160개 이상 컴포넌트의 규칙을 다시 정하고, 사람과 AI가 함께 쓰게 만든 디자인 시스템',
      bottari: '고객 앱과 운영 콘솔을 처음부터 함께 설계한 C2C 환전 서비스',
      'notification-rules': '여러 사람이 함께 쓰는 B2B SaaS에서 무엇을 누구에게 보여 줄지 정한 알림 규칙',
      'store-operations-flow': '운영팀 인터뷰와 매장 QA로 업무 순서를 찾아 상품 처리 단계를 6단계에서 3단계로 줄인 운영자 도구',
      'cocode-im': '15개 페이지 프로토타입을 Claude Code로 직접 만들어 넘긴 회사 사이트 개편',
    },
    cases: {
      'cocode-ide': {
        overviewLead:
          'Cocode IDE는 말로 앱을 만들고 AI가 코드를 고쳐 주는 데스크톱 앱입니다. 에이전트가 일하는 동안 ==무엇이 바뀌는지 보여 주고 먼저 묻는 흐름==을 기획하고 디자인해 2026년 10월에 출시했습니다.',
      },
    },
    fitTitle: '엘리스에서 이어갈 경험',
    fit: [
      {
        label: 'AI 에이전트 경험',
        case: 'cocode-ide',
        proof: 'AI가 파일을 바꾸기 전에 바뀔 내용을 보여 주고 허용을 묻는 승인 흐름을 기획부터 출시까지 맡았습니다.',
      },
      {
        label: '확장 가능한 디자인 시스템',
        case: 'coui',
        proof: '160개 이상 컴포넌트의 규칙을 다시 정하고, 디자이너와 개발자, AI가 같은 기준으로 화면을 만들게 했습니다.',
      },
      {
        label: '여러 사용자가 쓰는 B2B SaaS',
        case: 'notification-rules',
        proof: '여러 사람이 함께 고치는 문서에서 놓치면 안 되는 알림을 중요도와 문장 규칙으로 정리했습니다.',
      },
      {
        label: '고객과 운영자를 함께',
        case: 'bottari',
        proof: '고객 앱과 운영 콘솔을 처음부터 함께 설계해, 두 사용자가 같은 거래를 다른 관점에서 다루게 했습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · Elice Product Designer 지원',
      description: 'AI가 일하는 과정을 이해하고 믿을 수 있는 화면으로 설계하는 프로덕트 디자이너 윤혜민입니다. 여러 사용자의 요구를 하나의 흐름으로 정리하고, 디자인 시스템으로 확장 가능한 기준을 세웁니다.',
    },
  },
  {
    slug: 'ohou',
    company: 'Ohouse',
    aboutParagraphs: [
      'AI로 빠르게 만든 화면이 하나의 제품처럼 보이도록 기준을 세우고 직접 다듬어 왔습니다. 코코드에서는 디자인 시스템 CoUI의 리디자인을 총괄하며, 디자이너와 개발자, AI 에이전트가 같은 규칙으로 화면을 만들게 했습니다.',
      '의견을 남기는 데서 멈추지 않고 Claude Code로 코드까지 직접 고칩니다. 회사 사이트 cocode.im은 Figma 시안과 1px 이내로 맞추고 라벨 대비를 4.5:1로 올렸습니다. 같은 실수가 다시 나오지 않도록, 고친 판단은 가이드와 저장소 규칙, 에이전트 스킬로 남깁니다.',
    ],
    aboutExperience: {
      Cocode: { desc: '디자인 시스템 CoUI 리디자인 총괄과 AI 에이전트 규칙, cocode.im 구현 검수, Cocode IDE, C2C 환전 앱 Bottari 0→1' },
      Norric: { desc: 'B2B SaaS 디자인 시스템 0→1, 알림 문장 규칙과 UX writing 가이드, 출시 전 QA 문서' },
      'Fainders.AI': { desc: '운영자 Mobile ERP 업무 흐름 개선, 공통 컴포넌트와 UI 기준, 매장 현장 QA' },
    },
    aboutCapabilities: [
      { title: 'Design QA', items: ['Layout · Type · Color', '대비 · 접근성', 'Figma ↔ code 1px'] },
      { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Guides · Docs site'] },
      { title: 'AI workflow', items: ['Claude Code · MCP', 'Agent skills · rules', 'Figma plugins'] },
      { title: 'Product design', items: ['Web · App', 'Workflow · IA', 'UX writing'] },
    ],
    statement:
      'AI로 만든 화면을 하나의 제품처럼 다듬는 프로덕트 디자이너. 어긋난 부분은 코드까지 직접 고치고, 같은 실수가 다시 나오지 않도록 기준으로 남깁니다.',
    main: ['coui', 'cocode-ide', 'bottari'],
    short: ['cocode-im', 'store-operations-flow', 'notification-rules'],
    summaries: {
      coui: '160개 이상 컴포넌트의 규칙을 다시 정하고, 디자이너와 개발자, AI 에이전트가 같은 기준으로 화면을 만들게 한 디자인 시스템',
      'cocode-ide': 'AI 에이전트가 일하는 동안 무엇이 바뀌는지 보여 주고 먼저 묻는 흐름을 기획부터 출시까지 맡은 데스크톱 앱',
      bottari: '로고도 없던 서비스의 브랜드 가이드를 만들고, 화면 106개를 같은 기준으로 설계한 C2C 환전 앱',
      'cocode-im': 'Claude Code로 15개 페이지를 직접 만들고, 시안과 1px 이내로 맞추고 라벨 대비를 4.5:1로 올린 회사 사이트',
      'store-operations-flow': '운영팀 인터뷰와 매장 QA로 업무 순서를 찾아 상품 처리 단계를 6단계에서 3단계로 줄인 운영자 도구',
      'notification-rules': '누가 무엇을 했는지 바로 읽히도록 알림의 중요도와 문장 규칙을 정한 B2B SaaS 알림',
    },
    fitTitle: '오늘의집에서 이어갈 경험',
    fit: [
      {
        label: 'AI가 따르는 기준',
        case: 'coui',
        proof: '같은 규칙을 기여 가이드, 저장소 규칙, AI 에이전트 스킬 세 곳에 두어 사람과 AI가 같은 기준으로 화면을 만들게 했습니다.',
      },
      {
        label: '코드까지 직접 교정',
        case: 'cocode-im',
        proof: '15개 페이지를 Claude Code로 직접 만들고, 주요 페이지를 Figma 시안과 1px 이내로 맞췄습니다.',
      },
      {
        label: '컬러와 대비 검수',
        case: 'coui',
        proof: '상태 색을 눈이 아니라 대비로 계산해, 라이트·다크·고대비 4개 모드에서 새 대비 위반을 0건으로 만들었습니다.',
      },
      {
        label: '사용자가 헤매는 흐름',
        case: 'store-operations-flow',
        proof: '운영팀 인터뷰와 매장 QA로 막히는 지점을 찾아, 상품 하나를 처리하는 단계를 6단계에서 3단계로 줄였습니다.',
      },
    ],
    meta: {
      title: 'Hyemin Yun · 오늘의집 AI UI Designer 지원',
      description: 'AI로 만든 화면을 하나의 제품처럼 다듬는 프로덕트 디자이너 윤혜민입니다. 어긋난 부분은 코드까지 직접 고치고, 같은 실수가 다시 나오지 않도록 기준으로 남깁니다.',
    },
  },
]

export const findVariant = (slug: string) => VARIANTS.find((v) => v.slug === slug)
