// 사이트 공통 데이터: 메뉴, 도구, 일하는 방식, 소개, 연락처.
// 문구는 Figma "Wireframe v0.4 · 실제 화면"에서 옮겼어요.

import type { WorkCase } from './work'

export const NAV = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const STATEMENT =
  '구현까지 하는 프로덕트 디자이너. 흐름과 규칙을 설계하고, 시스템으로 정리한 뒤, AI와 함께 코드로 완성합니다.'

export type Tool = {
  slug: string
  name: string
  type: string
  description: string
  /** 상세 페이지: 상단 그림, 소개, 포인트 */
  hero?: { src: string; alt: string }
  /** 홈 카드 썸네일. 없으면 hero */
  thumb?: string
  overview?: string
  /** 상단에 그림 대신 들어가는 데모 */
  demo?: 'brand'
  /** 실제 사용 과정을 녹화한 영상 (소리 없음, 반복) */
  video?: { src: string; poster: string; label: string; width: number; height: number }
  points?: { title: string; body: string; image: { src: string; alt: string } }[]
  /** 메인 케이스와 같은 흐름: 문제 정의 → 결정 → 결과 → 배운 점 */
  context?: WorkCase['context']
  decisions?: WorkCase['decisions']
  result?: string
  /** 첫 결정 아래 스토어 규격 표 (글로 된 표) */
  specs?: { note: string; rows: { store: string; item: string; size: string; need: string }[] }
  /** 결과 옆 체크리스트 */
  checklist?: { title: string; items: string[] }
  /** 맨 위 입력 → 출력 한 장. output이 'demo'면 직접 써 보기 데모가 들어가요 */
  io?: { prompt?: string; inputs: { label: string; text: string }[]; output: { label: string; text: string; image?: { src: string; alt: string } } }
  retro?: { label: string; text: string }[]
}

