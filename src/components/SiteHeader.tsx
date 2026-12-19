import { Link, NavLink } from 'react-router'
import { NAV } from '../content/site'
import { useLinkTo, useVariantBase } from './VariantBase'

export function SiteHeader({ className = '' }: { className?: string }) {
  const base = useVariantBase()
  const linkTo = useLinkTo()
  return (
    <header className={`site-header ${className}`}>
      <Link className="site-header__brand" to={base || '/'}>
        Hyemin Yun
      </Link>
      <nav aria-label="주요 메뉴">
        <ul className="site-header__nav">
          {NAV.map((item) => (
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
