import { Hero } from '../components/Hero'
import { ContactSection, Principles, Statement, ToolsGrid, WorkList } from '../components/Sections'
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
      <Principles />
      <ContactSection />
    </>
  )
}
