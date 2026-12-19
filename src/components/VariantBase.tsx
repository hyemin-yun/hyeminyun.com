import { createContext, useContext } from 'react'

// 회사별 맞춤 홈(/tossbank 등) 안에 있을 때의 주소 앞부분. 기본 사이트는 ''
// 맞춤 홈에서 케이스로 들어가도 /tossbank/work/... 로 이어져서, 순서와 문구가 그 회사 버전으로 유지돼요.
export const VariantBase = createContext('')
export const useVariantBase = () => useContext(VariantBase)

// 사이트 안 링크 주소. 회사 버전 안에서는 앞에 /tossbank 같은 주소를 붙여서, 메뉴를 눌러도 그 회사 버전 안에서만 움직여요.
export function useLinkTo() {
  const base = useVariantBase()
  return (to: string) => (!base ? to : to === '/' ? base : `${base}${to}`)
}
