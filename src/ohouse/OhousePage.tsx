import { useState, type ReactNode } from 'react'
import { usePageTitle } from '../pages/usePageTitle'
import { Hero } from '../components/Hero'
import { ContactSection } from '../components/Sections'
import { WORDS } from '../content/hero'
import { CONTACT_LINKS } from '../content/site'
import { BrandPlayground } from '../components/BrandPlayground'
import { ClickPrototype, type Screen } from './ClickPrototype'
import { Compare } from './Compare'
import { FestLab } from './FestLab'
import { NotificationRules } from './NotificationRules'
import './ohouse.css'

// 오늘의집 지원용 한 페이지 (/ohouse). 첫 화면, 글꼴, 여백은 기본 사이트와 같고 순서와 문구는 PDF 포트폴리오를 따라요.
// 설명 대신 영상과 직접 조작하는 화면이 중심이에요. PDF 문구를 고치면 여기도 맞춰 주세요.

const P = '/ohouse/'
const BACK = { x: 0.6, y: 0.9, w: 12.2, h: 4.8 }
const SEARCH = { x: 87.95, y: 1.45, w: 2.6, h: 3.72, to: 'search', label: '검색 열기' }
const PAGES = { x: 92, y: 1.45, w: 2.6, h: 3.72, to: 'pages', label: '페이지 모아 보기' }

const GEULLO: Screen[] = [
  { id: 'library', src: `${P}g-now-library.webp`, alt: '글로 노트 목록', spots: [{ x: 24.4, y: 17.4, w: 15.5, h: 33.2, to: 'editor', label: '12월 기획 회의 노트 열기' }] },
  {
    id: 'editor', src: `${P}g-now-editor.webp`, alt: '손글씨 노트와 펜 도구 창',
    spots: [{ x: 69.75, y: 8.62, w: 6.15, h: 4.6, r: 32, to: 'tidy', label: '손글씨 정리' }, { x: 50, y: 56.1, w: 11.6, h: 3.8, to: 'pen', label: '펜 끝과 필압 자세히 설정' }, SEARCH, PAGES, { ...BACK, to: 'library', label: '노트 목록으로' }],
  },
  { id: 'pen', src: `${P}g-now-pen.webp`, alt: '펜 끝 모양과 굵기를 고르는 펜 설정', spots: [{ x: 69.75, y: 8.62, w: 6.15, h: 4.6, r: 32, to: 'tidy', label: '손글씨 정리' }, SEARCH, PAGES, { ...BACK, to: 'library', label: '노트 목록으로' }] },
  {
    id: 'tidy', src: `${P}g-now-tidy.webp`, alt: '정리 전과 정리 후를 나란히 보여 주는 손글씨 정리 창',
    spots: [{ x: 79.3, y: 90.3, w: 4.6, h: 4.58, to: 'done', label: '정리 적용' }, { x: 71.25, y: 90.3, w: 7.1, h: 4.58, to: 'editor', label: '원본 유지' }, SEARCH, PAGES, { ...BACK, to: 'library', label: '노트 목록으로' }],
  },
  {
    id: 'done', src: `${P}g-now-done.webp`, alt: '내 글씨체로 정리된 노트와 되돌리기 알림',
    spots: [{ x: 61.2, y: 92.1, w: 5.8, h: 3.9, to: 'tidy', label: '되돌리기' }, SEARCH, PAGES, { ...BACK, to: 'library', label: '노트 목록으로' }],
  },
  { id: 'search', src: `${P}g-now-search.webp`, alt: '손글씨로 쓴 기획이라는 낱말을 찾은 검색 결과', spots: [{ x: 95.35, y: 9, w: 2.6, h: 3.72, to: 'editor', label: '검색 닫기' }, { ...BACK, to: 'library', label: '노트 목록으로' }] },
  { id: 'pages', src: `${P}g-now-pages.webp`, alt: '페이지 두 장을 고른 페이지 모아 보기', spots: [{ x: 56.7, y: 92, w: 7.3, h: 4.2, to: 'export', label: '내보내기' }, { ...BACK, w: 19.2, to: 'editor', label: '노트로 돌아가기' }] },
  { id: 'export', src: `${P}g-now-export.webp`, alt: '형식과 범위를 고르는 내보내기 창', spots: [{ x: 75.3, y: 12, w: 3, h: 4.3, to: 'pages', label: '내보내기 닫기' }] },
]
const GEULLO_TOUR: [string, number][] = [['library', 0], ['editor', 0], ['tidy', 0], ['done', 1], ['search', 0], ['editor', 3], ['pages', 0], ['export', 0], ['pages', 1], ['editor', 4]]

