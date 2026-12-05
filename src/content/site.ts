// 사이트 공통 데이터: 메뉴, 도구, 일하는 방식, 소개, 연락처.
// 문구는 Figma "Wireframe v0.4 · 실제 화면"에서 옮겼어요.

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
    points: [
      {
        title: '스토어 규격을 한 키트에',
        body: 'iPhone 6.9", iPad 13", iPhone Duo, 크리에이티브 자산, Google Play 휴대전화와 그래픽 이미지, Microsoft Store 데스크톱과 로고까지 규격별 템플릿을 두었습니다. 규격은 2026년 10월 21일에 확인했습니다.',
        image: { src: '/media/tool-kit-template.jpg', alt: 'Google Play 템플릿. 브랜드 배경 Hero 한 장, 밝은 배경 Feature 두 장, 그래픽 이미지 한 장' },
      },
      {
        title: '브랜드 색 하나로 배경까지',
        body: '템플릿은 브랜드 배경의 Hero와 밝은 배경의 Feature 두 가지이고, 제목 두 줄과 설명 한 줄을 가운데 맞춥니다. 그라디언트 끝 색은 브랜드 색에서 자동으로 계산합니다.',
        image: { src: '/media/tool-kit-ipad.jpg', alt: '미라클 알람 iPad 가로 스크린샷. 첫 장은 빨간 브랜드 그라디언트 배경, 나머지는 밝은 배경' },
      },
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
    points: [
      {
        title: '업종에서 시작하는 색 후보',
        body: '업종을 고르면 브랜드 색 후보를 보여 줍니다. 후보마다 흰 글자 대비, 쓰는 단계, 4모드 대비 통과 여부가 함께 보이고, 오류나 성공 색과 겹치면 자동으로 보정합니다.',
        image: { src: '/media/tool-gen-industry.jpg', alt: '업종 추천 목록. 교육, 의료, 금융, 커머스, 식음료 등 13개 업종' },
      },
      {
        title: '두 색을 나란히 비교',
        body: '후보를 비교에 담으면 같은 화면을 Light와 Dark로 나란히 보여 줍니다. 마음에 드는 후보로 캔버스에 제안 보드를 바로 만들 수 있습니다.',
        image: { src: '/media/tool-gen-compare.jpg', alt: '비교 탭. 두 브랜드 색의 흰 글자 대비와 단계, 같은 예약 화면 미리보기가 나란히 있다' },
      },
      {
        title: '4모드 대비를 표로',
        body: '전경과 배경 쌍마다 Light, Dark, 고대비 Light, 고대비 Dark의 대비 값을 보여 줍니다. 기준은 글자 4.5, 큰 글자와 UI 3.0, 고대비는 7.0과 4.5입니다.',
        image: { src: '/media/tool-gen-contrast.jpg', alt: '대비 탭. 전경과 배경 쌍마다 네 모드의 대비 값이 있는 표' },
      },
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
