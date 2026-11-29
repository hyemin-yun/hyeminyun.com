import { useRef } from 'react'
import { Clues } from './Clues'
import { Crossword } from './Crossword'
import { FallingMarks } from './FallingMarks'
import './Hero.css'

const NAV = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  return (
    <section ref={heroRef} className="hero" aria-label="소개">
      {/* 별표는 맨 뒤 레이어. 퍼즐 칸과 단서 박스는 흰 배경이라 별표를 가려요 (Figma와 같은 겹침) */}
      <FallingMarks containerRef={heroRef} />

      <header className="hero__bar">
        <a className="hero__brand" href="/">
          HYEMIN YUN
        </a>
        <nav aria-label="주요 메뉴">
          <ul className="hero__nav">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="hero__body">
        <h1 className="hero__title">
          <span className="hero__name">HYEMIN YUN</span>
          <span className="hero__year">Portfolio 2027</span>
        </h1>

        <Crossword />
        <Clues />
      </div>
    </section>
  )
}