const BOTTARI: Screen[] = [
  { id: 'home', src: `${P}bt-home.webp`, alt: '내 환전과 주변 환전 상대를 보여 주는 홈', spots: [{ x: 28, y: 90, w: 20, h: 7, r: 24, to: 'map', label: '지도 보기' }] },
  { id: 'map', src: `${P}bt-map.webp`, alt: '안전한 장소를 초록색으로 표시한 지도', spots: [{ x: 10.57, y: 80.49, w: 78.86, h: 6.29, r: 32, to: 'warn', label: '채팅으로 약속 잡기' }, { x: 4.6, y: 90, w: 20, h: 7, r: 24, to: 'home', label: '홈으로' }] },
  { id: 'warn', src: `${P}bt-warn.webp`, alt: '위험한 메시지에 뜨는 경고 창', spots: [{ x: 17.79, y: 54.18, w: 31.09, h: 6.29, r: 32, to: 'report', label: '신고하기' }, { x: 51.12, y: 54.18, w: 31.09, h: 6.29, r: 32, to: 'map', label: '알겠어요' }] },
  { id: 'report', src: `${P}bt-report.webp`, alt: '신고 사유를 고르는 화면', spots: [{ x: 5.1, y: 89.76, w: 89.8, h: 6.29, r: 32, to: 'home', label: '신고하기' }, { x: 1.5, y: 7.8, w: 10.9, h: 5, r: 24, to: 'warn', label: '뒤로' }] },
]
const BOTTARI_TOUR: [string, number][] = [['home', 0], ['map', 0], ['warn', 0], ['report', 0]]

const UI_PAIRS = [
  { name: '도구 모음', key: 'editor', note: '도구, 색과 굵기, 정리로 나누고 가장 중요한 “정리”만 파란 버튼으로 강조' },
  { name: '검색', key: 'search', note: '검색 범위는 탭, 글자 종류는 둥근 버튼으로 구분' },
  { name: '페이지 메뉴', key: 'pages', note: '글자만 있던 메뉴에 아이콘을 더하고 삭제는 선으로 분리' },
]
const ROLES = [
  { name: 'Free', src: `${P}ide-free.webp`, alt: 'Free 홈. 무료 체험 안내와 앱 1개, 잠긴 새 앱 자리' },
  { name: 'Pro', src: `${P}ide-pro.webp`, alt: 'Pro 홈. 방문, 예약, 앱 상태 카드와 앱 2개' },
  { name: 'Admin', src: `${P}ide-admin.webp`, alt: 'Admin 대시보드. 실행 중 세션, 승인 대기, 배포 카드' },
]
const INDEX = [
  ['geullo', '글로'], ['fest', 'AI 기획전'], ['coui', 'CoUI'], ['ide', 'Cocode IDE'], ['bottari', 'Bottari FX'], ['norric', 'Norric'],
]
const NAV = [{ label: 'Work', to: '#geullo' }, { label: 'About', to: '#about' }, { label: 'Contact', to: '#contact' }]
// 퍼즐 단서를 누르면 다른 페이지 대신 이 페이지의 프로젝트로 내려가요
const CLUES: Record<number, { to: string; label: string; clue?: string }> = {
  1: { to: '#coui', label: 'CoUI' },
  2: { to: '#norric', label: 'Norric' },
  3: { to: '#bottari', label: 'Bottari FX' },
  4: { to: '#coui', label: 'CoUI' },
  5: { to: '#fest', label: 'AI 기획전' },
  6: { to: '#ide', label: 'Cocode IDE', clue: '말로 요청하면 화면을 만들고 고치는 AI 동료' },
  7: { to: '#geullo', label: '글로' },
}
const HERO_WORDS = WORDS.map((w) => {
  const { to, label, clue } = CLUES[w.number]
  return { ...w, clue: clue ?? w.clue, link: { to, label } }
})
const CAREER = [
  { co: 'Cocode', logo: 'cocode', role: 'Product Designer (Design Engineering)', when: '2026.08 ~ 재직 중', what: '유일한 디자이너 · 앱과 웹 · AI 제작 도구 · 디자인 시스템' },
  { co: 'Norric', logo: 'norric', role: 'Product Designer Intern', when: '2026.02 ~ 2026.05', what: 'B2B SaaS · 디자인 시스템 0→1 · UX 문구 가이드 · QA 문서' },
  { co: 'Fainders.AI', logo: 'fainders', role: 'Product Designer', when: '2023.05 ~ 2024.06', what: '무인매장 · 운영자 앱 · 키오스크 · 매장 현장 QA' },
]

