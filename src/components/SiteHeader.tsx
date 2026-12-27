import { Link, NavLink } from 'react-router'
import { NAV } from '../content/site'
import { useLinkTo, useVariantBase } from './VariantBase'

/** links: 한 페이지짜리 버전(/ohouse)처럼 페이지 안의 섹션으로 이동하는 메뉴 */
export function SiteHeader({ className = '', links }: { className?: string; links?: { label: string; to: string }[] }) {
  const base = useVariantBase()
  const linkTo = useLinkTo()
  return (
    <header className={`site-header ${className}`}>
      {links ? (
        <span className="site-header__brand">Hyemin Yun</span>
      ) : (
        <Link className="site-header__brand" to={base || '/'}>
          Hyemin Yun
        </Link>
      )}
      <nav aria-label="주요 메뉴">
        <ul className="site-header__nav">
          {links?.map((item) => (
            <li key={item.to}>
              <a href={item.to}>{item.label}</a>
            </li>
          ))}
          {!links && NAV.map((item) => (
            <li key={item.to}>
              {/* NavLink는 지금 보고 있는 페이지 메뉴에 aria-current="page"를 붙여 줘요 */}
              <NavLink to={linkTo(item.to)}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