export const TOOLS: Tool[] = [
  {
    slug: 'store-screenshot-kit',
    name: 'Store Screenshot Kit',
    type: 'Figma kit · Plugin',
    description:
      '스토어마다 스크린샷을 다시 만들지 않도록, 앱 화면과 브랜드 색 하나로 세 스토어 규격을 한 번에 만듭니다.',
    hero: { src: '/media/tool-kit-cover.jpg', alt: 'Store Screenshot Kit. 뒤에는 키트의 iPhone, iPad 템플릿(제목 두 줄, 설명 한 줄, 화면 자리), 앞에는 그 템플릿으로 만든 보따리 iPhone 스크린샷 4장' },
    overview: '앱 화면과 브랜드 색 하나만 주면 App Store, Google Play, Microsoft Store 규격에 맞는 스크린샷을 만드는 Figma 키트와 Claude Code 스킬입니다. 앱 이름이나 장별 문구처럼 빠진 정보는 Claude가 묻고, 결과는 Figma 페이지로 만들어집니다.',
    io: {
      prompt: '보따리 앱 스토어 스크린샷 만들어줘. 브랜드 색은 #FF5A1F, iOS랑 안드로이드.',
      inputs: [
        { label: '앱 화면', text: '스토어에 올릴 화면 캡처' },
        { label: '브랜드 색', text: '색 하나. 그라디언트 끝 색은 키트가 계산해요' },
        { label: '앱 이름과 문구', text: '빠진 것은 Claude가 먼저 물어요' },
      ],
      output: {
        label: '세 스토어 규격 스크린샷',
        text: 'App\u00a0Store, Google\u00a0Play, Microsoft\u00a0Store 규격으로 Figma 페이지가 만들어져요',
        image: { src: '/media/tool-kit-cover.jpg', alt: '키트의 iPhone, iPad 템플릿 위에 그 템플릿으로 만든 보따리 iPhone 스크린샷 4장' },
      },
    },
    context: {
      heading: '앱을 낼 때마다 ==스토어 스크린샷을 처음부터== 다시 만들었다',
      body: '스토어 스크린샷은 앱마다 다시 만드는 일이었지만, 들여다보면 매번 같은 판단의 반복이었습니다. 규격 확인, 화면 배치, 카피 작성을 정해진 구조로 묶어, 누가 만들어도 같은 규격의 결과가 나오도록 했습니다.',
      pain: { cause: '출시하는 앱마다 같은 작업을 반복', effect: '규격을 다시 찾고, 화면을 넣고, 카피를 새로 씀' },
      hypothesis: '앱 화면과 브랜드 색만 있으면, 디자이너가 아니어도 같은 규격의 스토어 이미지를 만들 수 있게 한다.',
      constraints: [
        { id: 'C01', text: 'App\u00a0Store, Google\u00a0Play, Microsoft\u00a0Store의 규격이 기기마다 다름' },
        { id: 'C02', text: '앱마다 브랜드 색이 다름' },
        { id: 'C03', text: '사내 개발자도 직접 써야 함' },
      ],
    },
    decisions: [
      {
        issue: '규격은 스토어와 기기마다 다른데, 매번 새로 찾았다',
        title: '규격은 한 키트에, 모양은 두 가지로 줄였다',
        problem: '앱을 낼 때마다 스토어와 기기별 크기를 다시 찾아야 했고, 앱마다 스크린샷 모양도 달라졌습니다.',
        decision: 'iPhone, iPad, Google\u00a0Play, Microsoft\u00a0Store 규격별 템플릿을 한 키트에 모았습니다. 모양은 브랜드 배경의 Hero와 밝은 배경의 Feature 두 가지로 정하고, 제목 두 줄과 설명 한 줄을 가운데 맞췄습니다.',
        why: '규격은 날짜를 적어 한 번에 확인해 두고, 구조를 고정하면 카피와 화면만 바꿔도 모든 앱이 같은 규격과 모양을 지키기 때문입니다.',
        figure: { caption: '', images: [{ src: '/media/tool-kit-template.jpg', alt: '키트의 두 가지 모양. 왼쪽은 브랜드 배경의 Hero, 오른쪽은 밝은 배경의 Feature. 둘 다 제목 두 줄, 설명 한 줄, 화면 자리' }] },
      },
      {
        issue: '규격마다 기기 프레임이 따로 있으면, 고칠 곳도 그만큼 늘어난다',
        title: '기기 목업은 컴포넌트로, 한 번 고치면 모든 규격에 반영된다',
        problem: 'iPhone, iPad 세로와 가로, Android, iPhone Duo까지 규격마다 다른 기기 프레임이 필요했습니다.',
        decision: '기기 목업을 컴포넌트로 만들고 모든 템플릿이 이를 가져다 쓰게 했습니다. 목업 모양을 고치면 모든 템플릿에 바로 반영되고, 브랜드 색은 앱마다 변수 모드를 하나씩 더하는 방식으로 관리합니다.',
        why: '규격이 늘어나도 고칠 곳은 한 곳뿐이라, 키트를 오래 같은 기준으로 유지할 수 있기 때문입니다.',
        figure: { caption: '', images: [{ src: '/media/tool-kit-devices.jpg', alt: '키트의 기기 목업 컴포넌트 여섯 개. iPhone, iPad 세로, iPad 가로, Android 휴대전화, iPhone Duo 안쪽 가로, iPhone Duo 바깥쪽' }] },
      },
      {
        issue: '앱마다 색과 화면 상태가 달라, 손으로 맞춰야 했다',
        title: '브랜드 색 하나와 화면만 넣으면 나머지는 키트가 맞춘다',
        problem: '앱마다 브랜드 색이 다르고, 상태바가 없는 화면은 프레임 안에서 위치가 어긋났습니다.',
        decision: '그라디언트 끝 색은 브랜드 색에서 자동으로 계산하고, 상태바가 없는 화면은 알아서 내려 맞추게 했습니다.',
        why: '색을 고르거나 위치를 조정하는 판단을 키트가 대신해야, 디자이너가 아닌 개발자도 같은 결과를 얻을 수 있기 때문입니다.',
        figure: { caption: '', images: [{ src: '/media/tool-kit-ipad.jpg', alt: '미라클 알람 iPad 가로 스크린샷. 첫 장은 빨간 브랜드 그라디언트 배경, 나머지는 밝은 배경' }] },
      },
      {
        issue: '카피를 쓰는 일도 매번 반복됐다',
        title: '빠진 정보는 먼저 묻고, 결과는 Figma로 만든다',
        problem: '규격과 모양을 맞춰도, 앱 이름과 장마다 들어갈 문구를 정하는 일은 매번 처음부터 다시 했습니다.',
        decision: 'Claude Code 스킬을 함께 만들어, 앱 이름이나 장별 문구처럼 빠진 정보는 먼저 묻고 결과를 Figma 페이지로 만들게 했습니다. 스킬은 레이어 이름으로 자리를 찾기 때문에, 프레임과 레이어 이름은 바꾸지 않는 약속으로 정했습니다.',
        why: '디자인 파일과 도구가 같은 이름을 기준으로 움직여야, 템플릿을 고쳐도 스킬이 그대로 동작하고 처음 쓰는 사람도 질문에 답하는 것만으로 스크린샷을 완성할 수 있기 때문입니다.',
        figure: {
          caption: '',
          images: [],
          cards: [{ title: '스킬이 찾는 이름', caption: '', items: ['Android/Phone 9:16/Hero', '  header', '    headline', '    subhead', '  device', '    Screen', '  Logo'] }],
        },
      },
    ],
    result: '보따리와 미라클 알람을 비롯한 여러 사내 앱의 스토어 이미지를 이 키트로 만들었고, 사내 개발자도 직접 썼습니다.',
    specs: {
      note: '규격은 2026년 10월 21일에, iPhone Duo와 크리에이티브 자산은 11월 18일에 확인했습니다.',
      rows: [
        { store: 'App Store', item: 'iPhone 6.9"', size: '1320 × 2868', need: '필수' },
        { store: 'App Store', item: 'iPad 13"', size: '2064 × 2752', need: 'iPad 지원 시 필수' },
        { store: 'App Store', item: 'iPhone Duo', size: '2853 × 2007', need: '선택' },
        { store: 'App Store', item: '크리에이티브 자산', size: '5244 × 2950', need: '선택' },
        { store: 'Google Play', item: '휴대전화', size: '1080 × 1920', need: '필수, 2장 이상' },
        { store: 'Google Play', item: '그래픽 이미지', size: '1024 × 500', need: '필수' },
        { store: 'Microsoft Store', item: '데스크톱', size: '3840 × 2160', need: '4장 이상 권장' },
        { store: 'Microsoft Store', item: '로고', size: '300 · 150 · 71', need: '정사각 PNG' },
      ],
    },
    checklist: {
      title: '올리기 전 확인',
      items: [
        '문구가 프레임 양옆이나 기기와 겹치지 않는다',
        '화면에 개인정보, 테스트\u00a0데이터, 다른 브랜드 로고가 없다',
        'App Store용 iPhone\u00a06.9"가 있고, iPad를 지원하면 iPad\u00a013"도 있다',
        'Google Play용 휴대전화 2장\u00a0이상과 그래픽 이미지가 있다',
      ],
    },
    retro: [
      { label: '배운 점', text: '반복을 줄이는 도구는 기능을 늘리는 것보다, 처음 쓰는 사람이 무엇을 넣어야 하는지 알게 만드는 것이 먼저라는 것을 배웠습니다.' },
    ],
  },
  {
    slug: 'brand-color-generator',
    name: 'Brand Color Generator',
    type: 'Figma plugin',
    description:
      '업종을 고르면 브랜드 색 후보를 보여 주고, 그 색이 라이트, 다크, 고대비 모드에서도 읽히는지 바로 확인합니다.',
    demo: 'brand',
    video: {
      src: '/media/tool-gen-demo.mp4',
      poster: '/media/tool-gen-demo-poster.jpg',
      label: 'Figma에서 CoUI Brand Color Generator를 쓰는 화면. 파랑 팔레트에서 브랜드 색을 보라로 바꾸고, 대비, 시맨틱, 내보내기 탭을 본 뒤 업종 추천 후보를 비교 탭에서 나란히 본다',
      width: 1424,
      height: 1248,
    },
    thumb: '/media/tool-gen-thumb.jpg',
    hero: { src: '/media/tool-gen-palette.jpg', alt: 'CoUI Brand Color Generator 팔레트 탭. 브랜드 색 #1352AA를 700 단계에 두고 만든 primary 10단계, CoUI 공유 success, 브랜드와 겹쳐 색상각을 보정한 info 팔레트' },
    overview: 'CoUI 브랜드 색을 정하는 Figma 플러그인입니다. 브랜드 색 하나로 10단계 팔레트, 시맨틱 73슬롯, 4모드 미리보기와 대비 검사를 보여 주고, 코드에 넣을 한 줄을 만듭니다. 색의 정본은 코드라서 플러그인은 변수를 만들지 않습니다.',
    io: {
      inputs: [
        { label: '브랜드 색', text: '색 하나. 정하지 못했다면 업종을 골라 후보에서 시작해요' },
      ],
      output: {
        label: 'CoUI 체계 그대로의 팔레트',
        text: '10단계 팔레트, 네 모드의 대비, 코드에 넣을 한 줄까지. 아래에서 색을 바꿔 직접 확인해 보세요',
      },
    },
    context: {
      heading: '개발자는 ==디자이너 없이 서비스를 시작할 수== 없었다',
      body: '사내에서는 여러 업종의 서비스를 만들었는데, 브랜드 색을 정하려면 늘 디자이너가 필요했습니다. 디자이너도 색을 정한 뒤 CoUI 색 체계와 맞는지 매번 다시 확인해야 했습니다.',
      pain: { cause: '브랜드 색을 정할 디자이너가 필요', effect: '개발자는 시작을 못 하고, 디자이너는 매번 체계를 확인' },
      hypothesis: '메인 색 하나만 정하면 CoUI 체계에 맞는 팔레트가 완성되고, 코드까지 나오게 한다.',
      constraints: [
        { id: 'C01', text: '업종마다 어울리는 브랜드 색이 다름' },
        { id: 'C02', text: '어떤 색이든 CoUI 색 체계를 그대로 따라야 함' },
        { id: 'C03', text: 'Light, Dark, 고대비 Light, 고대비 Dark 네 모드 모두 대비 기준을 넘어야 함' },
        { id: 'C04', text: '색의 정본은 코드' },
      ],
    },
    decisions: [
      {
        issue: '색 하나를 정해도, 체계에 맞추는 일이 따로 남았다',
        title: '메인 색 하나로 체계 전체를 만든다',
        problem: '브랜드 색을 정한 뒤에도 단계별 팔레트와 시맨틱 색을 CoUI 체계에 맞게 다시 맞춰야 했습니다.',
        decision: '브랜드 색 하나를 넣으면 10단계 팔레트와 시맨틱 73슬롯이 CoUI 규칙대로 채워집니다. 브랜드 색이 정보나 성공 색과 겹치면 색상각을 옮겨 자동으로 보정합니다.',
        why: '쓰는 사람이 체계를 몰라도, 결과는 항상 CoUI와 같은 구조가 되게 하기 위해서입니다.',
        figure: { caption: '', images: [{ src: '/media/tool-gen-palette.jpg', alt: '팔레트 탭. 브랜드 색으로 만든 primary 10단계, CoUI 공유 success, 브랜드와 겹쳐 색상각을 보정한 info 팔레트' }] },
      },
      {
        issue: '어떤 색에서 시작할지부터 디자이너의 판단이 필요했다',
        title: '업종을 고르면 대비를 통과한 후보부터 보여 준다',
        problem: '개발자에게는 어떤 색이 업종에 맞는지, 그 색이 화면에서 읽히는지 판단할 기준이 없었습니다.',
        decision: '업종을 고르면 브랜드 색 후보를 보여 주고, 후보마다 흰 글자 대비와 쓰는 단계, 네 모드의 대비 통과 여부를 함께 보여 줍니다. 후보를 비교에 담으면 같은 화면을 Light와 Dark로 나란히 봅니다.',
        why: '색을 다 정한 뒤에 검사하는 대신, 고르는 순간에 읽히는 색인지 알 수 있게 하기 위해서입니다.',
        figure: { caption: '', images: [
          { src: '/media/tool-gen-industry.jpg', alt: '업종 추천 목록. 교육, 의료, 금융, 커머스, 식음료 등 13개 업종' },
          { src: '/media/tool-gen-compare.jpg', alt: '비교 탭. 두 브랜드 색의 흰 글자 대비와 단계, 같은 예약 화면 미리보기가 나란히 있다' },
        ] },
      },
      {
        issue: 'Figma에 색을 따로 두면, 코드와 어긋날 수 있었다',
        title: '변수는 만들지 않고, 코드 한 줄을 만든다',
        problem: '색의 정본은 코드인데, 플러그인이 Figma 변수를 따로 만들면 두 곳의 값이 어긋날 수 있습니다.',
        decision: '플러그인은 Figma 변수를 만들지 않고, 코드에 넣을 한 줄만 만듭니다. 넣기 전에는 대비 탭에서 네 모드의 대비 값을 표로 확인합니다.',
        why: '값이 한 곳에만 있어야, 개발자가 복사한 한 줄이 곧 디자인과 같은 색이 되기 때문입니다.',
        figure: { caption: '', images: [{ src: '/media/tool-gen-contrast.jpg', alt: '대비 탭. 전경과 배경 쌍마다 네 모드의 대비 값이 있는 표' }] },
      },
    ],
    result: '지금은 사내의 모든 프로젝트가 이 플러그인으로 브랜드 색을 정합니다. 개발자도 디자이너를 기다리지 않고, CoUI 체계에 맞는 색으로 서비스를 시작합니다.',
    retro: [
      { label: '배운 점', text: '좋은 도구는 체계를 설명하는 대신, 체계를 모르는 사람도 체계를 지키게 만든다는 것을 배웠습니다.' },
    ],
  },
]