function Case({ id, num, kind, title, lead, meta, links, children }: {
  id: string; num?: string; kind: string; title: ReactNode; lead: ReactNode; meta: string; links?: { href: string; text: string }[]; children: ReactNode
}) {
  return (
    <section className="oh-case page-pad" id={id} aria-labelledby={`${id}-t`}>
      <header className="oh-case__head">
        <p className="mono-l oh-label"><span>({num ?? 'Short'})</span>{kind}</p>
        <div>
          <h2 className="h1" id={`${id}-t`}>{title}</h2>
          <p className="oh-lead">{lead}</p>
          <p className="oh-meta">{meta}</p>
          {links && <p className="oh-links mono-l">{links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.text} ↗</a>)}</p>}
        </div>
      </header>
      {children}
    </section>
  )
}

function Sub({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="oh-sub"><h3 className="h2">{title}</h3>{children && <p>{children}</p>}</div>
}

function Video({ name, label, className = '' }: { name: string; label: string; className?: string }) {
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <video className={className} poster={`/media/${name}-poster.jpg`} muted loop playsInline autoPlay={!reduce} controls={reduce} preload="metadata" aria-label={label}>
      <source src={`/media/${name}-hevc.mp4`} type='video/mp4; codecs="hvc1"' />
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  )
}

function Tabs({ items, value, onChange, label }: { items: string[]; value: number; onChange: (i: number) => void; label: string }) {
  return (
    <div className="oh-tabs" role="group" aria-label={label}>
      {items.map((t, i) => <button key={t} type="button" aria-pressed={i === value} onClick={() => onChange(i)}>{t}</button>)}
    </div>
  )
}

