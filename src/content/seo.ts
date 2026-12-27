// 링크를 공유했을 때 보이는 제목, 설명, 이미지 (Open Graph · X 카드).
// 빌드할 때 vite.config.ts가 이 목록으로 페이지마다 HTML을 따로 만들어서,
// 카카오톡·슬랙·링크드인처럼 자바스크립트를 실행하지 않는 미리보기도 페이지별 문구를 읽어요.
// 케이스·도구 설명은 각 페이지 첫 문장(overviewLead, description)을 그대로 가져와서 한 곳만 고치면 돼요.

import { CONTACT_LINE, TOOLS } from './site.ts'
import { WORK } from './work.ts'
import { VARIANTS } from './variants.ts'

export const SITE_URL = 'https://www.hyeminyun.com'
export const SITE_NAME = 'Hyemin Yun · Portfolio 2027'
export const DEFAULT_IMAGE = '/og/og-default.png'

export type PageMeta = {
  path: string
  title: string
  description: string
  image: string
  imageAlt: string
  /** 검색 엔진에 노출하지 않을 페이지 (회사별 맞춤 홈) */
  noindex?: boolean
}

/** 화면용 강조 표시(==, **)를 빼고 공유용 한 줄로 */
const plain = (s: string) => s.replace(/==|\*\*/g, '').replace(/\s+/g, ' ').trim()

const HOME_DESCRIPTION = `${CONTACT_LINE.join(' ')} 사용자의 흐름부터 설계하고, 화면은 1px까지 맞춰 코드로 완성합니다.`

export const PAGE_META: PageMeta[] = [
  {
    path: '/',
    title: 'Hyemin Yun · 프로덕트 디자이너 포트폴리오',
    description: HOME_DESCRIPTION,
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
  },
  {
    path: '/work',
    title: 'Work · Hyemin Yun',
    description: 'CoUI, Cocode IDE, Bottari FX를 비롯해 직접 기획하고 디자인한 작업을 모았습니다.',
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
  },
  {
    path: '/about',
    title: 'About · Hyemin Yun',
    description: '화면보다 흐름을 먼저 보고, 규칙을 시스템으로 만들고, 그 시스템을 코드로 옮기는 프로덕트 디자이너 윤혜민입니다.',
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
  },
  {
    path: '/tools',
    title: 'Tools · Hyemin Yun',
    description: '반복되는 일을 줄이려고 직접 만든 Figma 키트와 플러그인입니다.',
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
  },
  {
    path: '/contact',
    title: 'Contact · Hyemin Yun',
    description: HOME_DESCRIPTION,
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
  },
  ...WORK.map((w) => ({
    path: `/work/${w.slug}`,
    title: `${w.title} · Hyemin Yun`,
    description: plain(w.overviewLead),
    image: `/og/work-${w.slug}.png`,
    imageAlt: `${w.title}. ${w.heroPill}`,
  })),
  {
    path: '/ohouse',
    title: 'Hyemin Yun · 오늘의집 AI UI Designer 지원',
    description: 'AI로 빠르게 만들고, 끝까지 다듬는 프로덕트 디자이너 윤혜민입니다. 영상과 직접 눌러 보는 화면으로 작업을 소개합니다.',
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
    noindex: true,
  },
  ...VARIANTS.map((v) => ({
    path: `/${v.slug}`,
    title: v.meta.title,
    description: v.meta.description,
    image: DEFAULT_IMAGE,
    imageAlt: 'Hyemin Yun Portfolio 2027',
    noindex: true,
  })),
  ...TOOLS.map((t) => ({
    path: `/tools/${t.slug}`,
    title: `${t.name} · Hyemin Yun`,
    description: plain(t.description),
    image: `/og/tools-${t.slug}.png`,
    imageAlt: t.name,
  })),
]

/** <head>에 넣을 태그 묶음 */
export function metaTags(m: PageMeta) {
  const url = SITE_URL + (m.path === '/' ? '/' : m.path)
  const image = SITE_URL + m.image
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    ...(m.noindex ? [`<meta name="robots" content="noindex, nofollow" />`] : [`<link rel="canonical" href="${url}" />`]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:locale" content="ko_KR" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ')
}
