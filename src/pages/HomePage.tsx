import { Hero } from '../components/Hero'
import { ContactSection, FitSection, Statement, ToolsGrid, WorkList } from '../components/Sections'
import type { Variant } from '../content/variants'
import { usePageTitle } from './usePageTitle'

// Home: 히어로 아래로 Figma "Home · List view 1440" 순서대로 이어져요.
// (Objects out of place 콜라주 섹션은 그림이 필요해서 이번엔 뺐어요)
export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Statement />
      <WorkList />
      <ToolsGrid />
      <ContactSection />
    </>
  )
}

// 회사별 맞춤 홈 (예: /tossbank). 케이스 상세는 기본 페이지를 그대로 써요.
export function VariantHomePage({ variant }: { variant: Variant }) {
  usePageTitle(variant.company)
  return (
    <>
      <Hero />
      <Statement text={variant.statement} />
      <FitSection title={variant.fitTitle} rows={variant.fit} />
      <WorkList order={variant} />
      <ToolsGrid />
      <ContactSection />
    </>
  )
}