export function OhousePage() {
  usePageTitle('Ohouse')
  const [ui, setUi] = useState(0)
  const [role, setRole] = useState(0)
  const pair = UI_PAIRS[ui]

  return (
    <div className="oh">
      <Hero subtitle="Portfolio for Ohouse" words={HERO_WORDS} nav={NAV} />

      <section className="oh-intro page-pad" aria-label="소개">
        <p className="mono-l muted caps">(About)</p>
        <p className="h1">AI로 빠르게 만들고, <br />끝까지 다듬는 프로덕트 디자이너</p>
      </section>

      <nav className="oh-nav mono-l" aria-label="프로젝트">
        <ul>{INDEX.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>
      </nav>

      <Case
        id="geullo" num="01" kind="손글씨 노트 앱"
        title={<>AI가 처음 만든 화면을 <br />제품으로 다듬기</>}
        lead={<>손으로 쓴 한글을 내 글씨 그대로 정리해 주는 태블릿 앱입니다. AI가 만든 첫 화면을 디자인 시스템 CoUI로 고치며 <b>출시까지</b> 완성했습니다.</>}
        meta="2026.12 (1주) · 디자인, CoUI 적용, AI로 화면 수정"
        links={[{ href: 'https://www.geullo-app.com/', text: 'geullo-app.com' }, { href: 'https://apps.apple.com/app/id6847400387', text: 'App Store' }, { href: 'https://play.google.com/store/apps/details?id=im.cocode.geullo', text: 'Google Play' }]}
      >
        <div className="oh-panel">
          <ClickPrototype screens={GEULLO} tour={GEULLO_TOUR} frame="tablet" width={2000} height={1397} label="글로 앱 프로토타입" />
        </div>
        <Sub title="기능은 있었지만 구분이 어려웠던 UI">{pair.note}</Sub>
        <div className="oh-panel">
          <Tabs items={UI_PAIRS.map((p) => p.name)} value={ui} onChange={setUi} label="비교할 곳 고르기" />
          <Compare
            key={pair.key}
            before={{ src: `${P}g-draft-${pair.key}.webp`, alt: `AI가 처음 만든 ${pair.name}` }}
            after={{ src: `${P}g-now-${pair.key}.webp`, alt: `지금 ${pair.name}` }}
            width={2000} height={1397} label={`${pair.name} 처음과 지금 비교`}
          />
        </div>
      </Case>

      <Case
        id="fest" num="02" kind="개인 컨셉 · 2D · 3D · 디자인 규칙"
        title={<>AI가 만든 기획전, <br />끝까지 다듬기</>}
        lead={<>AI가 만든 기획전 화면을 2D 배너와 3D 아이콘, 코드 수정으로 다듬었습니다. <b>고친 이유를 규칙으로 적어</b> 새 대화에 붙이자, 통과한 규칙이 4개에서 8개로 늘었습니다.</>}
        meta="2026.12 (하루) · 방향 결정, 이미지 생성, 코드 수정 요청과 검수"
      >
        <div className="oh-panel oh-panel--fest"><FestLab /></div>
        <p className="oh-foot">오늘의집과 관계없이 혼자 진행한 컨셉 작업입니다. 상품, 가격, 할인 조건은 예시입니다.</p>
      </Case>

      <Case
        id="coui" num="03" kind="디자인 시스템"
        title={<>사람과 AI가 같은 기준으로 <br />화면을 만드는 디자인 시스템</>}
        lead={<>웹과 Flutter 앱을 같은 코드로 그리는 코코드의 디자인 시스템입니다. <b>컴포넌트 160여 개</b>의 리디자인을 총괄하고, 코드와 Figma가 같은 결과를 내도록 맞췄습니다.</>}
        meta="2026.08 ~ 2026.11 · 총괄, 기획, 디자인, 개발"
        links={[{ href: 'https://coui.cocode.im/', text: 'coui.cocode.im' }]}
      >
        <div className="oh-panel"><Video name="coui-components" className="oh-window" label="CoUI 문서 사이트에서 컴포넌트 목록을 훑어보는 영상" /></div>
        <Sub title="눈이 아니라 대비로 계산한 색">색을 하나 고르면 10단계 팔레트와 네 가지 모드의 대비를 바로 계산합니다.</Sub>
        <div className="oh-panel oh-panel--play"><BrandPlayground /></div>
      </Case>

      <Case
        id="ide" num="04" kind="AI 제작 도구"
        title={<>코드를 몰라도 말로 만들고 <br />고치는 AI 제작 도구</>}
        lead={<>원하는 것을 말하면 AI가 앱 화면을 만들고 고쳐 주는 데스크톱 앱입니다. 대화 옆에 실제 화면을 두어, <b>요청한 내용이 바로 바뀌어 보이게</b> 했습니다.</>}
        meta="2026.10 (2주) · 기획, 디자인 · 출시"
      >
        <div className="oh-panel"><Video name="cocode-ide" className="oh-window" label="말로 요청해 예약 버튼 색을 바꾸는 Cocode IDE 영상" /></div>
        <Sub title="하나의 홈 구조, 세 가지 권한">같은 홈 화면이 권한에 따라 다른 카드와 메뉴를 보여 줍니다.</Sub>
        <div className="oh-panel">
          <Tabs items={ROLES.map((r) => r.name)} value={role} onChange={setRole} label="권한 바꾸기" />
          <div className="oh-window oh-roles">
            {ROLES.map((r, i) => <img key={r.name} src={r.src} alt={i === role ? r.alt : ''} aria-hidden={i !== role} className={i === role ? 'is-on' : ''} loading="lazy" width={2400} height={1500} />)}
          </div>
        </div>
      </Case>

      <Case
        id="bottari" kind="C2C 환전 앱"
        title="AI로만 만든 화면의 구조부터 다시 설계"
        lead={<>처음 보는 사람끼리 만나 현금을 바꾸는 앱입니다. 먼저 봐야 할 것부터 보이게 다시 설계하고, <b>위험한 메시지에는 바로 경고</b>를 띄웠습니다.</>}
        meta="Bottari FX · 2026.10 (1주) · 출시 준비 중"
      >
        <div className="oh-panel oh-phones">
          <figure>
            <div className="oh-proto oh-proto--phone"><div className="oh-proto__device">
              <Compare before={{ src: `${P}bt-old-register.webp`, alt: 'AI로만 만든 환전 등록 화면' }} after={{ src: `${P}bt-register-v2.webp`, alt: '다시 설계한 환전 등록 화면' }} width={804} height={1748} label="환전 등록 처음과 지금 비교" />
            </div></div>
            <figcaption><b>환전 등록</b>가운데 선을 밀어 비교</figcaption>
          </figure>
          <figure>
            <ClickPrototype screens={BOTTARI} tour={BOTTARI_TOUR} frame="phone" width={804} height={1748} label="Bottari FX 안전 안내 프로토타입" />
            <figcaption><b>안전 안내</b>지도에서 신고까지 눌러 보기</figcaption>
          </figure>
          <figure>
            <div className="oh-phonevideo"><Video name="bottari-app" label="환전 조건을 등록하고 수정하는 Bottari FX 영상" /></div>
            <figcaption><b>등록과 수정</b>실제 사용 흐름 영상</figcaption>
          </figure>
        </div>
      </Case>

      <Case
        id="norric" kind="B2B SaaS"
        title="알림이 다음 할 일이 되도록"
        lead={<>기관투자자의 질의서를 팀이 함께 쓰는 서비스입니다. 알림 10가지를 세 단계로 나누고, <b>다음에 행동할 사람에게만</b> 보내도록 정했습니다.</>}
        meta="Norric · 2026.02 ~ 04 · 알림 규칙, UX writing"
      >
        <div className="oh-panel oh-panel--norric">
          <NotificationRules />
          <img className="oh-window" src="/media/norric-hero.jpg" alt="알림 목록과, 알림을 누르기 전에 미리 열린 질문" loading="lazy" width={1600} height={1000} />
        </div>
      </Case>

      <section className="oh-about page-pad" id="about" aria-labelledby="about-t">
        <p className="mono-l muted caps">(Experience)</p>
        <div>
          <h2 className="h1" id="about-t">직접 고치고, 다음에는 <br />더 쉽게 만들 수 있게 정리합니다.</h2>
        <ul>
          {CAREER.map((c) => (
            <li key={c.co}>
              <img src={`${P}logo-${c.logo}.webp`} alt="" width={48} height={48} />
              <div><b>{c.co}</b><span>{c.role}</span></div>
              <div><span>{c.when}</span><span>{c.what}</span></div>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <ContactSection links={CONTACT_LINKS.filter((l) => l.label !== 'Resume')} />
    </div>
  )
}
