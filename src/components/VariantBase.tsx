import { createContext, useContext } from 'react'

// 회사별 맞춤 홈(/tossbank 등) 안에 있을 때의 주소 앞부분. 기본 사이트는 ''
// 맞춤 홈에서 케이스로 들어가도 /tossbank/work/... 로 이어져서, 순서와 문구가 그 회사 버전으로 유지돼요.
export const VariantBase = createContext('')
export const useVariantBase = () => useContext(VariantBase)
