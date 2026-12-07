import type { DiagramKey } from '../components/CaseDiagrams'
// 케이스(작업) 데이터. 문구는 Figma "Wireframe v0.4 · 실제 화면"에서 그대로 옮겼어요.
// 아직 확인이 안 된 값은 지어내지 않고 TBD(확인 필요)로 둬요. 화면에는 빨간 글씨로 보여요.

export const TBD = '(확인 필요)'

export type MetaRow = { label: string; value: string; unconfirmed?: boolean }

/** 이미지 속 강조 영역 (이미지 크기 대비 %). 이 밖은 어둡게, 안쪽은 라임 선으로 묶고 a, b, c 표시를 달아요 */
export type Focus = { x: number; y: number; w: number; h: number }

/** 랜딩페이지형 케이스 레이아웃. 있으면 케이스 페이지를 이 구성으로 그려요.
 *  섹션마다 작은 색 라벨 → 굵은 제목(==핵심어== 는 케이스 색) → 회색 설명 → 도식.
 *  도식 내용은 실제 화면과 결정에 있는 것만 써요 */
export type CaseStory = {
  /** 히어로 배지: 제품 · 종류 · 상태 */
  badge: string
  /** 히어로 제목. \n 줄바꿈, ==핵심어== */
  headline: string
  overview: { title: string; body: string; facts: { label: string; value: string }[]; stats: { value: string; label: string; note: string }[] }
  problem: { title: string; body: string }
  principle: { title: string; body: string; diagram: DiagramKey }
  /** 개선 방안별 (decisions 순서). title은 ==핵심어== 표시용 */
  solutions: { title: string; body: string; diagram: DiagramKey; layout: 'center' | 'side' }[]
  impact: { title: string; body: string; diagram: DiagramKey }
}

export type WorkCase = {
  slug: string
  story?: CaseStory
  /** 레퍼런스식 강조(굵은 제목, 회색 본문 속 **핵심 구절**, 그림 속 강조 영역)를 켜요. 한 케이스에서 먼저 확인하고 넓혀요 */
  annotated?: boolean
  /** 그림을 연회색 판 위에 올려요. 이미지에 자체 배경이 있으면 두 겹이 되니 켜지 않아요 */
  figurePanel?: boolean
  /** 케이스 상세 페이지 강조색 (프로젝트 대표 색). 연하게 섞어서 배경과 강조에 써요 */
  brand?: string
  /** 실제 사이트로 가는 버튼 */
  site?: { href: string; label: string }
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
  context?: {
    heading: string
    body: string
    constraints: { id: string; text: string }[]
    /** 조건 칸 이름 (기본 Constraints · 조건) */
    constraintsLabel?: string
    /** 원인 → 결과 한 줄 (Pain point) */
    pain?: { cause: string; effect: string }
    /** "~하도록 한다" 목표 한 문장 (Pain point에서 이어짐) */
    hypothesis?: string
  }
  /** Results 섹션의 근거 숫자 (확인된 것만) */
  results?: { value: string; label: string }[]
  /** Visual 섹션: 숫자 옆에 전후 단계 비교 */
  steps?: { before: string[]; after: string[] }
  /** 결과를 숫자 대신 같은 화면의 전후 비교로 보여 줄 때 */
  compare?: { title: string; note: string; before: { src: string; alt: string }; after: { src: string; alt: string } }[]
  /** Decision 섹션들 (문제 · 선택지 · 결정 · 이유 + 그림). MAIN_SECTIONS의 Decision 01~03 순서대로 */
  decisions?: {
    title: string
    /** 돌아보기 제목: 문제를 주장하는 한 문장 */
    issue?: string
    /** 'row': 그림을 모두 같은 크기로 한 줄에 나란히 */
    layout?: 'row'
    problem: string
    options?: string
    decision: string
    why?: string
    figure: {
      caption: string
      images: { src: string; alt: string; caption?: string; aspect?: string; focus?: Focus }[]
      /** 이미지 대신 HTML로 그리는 카드 (순서 있는 목록) */
      cards?: { title: string; items: string[]; caption: string; flow?: boolean; check?: string; stack?: boolean; stat?: boolean }[]
      /** 카드 뒤에 이어 붙이는 이미지 */
      after?: { src: string; alt: string; caption?: string; focus?: Focus }[]
    }
    /** 그림 아래 표 (●/— 값). 피그마 표를 그대로 옮긴 것 */
    table?: { caption: string; columns: string[]; rows: { label: string; values: string[] }[] }
  }[]
  /** 케이스 상단에 자동 재생되는 화면 녹화 (mp4) */
  /** Outputs 섹션: 결과물 타일 (16:10 이미지 + 한 줄) */
  outputs?: { src: string; alt: string; caption: string; video?: string; videoHevc?: string }[]
  /** Interactive demo 섹션: 버튼으로 같은 화면을 바꿔 보기 */
  demo?: { label: string; note: string; options: { name: string; src: string; alt: string }[] }
  /** Interactive demo: 반경 규칙 슬라이더 */
  radiusDemo?: { note: string }
  /** 홈 목록 썸네일: 케이스 상단 목업의 첫 화면 */
  thumb?: { src: string; frame: 'browser' | 'app' | 'phone' }
  /** 짧은 케이스 포인트 (P01~P03) */
  points?: {
    title: string
    /** 돌아보기 제목: 문제를 주장하는 한 문장 */
    issue?: string
    /** problem · decision · why 가 있으면 칸으로 나눠 보여 주고, 없으면 body 한 단락 */
    body?: string
    problem?: string
    decision?: string
    why?: string
    /** video가 있으면 src는 첫 장면(poster)으로 쓰고 영상을 반복 재생해요 */
    image?: { src: string; alt: string; video?: string; videoHevc?: string; /** 16 / 10 대신 쓰는 비율 */ aspect?: string; focus?: Focus }
    /** 이미지 대신 실제 표로 보여 줄 때 (첫 칸이 빈 행은 위 행과 같은 묶음) */
    table?: { caption: string; columns: string[]; rows: string[][] }
    /** 이 결정의 근거가 된 이야기 (작은 태그) */
    basis?: string
  }[]
  /** Retrospective 섹션: 돌아보며 + 출시 뒤 확인하고 싶은 것 */
  retro?: { body?: string; next?: string[]; points?: { label: string; text: string }[] }
  /** 상단에 영상 대신 쓰는 이미지 (브라우저 목업 안) */
  heroImage?: { src: string; alt: string; url?: string }
  /** Validation & limits 섹션 */
  validation?: { checked: string; limits: string }
  heroVideo?: {
    src: string
    srcHevc?: string
    /** 재생 속도 (기본 1.25) */
    rate?: number
    poster: string
    label: string
    /** browser = 주소창 있는 웹 목업, app = 데스크톱 앱 창 (화면에 이미 제목 막대가 있음) */
    frame?: 'browser' | 'app' | 'phone'
    url?: string
  }
}