// 일하는 원칙. 각 칸은 근거가 되는 케이스로 연결돼요. 수치는 케이스에서 확인된 것만 써요.
export const PRINCIPLES = [
  { n: '01', label: 'Fewer steps', title: '단계를 줄인다', proof: '무인매장 ERP 6단계 → 3단계', case: 'store-operations-flow' },
  { n: '02', label: 'Edge cases', title: '예외까지 설계한다', proof: '화면 106, 연결 727, 끊김 0', case: 'bottari' },
  { n: '03', label: 'Pixel check', title: '1px까지 확인한다', proof: 'Figma 프레임과 1px 이내로 맞춘 회사 사이트', case: 'cocode-im' },
  { n: '04', label: 'Constraints', title: '제약 안에서 푼다', proof: 'iOS AlarmKit 제약 속 알람 설계', case: 'miracle-alarm' },
]

export const ABOUT = {
  headline:
    '안녕하세요, 윤혜민입니다. 화면보다 흐름을 먼저 보고, 규칙을 시스템으로 만들고, 그 시스템을 코드로 옮깁니다.',
  paragraphs: [
    '복잡한 업무를 사람이 이해하고 움직일 수 있는 흐름으로 정리해 왔습니다. 무인매장 ERP에서는 현장 운영 흐름을, 기관투자자용 SaaS에서는 디자인 시스템과 협업 규칙을 만들었습니다.',
    '지금은 코코드에서 코드 기반 디자인 시스템 CoUI와 제품 디자인을 맡고 있습니다. 설계는 제가 하고 구현은 AI와 함께 합니다. 결과물이 설계와 1px까지 맞는지 끝까지 확인합니다.',
  ],
  experience: [
    {
      from: '2026.08',
      to: 'Now',
      company: 'Cocode',
      role: 'Lead Product Designer, Design Engineering',
      desc: '디자인과 코드를 잇는 CoUI 파이프라인, Cocode IDE, 클라이언트 앱, 회사 사이트 개편',
      type: 'Full-time · AI App Builder · Hybrid',
    },
    {
      from: '2026.02',
      to: '~ 2026.05',
      company: 'Norric',
      role: 'Product Designer',
      desc: '디자인 시스템 0→1, 협업 알림과 기록 규칙, UX writing과 QA 문서',
      type: 'Intern · B2B SaaS',
    },
    {
      from: '2023.05',
      to: '~ 2024.06',
      company: 'Fainders.AI',
      role: 'Product Designer',
      desc: 'AI 무인매장 Web·Mobile ERP, 키오스크와 입장 게이트, 전자영수증, 현장 QA',
      type: 'Full-time · Retail Tech',
    },
  ],
  capabilities: [
    { title: 'Product design', items: ['Workflow · IA', 'B2B · Admin', '권한 설계', 'UX writing'] },
    { title: 'Design system', items: ['Tokens · Themes', 'Components', 'Docs site'] },
    { title: 'Design engineering', items: ['Figma ↔ code', 'Claude Code · MCP', 'Figma plugins', 'GitHub'] },
    { title: 'Motion', items: ['Lottie', 'Video · motion graphics'] },
  ],
  // 학력·수상 (혜민님 이력서 기준). 자격증(2018)은 오래되고 직무 연관이 약해 넣지 않았어요.
  records: [
    {
      label: 'Education',
      items: [{ org: '홍익대학교', title: '디지털미디어디자인학과', sub: 'Digital Media Design', year: '2019 ~ 2022' }],
    },
    {
      label: 'Awards',
      items: [
        { org: '홍익대학교', title: '제1회 디자인컨버전스학부 졸업전시 우수작 선정', year: '2021' },
        { org: '홍익대학교', title: '크라우드펀딩 해커톤 종합 2등', year: '2021' },
      ],
    },
  ] as { label: string; items: { org: string; title: string; sub?: string; year: string }[] }[],
}

export const COLOPHON_STEPS = [
  { n: '01', title: 'References & structure', text: '레퍼런스와 페이지 구조' },
  { n: '02', title: 'Wireframe in Figma', text: '피그마 와이어프레임' },
  { n: '03', title: 'Tokens', text: '색 · 타이포 · 간격 토큰' },
  { n: '04', title: 'Build with AI', text: 'AI로 구현하고 검수' },
  { n: '05', title: 'Deploy & QA', text: '배포와 점검' },
]

// 연락처. href가 null이면 '링크 확인 필요'로 보여요 (Resume는 파일이 생기면 채우기).
// display = 화면에 보일 글자 (예: 메일 주소). 없으면 label을 보여 줘요.
export const CONTACT_LINE = ['보이지 않는 불편까지 찾아 고치는', '프로덕트 디자이너 윤혜민입니다.']

export const CONTACT_LINKS: { label: string; href: string | null; display?: string }[] = [
  { label: 'Mail', href: 'mailto:yuigkdl@gmail.com', display: 'yuigkdl@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hyemin-yun-797a323b4/', display: 'linkedin.com/in/hyemin-yun' },
  { label: 'Resume', href: null },
]
