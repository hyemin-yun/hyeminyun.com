import { useEffect } from 'react'

// 페이지마다 브라우저 탭 제목 바꾸기
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Hyemin Yun` : 'Hyemin Yun · Portfolio 2027'
  }, [title])
}
