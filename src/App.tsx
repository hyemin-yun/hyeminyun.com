import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { HomePage, VariantHomePage } from './pages/HomePage'
import { VARIANTS } from './content/variants'
import { VariantBase } from './components/VariantBase'
import {
  AboutPage,
  CasePage,
  ContactPage,
  NotFoundPage,
  ToolPage,
  ToolsPage,
  WorkIndexPage,
} from './pages/SubPages'
import { OhousePage } from './ohouse/OhousePage'
import './styles/site.css'
import './styles/case-v12.css'

// 페이지를 옮기면 맨 위에서 시작하게 (SPA는 기본으로 스크롤 위치를 유지해서)
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// 주소 → 페이지 연결표
function App() {
  return (
    <main>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* 오늘의집 지원용 한 페이지. 예전 주소 /ohou로 들어와도 이어져요 */}
        <Route path="/ohouse" element={<OhousePage />} />
        <Route path="/ohouse/*" element={<Navigate to="/ohouse" replace />} />
        <Route path="/ohou/*" element={<Navigate to="/ohouse" replace />} />
        {/* 회사별 맞춤 홈. 메뉴엔 없고 지원할 때 보낸 주소로만 들어와요 */}
        {VARIANTS.map((v) => (
          <Route key={v.slug} path={`/${v.slug}`} element={<VariantBase.Provider value={`/${v.slug}`}><VariantHomePage variant={v} /></VariantBase.Provider>} />
        ))}
        {VARIANTS.map((v) => (
          <Route
            key={`${v.slug}-work`}
            path={`/${v.slug}/work`}
            element={<VariantBase.Provider value={`/${v.slug}`}><WorkIndexPage variant={v} /></VariantBase.Provider>}
          />
        ))}
        {VARIANTS.map((v) => (
          <Route
            key={`${v.slug}-case`}
            path={`/${v.slug}/work/:slug`}
            element={<VariantBase.Provider value={`/${v.slug}`}><CasePage variant={v} /></VariantBase.Provider>}
          />
        ))}
        {/* 회사 버전 안에서 About·Tools·Contact로 가도 그 회사 주소가 유지돼요 */}
        {VARIANTS.flatMap((v) =>
          [
            ['about', <AboutPage />],
            ['contact', <ContactPage />],
            ['tools', <ToolsPage />],
            ['tools/:slug', <ToolPage />],
          ].map(([path, page]) => (
            <Route
              key={`${v.slug}-${path}`}
              path={`/${v.slug}/${path}`}
              element={<VariantBase.Provider value={`/${v.slug}`}>{page}</VariantBase.Provider>}
            />
          )),
        )}
        <Route path="/work" element={<WorkIndexPage />} />
        <Route path="/work/:slug" element={<CasePage />} />
        <Route path="/tools" element={<ToolsPage />} />
        {/* Playground는 Brand Color Generator 페이지로 합쳤어요 */}
        <Route path="/tools/playground" element={<Navigate to="/tools/brand-color-generator" replace />} />
        <Route path="/tools/:slug" element={<ToolPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/colophon" element={<Navigate to="/" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}

export default App