export const WORK: WorkCase[] = [
  {
    slug: 'coui',
    story: {
      badge: 'CoUI · 디자인 시스템 · 2026.08 ~ 11',
      headline: '디자인과 코드가\n==같은 값을 쓰게 만든== 디자인 시스템',
      overview: {
        title: '웹과 Flutter 앱을 같은 코드로 그리는\n코코드의 ==디자인 시스템==',
        body: 'CoUI를 총괄하며 반영 기준, 작업 순서, 규칙, 색 계산 방식을 정하고 문서 사이트까지 만들었습니다.',
        facts: [
          { label: 'Role', value: '총괄 · 기획 · 디자인 · 개발' },
          { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
          { label: 'Period', value: '2026.08 ~ 11' },
        ],
        stats: [
          { value: '117', label: '리디자인 이슈', note: '명세부터 검수, 게시까지' },
          { value: '0', label: '새 대비 미달', note: 'Light · Dark · 고대비 네 모드' },
          { value: '5', label: '반영 조건', note: '머지 · 생성 · 일치 · 확인 · 게시' },
        ],
      },
      problem: {
        title: '같은 역할인데\n==컴포넌트마다 다른 값==',
        body: '같은 역할의 값이 컴포넌트마다 달랐고, 무엇을 반영으로 볼지 사람마다 달랐습니다. 그래서 디자인에서 정한 내용이 코드에서 빠지고, 다크와 고대비 모드에서 글자가 잘 읽히지 않았습니다.',
      },
      principle: {
        title: '==코드를 기준으로== Figma와 문서를 맞춘다',
        body: 'Figma 라이브러리는 코드에서 만들어집니다. 그래서 디자인 결정은 이슈에 명세로 남기고, 코드에 들어간 값으로 Figma를 다시 만들어 확인합니다.',
        diagram: 'coui-pipeline',
      },
      solutions: [
        { title: '하나라도 빠지면\n==반영이 아니다==', body: '다섯 가지가 모두 맞아야 반영으로 보고, 작업 이슈는 디자이너가 결과를 확인한 뒤에만 닫습니다.', diagram: 'coui-gate', layout: 'side' },
        { title: '==안쪽 부품부터== 바꾸는 순서', body: 'EmptyState 하나로 작업 방식을 먼저 시험하고, 다른 컴포넌트 안에 많이 쓰이는 부품부터 6단계로 바꿨습니다.', diagram: 'coui-order', layout: 'center' },
        { title: '사람, 코드, 에이전트가\n==같은 규칙==을 본다', body: '같은 규칙을 기여 가이드, 저장소 규칙, AI 에이전트 스킬 세 곳에 두고, Figma에서 바뀐 값은 직접 만든 스킬이 이슈로 만듭니다.', diagram: 'coui-rules', layout: 'center' },
        { title: '목표 대비에서 ==거꾸로 계산한== 색', body: '같은 단계면 어떤 색이든 흰 바탕 대비가 같도록 상태색 10단계를 계산했고, 브랜드 색 하나로 팔레트를 만드는 플러그인도 만들었습니다.', diagram: 'coui-contrast', layout: 'center' },
      ],
      impact: {
        title: '네 가지 모드, ==새 대비 미달 0건==',
        body: 'Light, Dark, 고대비 Light, 고대비 Dark 어느 모드에서도 새로 생긴 접근성 기준 미달 색 대비가 없습니다.',
        diagram: 'coui-modes',
      },
    },
    annotated: true,
    site: { href: 'https://coui.cocode.im/', label: 'coui.cocode.im' },
    brand: '#2f6bff',
    thumb: { src: '/media/coui-docs-poster.jpg', frame: 'browser' },
    heroVideo: {
      src: '/media/coui-docs.mp4',
      srcHevc: '/media/coui-docs-hevc.mp4',
      poster: '/media/coui-docs-poster.jpg',
      url: 'coui.cocode.im',
      label: 'CoUI 문서 사이트에서 홈을 스크롤하고 Button 문서로 들어가 크기·모양 옵션을 바꿔 본 뒤 어두운 테마로 전환하는 화면',
    },
    context: {
      heading: '디자인과 코드는 왜 서로 다른 값을 쓰고 있을까',
      pain: { cause: '같은 역할의 값이 컴포넌트마다 다르고, 무엇을 반영으로 볼지 사람마다 다름', effect: '디자인에서 정한 내용이 코드에 빠지고, 다크와 고대비 모드에서 대비가 부족함' },
      body: 'CoUI는 웹과 Flutter 앱을 같은 코드로 그리는 코코드의 디자인 시스템입니다. 합류했을 때, 같은 역할의 값이 컴포넌트마다 달랐고, 다크와 고대비 모드에서 글자가 잘 읽히지 않는 문제가 있었습니다.',
      constraints: [
        { id: 'C01', text: '웹과 Flutter 두 플랫폼' },
        { id: 'C02', text: '구현된 화면과 Figma가 서로 다름' },
        { id: 'C03', text: '이미 쓰이고 있는 컴포넌트 140여 개를 바꿔야 함' },
      ],
    },
    decisions: [
      {
        title: '하나로 정한 "반영됐다"의 뜻',
        issue: '사람마다 다르게 쓰던 "반영됐다"',
        problem: '"반영됐다"는 말의 기준이 사람마다 달랐습니다. 코드만 합쳐진 것인지, Figma와 라이브러리까지 바뀐 것인지 구분되지 않아 디자인이 중간에 빠지곤 했습니다.',
        decision: '반영의 기준을 코드 머지, Figma 캔버스 재생성, 웹과 Flutter 일치, 디자이너 확인, 라이브러리 게시 다섯 가지로 정했습니다. **하나라도 빠지면 반영이 아니라 미리보기로 둡니다**. 작업 이슈는 디자이너가 결과를 확인한 뒤에만 닫습니다.',
        figure: {
          caption: 'Fig. 01  리디자인이 반영되기까지',
          images: [
            { src: '/media/coui-copy.jpg', alt: 'Figma 캔버스에 FormattedInput 원본과 FormattedInput (리디자인) 사본이 나란히 있고, 아래에 코드 경로와 시맨틱 토큰을 적은 Properties 표가 있다', caption: '사본 규약: 원본 옆 (리디자인) 사본에서 코드 결과와 대조' },
          ],
          after: [
            { src: '/media/coui-flow-changelog.jpg', alt: 'Changelog의 v1.3.0 FAB 리디자인 항목. variant 27개에서 42개로 확장, mini 크기 40에서 48로 조정, Extended 축 신설', caption: '게시: 리디자인은 버전 단위로 웹과 Flutter에 함께 배포' },
          ],
        },
      },
      {
        title: '안에 쓰이는 부품부터 바꾸는 순서',
        issue: '순서가 틀리면 다시 손봐야 하는 컴포넌트',
        problem: '바꿀 컴포넌트가 140여 개였고, 많은 컴포넌트가 안에 다른 부품을 쓰고 있었습니다. 바깥부터 바꾸면 안쪽 부품이 바뀔 때 다시 손봐야 했습니다.',
        decision: '먼저 EmptyState 하나로 작업 방식이 실제로 도는지 시험했습니다. 그다음 **안에 쓰이는 부품부터 바꾸는 순서**로 나머지를 6단계로 나눠 진행했습니다.',
        why: 'Icon은 60개, Skeleton은 16개 컴포넌트 안에 쓰여서, 이 부품을 먼저 끝내야 다시 손볼 일이 없습니다.',
        figure: {
          caption: 'Fig. 02  의존 관계로 정한 리디자인 순서',
          images: [
            { src: '/media/coui-order.jpg', aspect: '1600 / 475', alt: '노션 CoUI 컴포넌트 인벤토리의 진행 순서 표. 0 시험 운영부터 6 레이아웃과 창까지 단계별 개수, 계열, 이유', caption: '진행 순서: 단계마다 개수와 이유 기록' },
            { src: '/media/coui-inventory.jpg', alt: '노션 컴포넌트 전체 목록. 컴포넌트마다 상태, 순서, 계열, 분류, 변형 수, 축, 안에 쓰는 부품, 메모 열이 있다', caption: '전체 목록: 컴포넌트마다 안에 쓰는 부품과 변형 수 기록' },
          ],
        },
      },
      {
        title: '사람, 코드, 에이전트 세 곳에 둔 같은 규칙',
        issue: '코드를 다시 생성하면 사라지는 Figma 수정',
        problem: 'Figma 라이브러리는 코드에서 자동으로 만들어집니다. 그래서 Figma에서 직접 고친 값은 다음 생성 때 사라졌고, 어떤 수정이 코드까지 갔는지 알 수 없었습니다.',
        decision: '**같은 규칙을 기여 가이드, 저장소 규칙, AI 에이전트 스킬 세 곳에 똑같이 두었습니다**. Figma에서 바뀐 값은 직접 만든 스킬(cc-coui-sync)이 찾아 작업 이슈로 만들고, 사람이 확인한 뒤에 코드에 넣습니다.',
        figure: {
          caption: 'Fig. 03  규칙을 두는 세 곳',
          images: [],
          after: [
            { src: '/media/coui-rules.jpg', alt: '기여 가이드의 규칙 섹션. 브랜치, 네이밍, 토큰, API 대칭, 검증, deprecation 규칙은 엔지니어링 규칙 인덱스 .claude/rules/README.md에 있습니다', caption: '강제 규칙: 사람과 에이전트가 함께 보는 규칙 인덱스' },
            { src: '/media/coui-radius-size.jpg', alt: '크기별 반경 표. xs radius6부터 xl2 radius16까지', caption: '코드 상수: 컨트롤 반경은 높이의 25%로 고정' },
          ],
        },
      },
      {
        title: '어느 모드에서도 대비가 무너지지 않는 색 계산',
        issue: '같은 단계인데 초록 글자만 읽기 어려움',
        problem: '상태색은 단계마다 밝기를 눈으로 맞춘 값이라, 같은 단계라도 색마다 읽히는 정도가 달랐습니다. 특히 초록 글자가 자주 읽기 어려웠습니다.',
        decision: '**목표 대비 값에서 거꾸로 밝기를 계산해 상태색 10단계를 만들었습니다**. 이제 같은 단계면 어떤 색이든 흰 바탕 대비가 같습니다. 브랜드 색 하나로 팔레트 전체를 만드는 플러그인도 함께 만들었습니다.',
        why: '초록은 같은 밝기 값에서도 더 밝아 보여서, 눈으로 밝기를 맞추면 같은 단계라도 대비가 달라집니다.',
        figure: {
          caption: 'Fig. 04  브랜드 컬러 제너레이터',
          images: [
            { src: '/media/coui-gen-palette.jpg', alt: '브랜드 컬러 제너레이터 팔레트 탭. primary는 브랜드 색이 700 단계, info는 브랜드와 겹쳐 색상각을 20도 보정했다는 설명', caption: '팔레트: 브랜드 색 하나로 만든 10단계, 겹치는 info는 색상각 보정' },
            { src: '/media/coui-gen-contrast.jpg', alt: '대비 탭. 전경과 배경 쌍마다 Light, Dark, HC Light, HC Dark 대비 값', caption: '대비: 쌍마다 바로 보는 4모드 대비 값' },
            { src: '/media/coui-gen-export.jpg', alt: '내보내기 탭. 브랜드 색의 정본은 코드이며 CoreBrand.fromColor 한 줄을 brands.dart에 넣는다는 안내', caption: '내보내기: 색의 기준이 코드라서 코드 한 줄만' },
          ],
        },
      },
    ],
    outputs: [
      { src: '/media/coui-out-docpage.jpg', alt: 'Button 문서의 플레이그라운드와 플랫폼 차이 표를 겹쳐 놓은 모습', caption: '컴포넌트 문서: 플레이그라운드부터 접근성, 플랫폼 차이, API까지 같은 순서로 정리' },
      { src: '/media/coui-out-foundations.jpg', alt: '색상, 타이포그래피, 모양 파운데이션 페이지를 겹쳐 놓은 모습', caption: '파운데이션: 색상, 타이포그래피, 모양 등 9개 페이지' },
      { src: '/media/coui-components-poster.jpg', video: '/media/coui-components.mp4', videoHevc: '/media/coui-components-hevc.mp4', alt: 'CoUI 문서 사이트의 컴포넌트 전체 보기 페이지를 Control부터 Utilities까지 위에서 아래로 스크롤하는 화면', caption: '컴포넌트 전체 보기: 리디자인한 컴포넌트를 묶음별로 한 화면에' },
      { src: '/media/coui-flow-figma.jpg', alt: 'CoUI 기여 가이드의 기여 절차 5단계. 4단계 Figma 확인이 강조되어 있다', caption: '기여 가이드: 이슈 작성부터 Figma 확인, PR까지 같은 절차로 정리' },
    ],
    radiusDemo: { note: 'Decision 03의 코드 상수 규칙입니다. 컨트롤 높이와 패널 여백을 바꾸면 반경이 규칙대로 따라 바뀝니다.' },
    retro: {
      points: [
        { label: '배운 점', text: '디자인과 코드가 함께 움직이는 시스템에서는 감각보다 기준이 먼저라는 것을 배웠습니다. 반영 조건 같은 기본 규칙을 먼저 정하니, 플랫폼이 달라도 같은 결정이 나왔습니다.' },
        { label: '아쉬운 점', text: '컴포넌트 단위로 바꾸다 보니 한 서비스에 맞춘 결정이 다른 서비스에는 맞지 않을 때가 있었습니다. 다시 한다면 여러 서비스의 사용 사례를 먼저 모으겠습니다.' },
        { label: '다음에 하고 싶은 일', text: '혼자 정하고 검수하다 보니 제 관점의 빈틈을 확인하기 어려웠습니다. 다음에는 디자이너, 엔지니어와 서로 리뷰하며 기준을 세우고 싶습니다.' },
      ],
    },
    results: [
      { value: '0', label: 'Light, Dark, 고대비 Light, 고대비 Dark 네 모드에서 새로 생긴 접근성 기준 미달 색 대비' },
      { value: '117', label: '명세부터 검수, 게시까지 이끈 리디자인 이슈' },
    ],
    kind: 'main',
    number: '01',
    title: 'CoUI Pipeline',
    heroTitle: 'CoUI',
    heroLabel: 'Design System · Design Engineering',
    heroPill: '디자인과 코드를 잇는 파이프라인',
    dates: ['2026.08 ~ 11'],
    tags: ['System', 'Tokens', 'Accessibility'],
    summary: '코드를 기준으로 Figma와 문서를 맞추는 디자인 시스템 파이프라인 구축',
    org: 'Cocode',
    highlight: '130+ components',
    overviewLead: '코코드의 디자인 시스템인 CoUI를 총괄하며, 웹과 Flutter 두 플랫폼에서 ==디자인과 코드가 같은 값을 쓰도록== 이끌었습니다.',
    overviewBody:
      '디자인에서 정한 것이 코드까지 온전히 가도록 반영 기준과 작업 순서를 정했습니다. 또 사람과 AI 에이전트가 같은 규칙을 보고 일하도록 규칙을 한곳에 맞췄습니다. 이제 누가 만들어도, 어느 플랫폼에서도 같은 기준의 컴포넌트가 나옵니다.',
    meta: [
      { label: 'Period', value: '2026.08 ~ 2026.11' },
      { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
      { label: 'Role', value: '총괄 · 기획 · 디자인 · 개발' },
      {
        label: 'What I did',
        value: '디자인과 코드 협업 체계, 리디자인 명세와 검수, cc-coui-sync 스킬 제작, 파운데이션 규칙, 문서 사이트 기획 · 디자인 · 개발',
      },
    ],
  },
  {
    slug: 'cocode-ide',
    story: {
      badge: 'Cocode IDE · 데스크톱 앱 · 2026.10 출시',
      headline: '코드를 몰라도\n==AI에게 앱을 맡길 수 있는== IDE',
      overview: {
        title: '말로 앱을 만들고\nAI가 코드를 고치는 ==데스크톱 앱==',
        body: '서비스 기획과 UX·UI 디자인을 맡아 2026년 10월에 출시했습니다.',
        facts: [
          { label: 'Role', value: '서비스 기획 · UX·UI 디자인' },
          { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
          { label: 'Period', value: '2026.10' },
        ],
        stats: [
          { value: '185', label: '권한별 화면', note: 'Free, Pro, Admin을 하나의 구조로' },
          { value: '3', label: '권한', note: 'Free · Pro · Admin' },
          { value: '40+', label: '예외 상태', note: '넘기기 실패, 오프라인 등' },
        ],
      },
      problem: {
        title: '에이전트가 무엇을 바꾸는지\n==보이지 않는== 화면',
        body: '코드를 모르는 사업자는 에이전트가 무엇을 바꾸는지 알 수 없으면 앱 수정을 믿고 맡기기 어렵습니다.',
      },
      principle: {
        title: '바꾸기 전에 ==보여 주고 묻는다==',
        body: '파일을 바꾸거나 명령을 실행하기 전에는 바뀔 내용을 보여 주고 허락을 받습니다.',
        diagram: 'approval',
      },
      solutions: [
        { title: '==몰래 바뀌지 않는== 에이전트', body: '다른 에이전트로 넘길 때도 넘길 내용을 먼저 보여 주고, 비밀값은 넘기지 않습니다.', diagram: 'handoff', layout: 'center' },
        { title: '==막히는 순간에== 보이는\n업그레이드 안내', body: '쓸 수 없는 기능은 메뉴에서 숨기고, 그 기능이 필요한 순간에만 이유와 다음 행동을 함께 보여 줍니다.', diagram: 'upgrade', layout: 'side' },
        { title: '창 폭에 따라 ==알아서 접히는== 패널', body: '화면 모드와 창 너비마다 열리는 패널과 최소 너비를 정했습니다.', diagram: 'panels', layout: 'center' },
      ],
      impact: {
        title: '하나의 홈 구조, ==세 가지 권한==',
        body: '같은 홈 화면이 권한에 따라 다른 카드와 메뉴를 보여 줍니다.',
        diagram: 'roles',
      },
    },
    annotated: true,
    figurePanel: true,
    brand: '#1fa971',
    thumb: { src: '/media/cocode-ide-thumb.jpg', frame: 'app' },
    heroVideo: {
      src: '/media/cocode-ide.mp4',
      srcHevc: '/media/cocode-ide-hevc.mp4',
      poster: '/media/cocode-ide-poster.jpg',
      frame: 'app',
      label: 'Cocode IDE에서 가게 정보를 한 줄로 말하면 오른쪽 휴대폰 미리보기가 그 가게의 예약 앱으로 바뀌고, 말로 버튼을 고치면 미리보기에 바로 반영되는 화면 (샘플 데이터)',
    },
    context: {
      heading: '코드를 모르는 사람도 AI 에이전트에게 앱을 맡길 수 있을까',
      pain: { cause: '에이전트가 무엇을 바꾸는지 화면에 보이지 않음', effect: '코드를 모르는 사업자가 앱 수정을 믿고 맡기기 어려움' },
      body: '에이전트가 무엇을 바꾸는지 화면에 보이지 않는 것이 문제였습니다. 그래서 "바꾸기 전에 보여 주고 묻는다"를 기준으로 삼았습니다.',
      constraints: [
        { id: 'C01', text: '기존 기능은 유지' },
        { id: 'C02', text: '외부 에이전트 4종과 모델 공급자 연결' },
        { id: 'C03', text: '가격이 정해지기 전에 결제 흐름 설계' },
      ],
    },
    results: [
      { value: '185', label: 'Free, Pro, Admin 세 권한의 화면을 하나의 구조로 설계 (2026년 10월 출시)' },
    ],
    decisions: [
      {
        title: '몰래 바뀌지 않는 에이전트',
        layout: 'row',
        issue: '지금 누가 코드를 고치는지 알 수 없는 화면',
        problem: '사용 한도나 오류 때문에 다른 에이전트로 자동으로 넘어가면, 사용자는 지금 누가 코드를 고치는지 알 수 없습니다.',
        decision: '지금 일하는 에이전트를 항상 화면에 보여 줍니다. **파일을 바꾸거나 명령을 실행하기 전에는 바뀔 내용을 보여 주고 허락을 받습니다**. 다른 에이전트로 넘길 때도 **넘길 내용을 먼저 보여 주고**, 비밀값은 넘기지 않습니다.',
        why: '사용자가 모르는 사이 에이전트가 바뀌면, 결과가 왜 달라졌는지 알 수 없습니다.',
        figure: {
          caption: 'Fig. 01  허락 요청 · 넘길 내용 확인 · 이어받은 세션',
          images: [
            { src: '/media/ide-approval.jpg', aspect: '1360 / 540', alt: '바뀔 파일 3개와 허용, 변경 보기, 거절 버튼이 있는 승인 카드', caption: '바뀔 파일을 보여 주고 허용받기' },
            { src: '/media/ide-handoff.jpg', alt: '받을 에이전트와 넘길 내용을 고르는 창', caption: '받을 에이전트와 넘길 내용 고르기', focus: { x: 29.6, y: 36, w: 40.8, h: 38.6 } },
            { src: '/media/ide-resumed.jpg', alt: '이어받은 에이전트가 끝난 것, 남은 것, 지킬 것을 정리해 보여 주는 메시지', caption: '이해한 내용부터 확인받기', focus: { x: 11.2, y: 39.6, w: 77.6, h: 30 } },
          ],
        },
      },
      {
        title: '막히는 순간에 보이는 업그레이드 안내',
        issue: 'Free 사용자에게 보이지 않던 Pro 기능',
        problem: '무료 사용자는 Pro에 어떤 기능이 있는지 몰라서, 결제할 이유도 찾지 못합니다.',
        decision: '쓸 수 없는 기능은 메뉴에서 숨기고, **그 기능이 필요한 순간에만 업그레이드를 안내합니다**. 안내에는 잠금 표시, 이유, 다음에 할 일을 함께 둡니다.',
        why: '필요한 순간에 보여 줘야, 왜 Pro가 필요한지 바로 이해할 수 있습니다.',
        figure: {
          caption: 'Fig. 02  흐름 안의 업그레이드 안내',
          images: [
            { src: '/media/ide-lock-apps-wide.jpg', aspect: '1600 / 640', alt: '내 앱 목록에서 잠금 아이콘과 Pro 에서 앱을 더 만들 수 있어요 문구가 있는 빈 자리', caption: '앱 목록: 새 앱 자리에 둔 잠금 표시와 이유', focus: { x: 18.9, y: 8.3, w: 77.7, h: 83.4 } },
            { src: '/media/ide-lock-share.jpg', alt: '공유 화면의 Pro 에서 열리는 공유 목록', caption: '공유: 공유 흐름 안에서 보이는 Pro 기능', focus: { x: 18.2, y: 47.4, w: 79.7, h: 11 } },
            { src: '/media/ide-lock-limit.jpg', alt: '체험에서는 앱을 1개만 만들 수 있어요 안내와 지금 앱 고치기, Pro 로 바꾸기 버튼', caption: '한도: 누르면 보이는 이유와 다음 행동', focus: { x: 11.2, y: 26.9, w: 77.6, h: 46.2 } },
          ],
        },
      },
      {
        title: '창 폭에 따라 알아서 접히는 패널',
        issue: '패널을 다 열면 너무 좁아지는 편집기',
        problem: '편집기, 미리보기, 대화, 사이드바를 모두 열면 작은 창에서 편집기가 너무 좁아집니다.',
        decision: '**화면 모드와 창 너비마다 열리는 패널과 최소 너비를 정했습니다**. 편집기와 대화는 최소 560px, 창은 최소 1024×700입니다. 1280px보다 좁으면 나란히 두지 않고 탭으로 바꾸고, 1024px 코드 화면에서는 사이드바를 접습니다.',
        why: '노트북처럼 좁은 창에서도 편집기가 쓸 수 없을 만큼 좁아지지 않아야 합니다.',
        figure: {
          caption: 'Fig. 03  창 폭에 따라 바뀌는 작업 공간',
          images: [
            { src: '/media/ide-panel-split.jpg', alt: '1440 창에서 코드 편집기와 오른쪽 미리보기 패널이 나란히 열린 화면', caption: '1440 분할: 편집기 옆에 미리보기 400', focus: { x: 72.4, y: 10.8, w: 27.4, h: 86 } },
            { src: '/media/ide-panel-code.jpg', alt: '1024 창에서 사이드바가 접히고 편집기가 전체 폭을 쓰는 화면', caption: '1024 코드: 사이드바를 접고 편집기는 전체 폭으로' },
            { src: '/media/ide-panel-preview.jpg', alt: '1024 창에서 대화, 코드, 미리보기 탭과 맞춤 57%, 100% 배율 버튼이 있는 미리보기 화면', caption: '1024 미리보기: 분할 대신 탭, 높이에 맞춘 배율', focus: { x: 27.4, y: 11.8, w: 45.1, h: 19.6 } },
          ],
        },
      },
    ],
    outputs: [
      { src: '/media/ide-out-roles.jpg', alt: 'Free, Pro, Admin 첫 화면을 겹쳐 놓은 모습. 권한마다 사이드바 메뉴와 카드가 다르다', caption: '홈 · Free / Pro / Admin: 같은 구조에서 권한마다 달라지는 첫 화면' },
      { src: '/media/ide-out-errors.jpg', alt: 'Codex 에 넘기지 못했어요 안내와 다시 시도, 로컬 모델로 넘기기, 원래 세션으로 버튼', caption: '예외 상태: 넘기기에 실패해도 원래 세션은 그대로, 다음 행동 고르기' },
      { src: '/media/ide-out-preview.jpg', alt: '미리보기 패널 위쪽의 폰, 태블릿, 데스크톱 전환 버튼', caption: '미리보기 기기 전환: 폰, 태블릿, 데스크톱' },
      { src: '/media/ide-out-knowledge.jpg', alt: '단골 예약 앱을 가운데 두고 제품 개요, 정보구조, 기능, 워크플로, 데이터, 규칙, 결정 기록, 열린 질문 8개 문서를 잇는 지식 지도', caption: '지식 지도: 코드와 대화 기록을 문서 8편과 지도로 정리' },
    ],
    demo: {
      label: '권한 바꿔 보기',
      note: '같은 홈 화면이 권한에 따라 어떻게 달라지는지 눌러서 비교해 보세요.',
      options: [
        { name: 'Free', src: '/media/ide-role-free.jpg', alt: 'Free 홈. 무료 체험 남은 기간 안내, 앱 1개와 잠긴 새 앱 자리, 사이드바 아래 Pro 로 바꾸기 버튼' },
        { name: 'Pro', src: '/media/ide-role-pro.jpg', alt: 'Pro 홈. 방문, 예약, 앱 상태, 스토어 출시 카드와 앱 2개, 사이드바에 공유 · 출시와 지식 메뉴' },
        { name: 'Admin', src: '/media/ide-role-admin.jpg', alt: 'Admin 대시보드. 실행 중 세션, 승인 대기, 배포, AI 사용량 카드와 내가 확인할 것, 최근 배포 목록' },
      ],
    },
    retro: {
      points: [
        { label: '배운 점', text: 'AI가 대신 일하는 도구에서는 기능을 늘리기보다, 무엇이 바뀌는지 먼저 보여 줘야 사용자가 믿고 맡긴다는 것을 배웠습니다.' },
        { label: '아쉬운 점', text: '권한을 나누다 보니 Admin 화면이 137개까지 늘었습니다. 다시 한다면 고객과 Admin이 함께 쓸 화면 구조를 더 일찍 정하겠습니다.' },
        { label: '다음에 하고 싶은 일', text: '출시 뒤 사용자가 허락 요청을 실제로 얼마나 읽고 누르는지 보고, 묻는 시점과 방식을 다듬고 싶습니다.' },
      ],
    },
    kind: 'main',
    number: '02',
    title: 'Cocode IDE',
    heroTitle: 'Cocode IDE',
    heroLabel: 'Product · Permissions · Agent UX',
    heroPill: '코드를 몰라도 AI에게 맡길 수 있게',
    dates: ['2026.10'],
    tags: ['Product', 'Permissions', 'Agent UX'],
    summary: '말로 앱을 만들고, 원하는 AI 에이전트로 이어서 고치는 데스크톱 IDE 설계',
    org: 'Cocode',
    highlight: '185 screens',
    overviewLead: 'Cocode IDE는 말로 앱을 만들고 AI가 코드를 고쳐 주는 데스크톱 앱입니다. ==서비스 기획과 UX·UI 디자인==을 맡아 2026년 10월에 출시했습니다.',
    meta: [
      { label: 'Period', value: '2026.10' },
      { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
      { label: 'Role', value: '기획 · 디자인' },
      { label: 'What I did', value: '서비스 기획, UX·UI 디자인, 허락 요청과 에이전트 넘기기 흐름 설계, 권한별 화면 185개 설계, 예외 상태 40여 개 디자인, 창 폭별 패널 규칙' },
    ],
  },
  {
    slug: 'bottari',
    story: {
      badge: 'Bottari FX · 개인 간 환전 앱 · 2026.10',
      headline: '처음 보는 사람과도\n==안심하고 현금을 바꾸는== 앱',
      overview: {
        title: '개인끼리 만나 현금을 바꾸는\n==환전 앱과 운영 콘솔==',
        body: '이름만 있던 서비스의 브랜드부터 모바일 앱과 운영 콘솔까지 디자인했습니다.',
        facts: [
          { label: 'Role', value: '브랜드 · 앱 · 콘솔 디자인' },
          { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
          { label: 'Period', value: '2026.10' },
        ],
        stats: [
          { value: '106', label: '화면', note: '모바일 앱과 운영 콘솔' },
          { value: '727', label: '화면 연결', note: '끊긴 연결 0' },
          { value: '4', label: '화면 모드', note: 'Light · Dark · 고대비 Light · 고대비 Dark' },
        ],
      },
      problem: {
        title: '처음 보는 사람과\n==직접 만나 현금을== 바꾼다',
        body: '거래가 직접 만나야 끝나서 선입금 사기, 위조지폐, 약속 불이행이 걱정되는 서비스였습니다. 브랜드도 없는 상태였습니다.',
      },
      principle: {
        title: '불안한 순간마다 ==할 수 있는 행동==을 보여 준다',
        body: '거래 흐름에서 걱정이 생기는 순간을 찾고, 그 자리에 안내와 바로 할 수 있는 행동을 함께 두었습니다.',
        diagram: 'bottari-journey',
      },
      solutions: [
        { title: '==안전한 곳부터== 보여 주는 만날 장소', body: '지도와 장소 보내기에서 지구대나 CCTV가 있는 곳을 먼저 추천하고, 보낸 장소는 CCTV 여부와 거리를 카드로 보여 줍니다.', diagram: 'bottari-place', layout: 'center' },
        { title: '대화 안에서 ==먼저 알리는== 위험', body: '위험한 메시지에는 바로 경고를 띄우고, 위조지폐 확인과 신고까지 대화 흐름 안에 이어 두었습니다.', diagram: 'bottari-risk', layout: 'center' },
        { title: '번호 대신\n==배지와 후기==로 쌓는 신뢰', body: '본인인증은 한 번만 받고 상대에게는 인증 배지만 보여 줍니다. 거래 후 고른 키워드 후기는 상대 프로필에 쌓입니다.', diagram: 'bottari-trust', layout: 'side' },
        { title: '보라는 ==심볼과 강조에만==', body: '심볼과 글자 로고를 만들고, 배경 대비에 따라 로고 색을 정한 규칙을 앱과 콘솔, 네 가지 화면 모드에 똑같이 적용했습니다.', diagram: 'bottari-brand', layout: 'center' },
      ],
      impact: {
        title: '화면 106개를 ==끊김 없이== 연결',
        body: '하나의 브랜드 규칙으로 앱과 운영 콘솔 화면 106개를 만들고 727개 연결로 이었습니다. 디자이너 없이 AI로만 만든 첫 화면도 다시 설계했습니다.',
        diagram: 'bottari-map',
      },
    },
    annotated: true,
    brand: '#564dea',
    thumb: { src: '/media/bottari-thumb.jpg', frame: 'phone' },
    heroVideo: {
      src: '/media/bottari-app.mp4',
      srcHevc: '/media/bottari-app-hevc.mp4',
      poster: '/media/bottari-app-poster.jpg',
      frame: 'phone',
      label: 'Bottari FX 앱에서 내 환전 관리로 들어가 새 환전을 등록하고, 기존 환전을 수정한 뒤 정렬과 알림을 확인하는 화면 (샘플 데이터)',
    },
    compare: [
      {
        title: '홈',
        note: '한 화면에 쌓여 있던 정보를 "내 환전"과 "주변 환전 상대" 두 덩어리로 정리',
        before: { src: '/media/bottari-before-home.jpg', alt: 'AI로만 만든 홈. 환율 카드, 환율 계산기, 내 주변 환전 희망자 목록이 한 화면에 쌓여 있다' },
        after: { src: '/media/bottari-after-home.jpg', alt: '다시 설계한 홈. 내 환전 카드와 내 조건에 맞는 주변 환전 상대 목록 두 덩어리 (샘플 데이터)' },
      },
      {
        title: '환전 등록',
        note: '한 폼에 몰려 있던 입력을\n줄 돈과 받을 돈 두 숫자에 집중',
        before: { src: '/media/bottari-before-register.jpg', alt: 'AI로만 만든 환전 등록. 통화, 금액, 희망 환율, 일부 거래, 만날 장소를 한 폼에서 모두 입력한다' },
        after: { src: '/media/bottari-after-register.jpg', alt: '다시 설계한 환전 등록. 줄 돈과 받을 돈 두 숫자를 크게 두고 희망 환율과 거래 한도 안내를 아래에 둔다 (샘플 데이터)' },
      },
    ],
    context: {
      heading: '처음 보는 사람과 현금을 직접 바꾸는 앱을 어떻게 믿게 할까',
      pain: { cause: '개인끼리 직접 만나 현금을 바꿈', effect: '선입금 사기, 위조지폐, 약속 불이행이 걱정됨' },
      body: '거래가 직접 만나야 끝나기 때문에, 화면을 예쁘게 만드는 것보다 처음 보는 사람을 믿고 만나게 하는 일이 먼저였습니다. 브랜드도 없는 상태였습니다.',
      constraints: [
        { id: 'C01', text: '모바일 앱과 웹 운영 콘솔' },
        { id: 'C02', text: 'Light, Dark, 고대비 Light, 고대비 Dark' },
        { id: 'C03', text: '브랜드부터 새로 만들어야 함' },
        { id: 'C04', text: '동일인 하루 미화 5,000달러 거래 한도' },
      ],
    },
    decisions: [
      {
        title: '안전한 곳부터 보여 주는 만날 장소',
        issue: '처음 보는 사람과 어디서 만날지 정할 기준이 없음',
        problem: '환전은 직접 만나야 끝나는데, 처음 보는 사람과 어디서 만나야 안전한지 판단할 기준이 없었습니다.',
        decision: '지도에 **지구대나 CCTV가 있는 곳을 안전 장소로 먼저 표시했습니다**. 대화 중 장소를 보낼 때도 안전 장소를 먼저 추천하고, 보낸 장소는 CCTV 여부와 거리를 카드로 보여 줍니다.',
        why: '사람이 많고 기록이 남는 곳에서 만나야, 문제가 생겨도 바로 도움을 받을 수 있습니다.',
        figure: {
          caption: 'Fig. 01  지도, 장소 보내기, 대화 속 장소 카드',
          images: [
            { src: '/media/bottari-place.jpg', alt: '앱 화면 세 장. 지도에 역삼지구대 24시간, 강남역 11번 출구 CCTV 안전 장소 표시, 어디서 만날까요 시트에서 추천 표시가 붙은 강남역 11번 출구 앞 선택, 대화에 보낸 장소 카드에 CCTV 있음 내 위치에서 280m (샘플 데이터)', caption: '지도, 장소 선택, 대화 카드로 이어지는 안전 장소' },
          ],
        },
      },
      {
        title: '대화 안에서 먼저 알리는 위험',
        issue: '만나기 전 대화에서 먼저 나오는 위험한 요청',
        problem: '먼저 송금해 달라거나 다른 메신저로 옮기자는 요청은 만나기 전 대화에서 나옵니다. 이때 알아채지 못하면 피해를 막기 어렵습니다.',
        decision: '대화방 위에 "계좌 이체를 요구하면 사기일 수 있다"는 안내를 두고, **위험한 메시지에는 바로 경고를 띄웠습니다**. 만나기 전에는 위조지폐 확인 방법을, 문제가 생기면 바로 신고하는 화면을 이어 두었습니다.',
        why: '거래를 멈출지 고민하는 그 자리에서 바로 할 수 있는 행동까지 보여 줘야 합니다.',
        figure: {
          caption: 'Fig. 02  대화 안내, 주의 메시지, 위조지폐 확인, 신고하기',
          images: [
            { src: '/media/bottari-risk.jpg', alt: '앱 화면 네 장. 대화방 위 만나기 전 계좌 이체를 요구하면 사기일 수 있어요 안내, 주의가 필요한 메시지예요 경고 창, 위조지폐 확인 화면의 조금이라도 의심되면 거래를 멈추세요 안내, 신고하기 화면의 신고하면 이 사용자와 더 이상 매칭되지 않아요 안내 (샘플 데이터)', caption: '대화 위 안내부터 신고까지 한 흐름' },
          ],
        },
      },
      {
        title: '본인인증과 후기로 쌓는 신뢰',
        issue: '처음 보는 상대를 믿을 근거가 없음',
        problem: '처음 만나는 상대가 약속을 지키는 사람인지 알 수 있는 정보가 없었습니다.',
        decision: '환전 등록이나 채팅 전에 한 번만 본인인증을 받고, **상대에게는 번호 대신 인증 배지만 보여 줍니다**. 거래가 끝나면 좋았던 점을 키워드로 골라 후기를 남기고, 이 후기가 상대 프로필에 쌓입니다.',
        why: '후기를 글 대신 키워드로 고르게 하면, 남기는 사람은 부담이 적고 다음 사람은 한눈에 읽을 수 있습니다.',
        figure: {
          caption: 'Fig. 03  본인인증, 거래 후기, 상대 프로필',
          images: [
            { src: '/media/bottari-trust.jpg', alt: '앱 화면 세 장. 본인인증이 필요해요 시트에 상대에게는 인증 배지만 보이고 번호는 보이지 않아요 안내, 거래 완료 후 좋았던 점 키워드 고르기, 상대 프로필의 받은 키워드와 횟수 (샘플 데이터)', caption: '상대 프로필에 쌓이는 인증 배지와 후기 키워드' },
          ],
        },
      },
      {
        title: '보라를 아껴 쓰는 브랜드 규칙',
        issue: '이름만 있고 브랜드는 없는 서비스',
        problem: '로고도 브랜드 색도 없는 상태에서, 앱과 운영 콘솔, 네 가지 화면 모드에 같은 인상을 줘야 했습니다.',
        decision: '심볼과 글자 로고를 만들고, **보라색은 심볼, FX, 강조에만 쓰기로 정했습니다**. 앱의 네 가지 화면 모드에도 같은 규칙을 적용했습니다.',
        why: 'Bottari Purple은 흰 배경에서 5.8:1이지만 검은 배경에서는 3.6:1이라, 어두운 배경에는 흰 로고를 씁니다.',
        figure: {
          caption: 'Fig. 04  로고 구성과 브랜드 컬러',
          images: [
            { src: '/media/bottari-logo.jpg', alt: 'Bottari FX 브랜드 가이드의 로고 구성. 가로형 기본, 세로형, 심볼, 타입 로고 네 가지와 쓰이는 곳', caption: '로고 구성: 가로형, 세로형, 심볼, 타입 로고' },
            { src: '/media/bottari-brand-color.jpg', alt: 'Bottari FX 브랜드 가이드의 브랜드 컬러. Bottari Purple #564DEA 흰 배경 대비 5.8:1, Black, White와 허용 배경색', caption: '브랜드 컬러: 보라는 심볼과 강조에만' },
          ],
        },
      },
    ],
    retro: {
      points: [
        { label: '배운 점', text: '사람끼리 거래하는 서비스에서는 화면이 매끄러운 것보다, 불안한 순간마다 할\u00a0수 있는 행동을 보여 줘야 한다는 것을 배웠습니다.' },
        { label: '아쉬운 점', text: '돈을 대신 보관하는 안전 송금이 이번 범위에서 빠져, 선입금 위험을 구조로 막지 못했습니다.' },
        { label: '다음에 하고 싶은 일', text: '출시 후 신고와 후기를 보고, 경고가 실제로 위험한 거래를 멈추게 했는지 확인하고 싶습니다.' },
      ],
    },
    outputs: [
      { src: '/media/bottari-out-app.jpg', alt: 'Bottari FX 앱 화면 세 장. 내 환전과 주변 환전 상대가 보이는 홈, 줄 돈과 받을 돈을 입력하는 환전 등록, 인터넷 연결이 끊겼을 때 안내가 뜬 홈 (샘플 데이터)', caption: '앱: 홈, 환전 등록, 연결이 끊겼을 때의 안내까지' },
      { src: '/media/bottari-out-dash.jpg', alt: '운영 콘솔 대시보드. 오늘 등록된 환전, 진행 중인 대화, 완료된 거래, 처리 대기 신고 카드와 최근 7일 환전 등록 막대그래프, 통화별 등록 비율 (샘플 데이터)', caption: '운영 콘솔 대시보드: 오늘 처리할 일을 한눈에' },
      { src: '/media/bottari-out-post.jpg', alt: '운영 콘솔 환전글 관리. 한도 초과 의심 글 안내 띠와 환전글 목록, 오른쪽에 선택한 글의 상세 패널 (샘플 데이터)', caption: '환전글 관리: 한도 초과 의심 글을 목록 맨 위에' },
      { src: '/media/bottari-out-brand.jpg', alt: 'Bottari FX 브랜드 가이드의 시각 보정 페이지. tt 합자, o와 t 간격, FX 크기와 기울기, 세로형 중심 맞춤을 보정 전 v1.1과 현재 v1.3으로 비교', caption: '브랜드 가이드: 눈에 맞게 보정한 로고의 tt 합자, 간격, FX 기울기' },
    ],
    kind: 'main',
    number: '03',
    title: 'Bottari FX',
    heroTitle: 'Bottari FX',
    heroLabel: 'Brand · Mobile · Console',
    heroPill: '브랜드부터 앱과 콘솔까지',
    dates: ['2026.10'],
    tags: ['Brand', 'Mobile', 'Console'],
    summary: '브랜드부터 시작한 개인 간 환전 앱과 운영 콘솔 디자인',
    org: 'Cocode',
    highlight: '106 screens',
    overviewLead: 'Bottari FX는 처음 보는 사람끼리 만나 현금을 바꾸는 환전 앱입니다. 브랜드부터 앱과 운영 콘솔까지, ==안심하고 거래할 수 있게== 디자인했습니다.',
    meta: [
      { label: 'Period', value: '2026.10' },
      { label: 'Team', value: 'Product Designer 1 · Software Engineer 1' },
      { label: 'Role', value: '브랜드 · 앱 · 콘솔 디자인' },
      { label: 'What I did', value: '브랜드 디자인, UX·UI 디자인, 안심 거래 흐름 설계, 모바일 앱과 운영 콘솔 화면 106개 설계, 프로토타입' },
    ],
  },
  {
    slug: 'cocode-im',
    thumb: { src: '/media/cocodeim-home-poster.jpg', frame: 'browser' },
    annotated: true,
    brand: '#2fc9a6',
    heroVideo: {
      src: '/media/cocodeim-home.mp4',
      srcHevc: '/media/cocodeim-home-hevc.mp4',
      poster: '/media/cocodeim-home-poster.jpg',
      url: 'cocode.im',
      rate: 1,
      label: 'cocode.im 히어로에서 아래로 스크롤해 서비스가 만들어지는 과정 데모가 구조, 컴포넌트, 검증, 배포 순서로 완성되는 화면 (다크 모드)',
    },
    results: [{ value: '1px', label: 'Figma 시안과 실제 페이지 사이의 차이' }],
    context: {
      heading: '==보여 줄 고객 사례가 거의 없는== 개발사를 어떻게 소개할까',
      pain: { cause: '공개할 수 있는 운영 중인 고객 사례가 거의 없음', effect: '한 팀이 만들고 넘긴다는 말을 뒷받침할 근거가 부족함' },
      body: '한 팀이 만들어 넘겨 준다는 점을 알려야 했지만, 공개할 수 있는 고객 사례가 거의 없었습니다. 없는 숫자를 지어내는 대신, 한 줄 요청이 서비스가 되는 과정을 히어로에서 직접 보여 주기로 했습니다.',
      constraints: [],
    },
    points: [
      {
        title: '숫자 대신 과정을 보여 주는 히어로',
        issue: '보여 줄 고객 사례가 거의 없음',
        problem: '고객 사례 없이도 "만들어서 넘겨 주는 팀"이라는 말을 믿게 해야 했습니다.',
        decision: '한 줄 요청이 구조, 화면, 검증, 배포로 이어지는 과정을 **히어로 데모로 만들었습니다**. 대기, 재생 중, 완료 세 상태와 상태가 바뀌는 조건도 정했습니다.',
        why: '설명을 읽는 것보다 만들어지는 모습을 보는 편이 회사가 하는 일을 더 빨리 이해할 수 있습니다.',
        image: {
          src: '/media/cocodeim-build-poster.jpg',
          video: '/media/cocodeim-build.mp4',
          videoHevc: '/media/cocodeim-build-hevc.mp4',
          alt: '빌드 무대가 대기에서 재생 중, 완료로 바뀌는 과정. 네 단계가 차례로 완료되고 오른쪽 미리보기가 빈 뼈대에서 수강 신청 화면으로 채워진다',
        },
      },
      {
        title: '문자와 점으로 그린 히어로',
        issue: '페이지를 무겁게 만드는 3D 히어로',
        problem: '처음 구상한 3D 히어로는 브라우저에 부담이 커서, 메인 스레드 부하가 초당 약 215ms였습니다.',
        decision: '3D 대신 문자와 점으로 그리는 애니메이션으로 바꿨습니다. 움직임 규칙을 설계하고 Claude Code와 함께 구현해 **부하를 초당 약 125~175ms로 줄였습니다**. 모션 줄이기를 켠 사람에게는 정지 화면을 보여 줍니다.',
        image: {
          src: '/media/cocodeim-ascii.jpg',
          video: '/media/cocodeim-ascii-hover.mp4',
          videoHevc: '/media/cocodeim-ascii-hover-hevc.mp4',
          alt: 'cocode.im 히어로 왼쪽의 도트 매트릭스 위로 마우스를 움직이면 커서 주변의 점들이 밝게 반응하는 모습',
        },
      },
    ],
    outputs: [
      { src: '/media/cocodeim-structure-poster.jpg', video: '/media/cocodeim-structure.mp4', videoHevc: '/media/cocodeim-structure-hevc.mp4', alt: '하나의 코드 저장소에서 나온 신호가 웹, iOS, Android, macOS, Windows 다섯 플랫폼으로 갈라졌다가 공통 서버와 데이터로 다시 모이는 구조 다이어그램', caption: '구조 다이어그램: 코드 하나가 다섯 플랫폼과 공통 서버로 이어지는 흐름' },
      { src: '/media/cocodeim-reuse-poster.jpg', video: '/media/cocodeim-reuse.mp4', videoHevc: '/media/cocodeim-reuse-hevc.mp4', alt: '로그인, 결제, 알림, 어드민 점이 선을 따라 쇼핑몰, 병원, 학원 서비스를 가로지르고, 그 기능을 쓰는 서비스의 교차점이 켜지는 재사용 그래픽', caption: '재사용 그래픽: 여러 서비스를 가로지르는 공통 기능, 서비스마다 필요한 부분만 새로' },
      { src: '/media/cocodeim-out-screens.jpg', alt: '학원 수강 신청과 병원 진료 예약 예시 화면을 데스크톱, 태블릿, 모바일 목업에 각각 얹은 모습', caption: '예시 화면: 다섯 서비스를 데스크톱, 태블릿, 모바일 세 벌로' },
      { src: '/media/cocodeim-out-mobile.jpg', alt: '모바일 홈 화면 전체를 네 줄로 나눠 나란히 놓은 모습. 히어로, 빌드 무대, 맡기실 수 있는 일, 구조 다이어그램, 넘겨받는 것, FAQ, 상담 문의 순서', caption: '모바일 홈: 데스크톱의 가로 구조를 세로 흐름으로 재배치' },
    ],
    kind: 'short',
    number: '04',
    title: 'cocode.im',
    heroTitle: 'cocode.im',
    heroLabel: 'Web · Prompt demo',
    heroPill: '사례 대신 과정으로 믿게',
    dates: ['2026.09'],
    tags: ['Web', 'Prompt demo'],
    summary: '한 줄 요청이 서비스가 되는 과정을 보여 주는 회사 사이트 전체 개편',
    org: 'Cocode',
    highlight: '1px to Figma',
    overviewLead:
      'cocode.im은 앱, 웹, 서버를 한 팀이 만들어 넘겨 주는 개발사 코코드의 회사 사이트입니다. 비주얼과 모션 방향을 정하고, ==사이트 전체를 기획하고 디자인==했습니다.',
    overviewBody: '15개 페이지 프로토타입과 히어로 애니메이션은 Claude Code와 함께 코드로 만들었습니다. 디자인한 화면이 구현에서 달라지지 않도록 시안 검토와 구현 검수를 이끌었습니다. 라벨 글자 대비는 3.3:1에서 4.5:1로 높여 웹 접근성 기준(WCAG AA)을 충족하고, 작은 글자도 읽기 쉽게 했습니다.',
    meta: [
      { label: 'Period', value: '2026.09' },
      { label: 'Role', value: '기획 · 디자인 · 프로토타입' },
    ],
  },
  {
    slug: 'store-operations-flow',
    thumb: { src: '/media/erp-thumb.jpg', frame: 'phone' },
    annotated: true,
    brand: '#3dbf3d',
    heroVideo: {
      src: '/media/erp-app.mp4',
      srcHevc: '/media/erp-app-hevc.mp4',
      poster: '/media/erp-app-poster.jpg',
      frame: 'phone',
      label: '무인매장 Mobile ERP의 매장 상품 목록에서 가운데 스캔 버튼을 눌러 바코드로 상품을 찾고, 결과 카드의 상품 입고를 눌러 입고 확인 화면으로 가는 흐름 (샘플 데이터, 발주처 이름은 가림)',
    },
    results: [{ value: '6 → 3', label: '상품을 찾아 입고나 폐기까지 가는 단계 (설계 기준)' }],
    steps: {
      before: ['상품명 검색', '상품 선택', '상품 상세', '입고', '뒤로', '폐기'],
      after: ['바코드 스캔', '상품 상세', '입고 · 폐기 · 수정'],
    },
    context: {
      heading: '끊기는 매장 업무를\n==한 흐름으로== 이을 수 있을까',
      pain: { cause: 'Web ERP의 기능별 메뉴를 모바일에 그대로 옮김', effect: '한 업무를 끝내려고 여러 화면을 오가야 함' },
      body: '기존 Mobile ERP는 Web ERP의 기능별 메뉴를 그대로 옮긴 구조였습니다. 운영자는 입고, 재고 확인, 폐기를 이어서 하는데 메뉴가 기능별로 나뉘어 있어, 업무 하나에도 여러 화면을 오가야 했습니다.',
      constraintsLabel: 'Heard from ops · 운영팀에게 들은 것',
      constraints: [
        { id: '01', text: '모바일에서는 상품 등록을 가장 많이 함' },
        { id: '02', text: '매장에서는 한 손으로 일할 때가 많음' },
        { id: '03', text: '잘못 입력된 정보를 고치는 일이 잦음' },
        { id: '04', text: '품절로 판매를 놓치는 것이 가장 큰 손해' },
      ],
    },
    points: [
      {
        title: '인터뷰와 매장 QA에서 본 업무 순서',
        issue: '매장에서 직접 확인해야 하는 일의 순서',
        problem: '메뉴 구조만으로는 운영자가 실제로 어떤 순서로 일하는지 알\u00a0수\u00a0없었습니다.',
        decision: '운영팀을 인터뷰하고, 기존 시스템을 매장에서 직접 QA하며 **운영자가 일하는 순서를 지켜봤습니다**. 결제 화면의 상품과 손에 든 상품이 다른 데이터 오류도 이때 찾아 제품에 반영했습니다.',
        why: '운영자는 지금 보는 화면보다 이어서 해야 할 일을 기준으로 움직였고, 이 관찰이 이후 설계의 기준이 됐습니다.',
        image: { src: '/media/erp-field-qa.jpg', alt: '키오스크 결제 화면에 뜬 상품 이름 옆에 일치하지 않는다고 빨간 펜으로 표시한 현장 QA 사진' },
      },
      {
        title: '스캔 결과에서 바로 입고와 폐기',
        issue: '상품 하나를 처리하는 데 6단계',
        problem: '상품 하나를 처리하려면 검색, 선택, 상세, 입고, 뒤로, 폐기까지 6단계를 거쳤습니다. 한 손으로 일하는데 타이핑과 목록 탐색까지 필요했습니다.',
        decision: '바코드를 스캔하면 상품 상세가 열리고, 그 화면에서 바로 입고, 폐기, 수정으로 이어지게 해 **3단계로 줄였습니다**. 스캔 버튼은 엄지가 닿는 하단 가운데에 두었습니다.',
        why: '한 손으로 일하는 매장에서는 타이핑보다 스캔 한 번이 빠릅니다.',
        basis: '한 손으로 일할 때가 많음',
        image: { src: '/media/erp-scan-flow.jpg', alt: '바코드 스캔 화면, 스캔 결과 카드에 상품 입고와 상품 폐기 버튼이 있는 화면, 입고 확인 화면' },
      },
      {
        title: '판매 판단 순서대로 보이는 목록',
        issue: '지금 팔 수 있는 상품인지 바로 알 수 없음',
        problem: '기존 목록에는 판매 정보가 없고 상태가 흩어져 있어서, 이 상품을 지금 팔 수 있는지 바로 알기 어려웠습니다.',
        decision: '운영자가 판단하는 순서인 **상품, 재고, 가격, 상태 순으로 다시 배치했습니다**. 유통기한 임박과 재고 부족처럼 바로 대응해야 하는 상태는 색과 배지로 구분했습니다.',
        why: '운영팀이 꼽은 가장 큰 손해는 품절로 판매를 놓치는 일이었습니다. 팔 수 있는 상품인지 목록에서 바로 판단할 수 있어야 했습니다.',
        basis: '품절이 가장 큰 손해',
        image: { src: '/media/erp-list.jpg', alt: '기존 상품 목록과 새 매장 상품 목록 비교. 새 목록은 할인율과 가격, 잔여 재고, 유통기한 임박과 재고 부족 배지를 보여 준다' },
      },
      {
        title: '찾지 못해도 다음 행동이 있게',
        issue: '상품을 못 찾으면 그 자리에서 멈추는 흐름',
        problem: '등록되지 않은 상품을 스캔하거나 카메라 권한이 꺼져 있으면, 안내 문구만 뜨고 다음에 할 일이 없었습니다.',
        decision: '없는 상품을 스캔하면 **신규 상품 등록으로 이어지고 바코드는 자동으로 입력됩니다**. 카메라 권한이 없을 때는 권한 화면으로 보내고, 상품명으로 찾는 길도 같은 화면에 두었습니다.',
        why: '예외 화면도 다음 할 일로 이어져야 업무가 끊기지 않습니다. 운영팀이 모바일에서 가장 많이 하는 일이 상품 등록이라, 없는 상품은 등록으로 이었습니다.',
        basis: '상품 등록을 가장 많이 함',
        image: { src: '/media/erp-empty.jpg', alt: '존재하지 않는 상품 화면에서 신규 상품 등록을 제안하는 화면과 카메라 권한 동의가 필요하다는 화면' },
      },
    ],
    retro: {
      body: '처음에는 화면을 쓰기 쉽게 만드는 것이 목표였습니다. 매장에서 운영자를 지켜보며 불편은 화면과 화면 사이에서 생긴다는 것을 알게 됐습니다. 그 뒤로는 ==기능보다 업무의 연결을 먼저== 설계합니다.',
      next: [
        '상품 검색부터 입고 완료까지 걸리는 시간',
        '상품 검색 실패와 재검색 비율',
        '상품 상세에 들어간 뒤 바로 입고나 폐기를 하는 비율',
        '업무 하나를 끝낼 때까지 화면을 옮기는 횟수',
      ],
    },
    kind: 'short',
    number: '05',
    title: 'Store Operations Flow',
    heroTitle: 'Store Operations Flow',
    heroLabel: 'Workflow · Field QA',
    heroPill: '끊기는 매장 업무를 한 흐름으로',
    dates: ['2024.01 ~ 06'],
    tags: ['Workflow', 'Field QA'],
    summary: '바코드로 상품을 찾고 필요한 업무로 잇는 무인매장 Mobile ERP 재설계',
    org: 'Fainders.AI',
    highlight: '6 → 3 steps',
    overviewLead:
      'Mobile ERP는 AI 무인매장 운영자가 매장에서 입고, 재고 확인, 폐기를 처리하는 앱입니다. 운영자가 ==일하는 순서대로== 메뉴와 흐름을 다시 설계했습니다.',
    meta: [
      { label: 'Period', value: '2024.01 ~ 2024.06' },
      { label: 'Team', value: 'Product\u00a0Designer\u00a02\u00a0· Frontend\u00a02\u00a0· Backend\u00a01\u00a0· Operations\u00a02' },
      { label: 'Role', value: 'Product Designer' },
    ],
  },
  {
    slug: 'notification-rules',
    thumb: { src: '/media/norric-hero.jpg', frame: 'browser' },
    annotated: true,
    brand: '#3a5bd9',
    heroImage: {
      src: '/media/norric-hero.jpg',
      alt: 'DDQ 저장소 화면 오른쪽에 알림 패널이 열려 있고, 알림을 누르면 해당 질문 미리보기와 Go to Question 버튼이 뜨는 화면 (회사와 문서 이름은 가림)',
    },
    results: [
      { value: '10', label: '대응이 필요한지 기준으로 다시 정의한 알림 Trigger' },
      { value: '5', label: '편집 기록을 읽을 수 있게 나눈 기록 행동' },
    ],
    context: {
      heading: '프로젝트를 열지 않아도 ==내\u00a0다음 할\u00a0일==을 알 수 있을까',
      body: 'Norric에서는 여러 사람이 DDQ 프로젝트 하나를 함께 씁니다. 댓글, 멘션, 담당자 변경, 상태 변경이 계속 생기지만 사용자는 프로젝트를 늘 열어 두지 않습니다. 그래서 내 업무의 변경을 놓치거나 수시로 들어가 확인해야 했습니다.',
      constraints: [
        { id: 'C01', text: '출시 전 제품이라 실제 사용 데이터가 없음' },
        { id: 'C02', text: '미국 오피스의 Founder, 개발팀과 원격으로 리뷰' },
      ],
    },
    points: [
      {
        title: '대응이 필요한 알림부터',
        issue: '정보성 알림에 묻힌 중요한 업무',
        problem: '모든 협업 이벤트를 같은 알림으로 다루면 중요한 업무가 정보성 알림에 묻혔습니다.',
        decision: '생길 수 있는 이벤트 10가지를 모두 적고, 사용자가 행동해야 하는지, 단순 정보인지, 진행 관리인지로 나눴습니다. 그 결과 **Action(P1), System(P2), Workflow(P3) 세 우선순위**가 생겼습니다.',
        why: '변경이 모두 같은 무게는 아닙니다. 무엇을 먼저 봐야 할지 사용자가 바로 알 수 있어야 했습니다.',
      },
      {
        title: '대응할 사람에게만 가는 알림',
        issue: '같은 댓글이라도 사람마다 다른 의미',
        problem: '처음에는 프로젝트 참여자 모두를 받는 사람으로 생각했습니다. 하지만 같은 댓글이라도 모두에게 의미가 있지는 않았습니다.',
        decision: '**받는 사람을 다음 행동이 필요한 사람으로 정의했습니다**. 댓글은 그 질문의 담당자에게, 멘션은 멘션된 사람에게, 답글은 그 스레드에 참여한 사람에게만 갑니다.',
        why: '불필요한 알림이 줄어야 정말 중요한 변경을 빨리 알아챌 수 있습니다.',
      },
      {
        title: '알림에서 바로 업무로',
        issue: '알림을 보고도 다시 찾아야 하는 질문',
        problem: '알림에 정보가 적으면 사용자는 다시 프로젝트를 열고, 질문을 찾고, 댓글을 찾아야 했습니다.',
        decision: '알림 안에 **무슨 일이 있었는지와 어디로 가야 하는지를 함께 담았습니다**. 알림을 누르면 해당 질문의 미리보기가 뜨고, Go to Question으로 바로 이동합니다.',
        why: '알림을 읽은 뒤에 바로 할 일로 이어져야 한다고 봤습니다.',
        image: { src: '/media/norric-preview.jpg', alt: '알림 패널과 질문 미리보기 모달. 배정 해제, 멘션, 상태 변경, 답글 알림이 있고 모달에 Go to Question 버튼이 있다 (문서 이름은 가림)' },
      },
      {
        title: '어떤 알림이든 같은 문장 구조로',
        issue: '10가지 Trigger가 섞여도 같은 방식으로 읽혀야 함',
        decision: '알림 문장을 **누가, 무엇을, 누구에게, 몇 개, 어떤 항목 순서로 쓰는 규칙**을 만들었습니다. 예를 들어 "Joshua assigned you to 5 questions" 아래에 Q1.1부터 Q1.5까지 보여 줍니다.',
        why: '어떤 알림이든 같은 순서로 읽히면, 처음 보는 알림도 바로 이해할 수 있습니다.',
        image: { aspect: '1480 / 440', src: '/media/norric-writing-wide.jpg', alt: 'UX Writing 규칙. Who, Trigger type, What, How, What 순서로 Joshua, Assigned, you, 5 questions, Q1.1부터 Q1.5까지를 채운 예시와 실제 알림 카드' },
      },
      {
        title: '편집 기록을 사람이 읽는 단위로',
        issue: '글자를 고칠 때마다 쌓여 무엇이 바뀌었는지 알 수 없는 기록',
        problem: '여러 사람이 같은 답변을 고치는 DDQ에서는 누가 무엇을 바꿨는지 알 수 있어야 했습니다. 하지만 수정을 하나하나 남기면 기록이 너무 잘게 쪼개졌습니다.',
        decision: '기록을 텍스트 수정, 추가, 삭제, 소스 적용, 소스 해제 다섯 가지로 나눴습니다. 같은 사람이 같은 질문을 **60초 안에 이어서 고치면 한 카드로 묶고**, 카드를 펼치면 수정 전후 문장을 비교해 보여 줍니다.',
        why: '카드 하나에 한 사람이 한 번 작업한 내용만 담겨서, 누가 무엇을 바꿨는지 바로 읽힙니다.',
        image: { src: '/media/norric-audit.jpg', alt: 'Audit log 화면. 날짜별로 묶인 기록 목록에 시간, 사용자, 행동 배지, 질문 번호, 미리보기가 있고, 펼친 카드에는 이 세션의 수정 5건과 수정 전후 문장 비교가 보인다 (로고와 문서 이름은 가림)' },
      },
    ],
    retro: {
      body: '알림과 기록에서 더 중요한 것은 무엇을 누구에게 보여 줄지 정하는 일이었습니다. ==협업 도구의 완성도는 화면보다 규칙에서 갈린다==는 것을 배웠습니다.',
      next: [
        '어떤 Trigger가 가장 많이 확인되는지',
        '불필요하게 자주 오는 알림은 없는지',
        '알림에서 실제 업무까지 얼마나 빨리 이동하는지',
        '받는 사람 규칙이 맞았는지',
        '프로젝트를 직접 열어 확인하는 횟수가 줄었는지',
      ],
    },
    kind: 'short',
    number: '06',
    title: 'Notification Rules',
    heroTitle: 'Notification Rules',
    heroLabel: 'Notification · Audit log',
    heroPill: '알림이 다음 할 일이 되도록',
    dates: ['2026.02 ~ 04'], // 연도.월 한 줄. 케이스 Period와 같은 표기
    tags: ['Notification', 'Audit log'],
    summary: '기관투자자용 SaaS의 협업 알림과 편집 기록 규칙 설계',
    org: 'Norric',
    highlight: '10 triggers',
    overviewLead:
      '기관투자자의 실사 질의서(DDQ)를 여러 사람이 함께 작성하는 뉴욕 기반 SaaS에서 ==협업 알림과 편집 기록 규칙==을 설계했습니다.',
    meta: [
      { label: 'Period', value: '2026.02 ~ 2026.04' },
      { label: 'Team', value: 'Product Designer 2 · Frontend 2' },
      { label: 'Role', value: 'Product Designer · 알림 규칙, 정보 구조, UI' },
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
export const SHORT_SECTIONS = ['Visual', 'Context', 'Points', 'Outputs', 'Retrospective']

export const findCase = (slug?: string) => WORK.find((w) => w.slug === slug)
