import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { findWord } from '../content/hero'
import { Clues } from './Clues'
import { Crossword } from './Crossword'
import { FallingMarks } from './FallingMarks'
import { SiteHeader } from './SiteHeader'
import { useLinkTo } from './VariantBase'
import './Hero.css'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const linkTo = useLinkTo()
  // 지금 마우스가 올라간 낱말 번호. 퍼즐과 단서가 같은 값을 보고 함께 칠해져요.
  const [active, setActive] = useState<number | null>(null)
  // 클릭해서 "정답 채우는 중"인 낱말 번호
  const [solving, setSolving] = useState<number | null>(null)
  const timer = useRef<number>(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const solve = (number: number) => {
    const word = findWord(number)
    if (!word || solving) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      navigate(linkTo(word.link.to))
      return
    }
    // 글자가 하나씩 검게 칠해지는 걸 보여 준 다음 페이지 이동
    setSolving(number)
    setActive(number)
    timer.current = window.setTimeout(() => navigate(linkTo(word.link.to)), word.answer.length * 45 + 320)
  }

  return (
    <section ref={heroRef} className="hero" aria-label="소개">
      {/* 별표는 맨 뒤 레이어. 퍼즐 칸과 단서 박스는 흰 배경이라 별표를 가려요 (Figma와 같은 겹침) */}
      <FallingMarks containerRef={heroRef} />

      <SiteHeader className="hero__bar" />

      <div className="hero__body">
        <h1 className="hero__title">
          <span className="hero__name">Hyemin Yun</span>
          <span className="hero__year">Portfolio 2027</span>
        </h1>

        <Crossword
          active={active}
          solving={solving}
          onHover={(n) => !solving && setActive(n)}
          onSolve={solve}
        />
        <Clues active={active} onHover={(n) => !solving && setActive(n)} onSolve={solve} />
      </div>
    </section>
  )
}
