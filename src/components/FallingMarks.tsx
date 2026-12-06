import { useEffect, useRef, type RefObject } from 'react'

/*
  별표가 위에서 떨어져 바닥과 글자 칸 위에 쌓이는 장식 레이어.

  어떻게 움직이나 (아주 단순한 물리):
  - 별표 하나 = 동그라미 하나로 계산해요. 모양은 별표지만 부딪힘은 원으로 처리하면 훨씬 가볍거든요.
  - 매 프레임마다 중력으로 아래로 빨라지고, 다른 별표·바닥·벽·[data-obstacle] 요소(퍼즐 칸, 단서 박스)와
    겹치면 밀어내요.
  - 모두 멈추면 애니메이션 루프를 꺼서 배터리를 아껴요.
  - 화면을 다시 그리는 건 React가 아니라 img의 transform을 직접 바꿔서 해요. 1초에 60번 리렌더하면 느려지니까요.
  - prefers-reduced-motion(동작 줄이기)이 켜져 있으면 결과를 미리 계산해서 처음부터 쌓인 모습만 보여 줘요.
*/

const MARK_SRC = '/marks/mark-a5.svg'
const GRAVITY = 1100 // px/s² (작을수록 천천히 떨어짐)
const MAX_FALL_SPEED = 650 // px/s 공기 저항처럼 최고 낙하 속도 제한
const MAX_SPIN = 2.5 // 라디안/초 회전 속도 상한
const SPIN_DAMPING = 0.985 // 매 계산마다 회전을 줄이는 비율 (작을수록 빨리 멈춤)
const STEP = 1 / 120 // 물리 계산 한 번의 시간 (초)
const RESTITUTION = 0.18 // 튕기는 정도 (0 = 안 튕김)
const MAX_MARKS = 20
const PUSH_RATIO = 0.04 // 마우스 속도 중 별표에 전달되는 비율 (클수록 세게)
const PUSH_MAX = 140 // 밀릴 때 최대 속도 px/s (클수록 빠르게)

type Rect = { left: number; top: number; right: number; bottom: number }

type Body = {
  x: number
  y: number
  vx: number
  vy: number
  angle: number // 라디안
  spin: number // 라디안/초
  r: number // 부딪힘 반지름
  size: number // 그림 크기
  el: HTMLImageElement | null
}

function markSize(width: number) {
  // 1440px 화면에서 Figma와 같은 약 186px, 모바일에선 작아짐
  return Math.round(Math.min(186, Math.max(84, width * 0.129)))
}

function initialCount(width: number) {
  return width < 600 ? 5 : 8
}

function createBody(x: number, y: number, size: number): Body {
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 60,
    vy: 0,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.5,
    // Mark A5는 그림 상자의 약 73%를 채워요. 반지름을 살짝 작게 잡아 별표끼리 조금 겹쳐 맞물리게 했어요.
    r: size * 0.34,
    size,
    el: null,
  }
}

function step(bodies: Body[], obstacles: Rect[], width: number, height: number) {
  for (const b of bodies) {
    b.vy = Math.min(b.vy + GRAVITY * STEP, MAX_FALL_SPEED)
    b.x += b.vx * STEP
    b.y += b.vy * STEP
    b.angle += b.spin * STEP
    b.spin *= SPIN_DAMPING
    b.spin = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, b.spin))
  }

  // 겹침을 여러 번 나눠서 풀면 쌓인 더미가 덜 떨려요
  for (let iter = 0; iter < 4; iter++) {
    // 별표끼리
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i]
        const b = bodies[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const min = a.r + b.r
        const d2 = dx * dx + dy * dy
        if (d2 >= min * min || d2 === 0) continue
        const d = Math.sqrt(d2)
        const nx = dx / d
        const ny = dy / d
        const push = (min - d) / 2
        a.x -= nx * push
        a.y -= ny * push
        b.x += nx * push
        b.y += ny * push
        const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
        if (vn < 0) {
          const j2 = (-(1 + RESTITUTION) * vn) / 2
          a.vx -= j2 * nx
          a.vy -= j2 * ny
          b.vx += j2 * nx
          b.vy += j2 * ny
          // 미끄러지는 방향 속도를 조금 줄이고 회전으로 바꿔 줌
          const tx = -ny
          const ty = nx
          const vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty
          const f = vt * 0.1
          a.vx += f * tx
          a.vy += f * ty
          b.vx -= f * tx
          b.vy -= f * ty
          a.spin -= (vt / a.r) * 0.03
          b.spin += (vt / b.r) * 0.03
        }
      }
    }

    for (const b of bodies) {
      // 퍼즐 칸·단서 박스 (사각형)
      for (const o of obstacles) {
        const cx = Math.max(o.left, Math.min(b.x, o.right))
        const cy = Math.max(o.top, Math.min(b.y, o.bottom))
        const dx = b.x - cx
        const dy = b.y - cy
        const d2 = dx * dx + dy * dy
        if (d2 >= b.r * b.r) continue
        let nx: number
        let ny: number
        let depth: number
        if (d2 === 0) {
          // 중심이 사각형 안에 들어온 경우: 위로 꺼내기
          nx = 0
          ny = -1
          depth = b.y - o.top + b.r
        } else {
          const d = Math.sqrt(d2)
          nx = dx / d
          ny = dy / d
          depth = b.r - d
        }
        b.x += nx * depth
        b.y += ny * depth
        settleAgainst(b, nx, ny)
      }

      // 바닥
      if (b.y + b.r > height) {
        b.y = height - b.r
        settleAgainst(b, 0, -1)
      }
      // 양옆 벽
      if (b.x - b.r < 0) {
        b.x = b.r
        if (b.vx < 0) b.vx = -b.vx * RESTITUTION
      } else if (b.x + b.r > width) {
        b.x = width - b.r
        if (b.vx > 0) b.vx = -b.vx * RESTITUTION
      }
    }
  }
}

// 고정된 면(바닥, 칸)에 닿았을 때: 튕기고, 마찰로 느려지고, 굴러가는 만큼 돈다
function settleAgainst(b: Body, nx: number, ny: number) {
  const vn = b.vx * nx + b.vy * ny
  if (vn < 0) {
    b.vx -= (1 + RESTITUTION) * vn * nx
    b.vy -= (1 + RESTITUTION) * vn * ny
  }
  const tx = -ny
  const ty = nx
  const vt = b.vx * tx + b.vy * ty
  const slowed = vt * 0.9
  b.vx += (slowed - vt) * tx
  b.vy += (slowed - vt) * ty
  // 닿아 있으면 회전을 빨리 죽여서 혼자 오래 빙글빙글 돌지 않게
  b.spin = b.spin * 0.6 + (slowed / b.r) * 0.1
}

function isResting(bodies: Body[]) {
  return bodies.every((b) => Math.abs(b.vx) < 6 && Math.abs(b.vy) < 6 && Math.abs(b.spin) < 0.08)
}

function render(b: Body) {
  if (!b.el) return
  const half = b.size / 2
  b.el.style.transform = `translate(${b.x - half}px, ${b.y - half}px) rotate(${b.angle}rad)`
}

export function FallingMarks({ containerRef }: { containerRef: RefObject<HTMLElement | null> }) {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const layer = layerRef.current
    if (!container || !layer) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = container.clientWidth
    let height = container.clientHeight
    let obstacles: Rect[] = []
    const bodies: Body[] = []
    let raf = 0
    let last = 0
    let acc = 0
    let restFrames = 0

    // 넓은 화면에서는 html에 zoom을 걸어요. 화면 좌표(getBoundingClientRect, clientX)를 이 안의 CSS px로 바꿀 때 나눠요
    const scale = (base: DOMRect) => base.width / (container.offsetWidth || base.width || 1) || 1

    const measure = () => {
      width = container.clientWidth
      height = container.clientHeight
      const base = container.getBoundingClientRect()
      const k = scale(base)
      obstacles = [...container.querySelectorAll<HTMLElement>('[data-obstacle]')].map((el) => {
        const r = el.getBoundingClientRect()
        return {
          left: (r.left - base.left) / k,
          top: (r.top - base.top) / k,
          right: (r.right - base.left) / k,
          bottom: (r.bottom - base.top) / k,
        }
      })
    }

    const addMark = (x: number, y: number) => {
      // 퍼즐 칸이 등장 애니메이션 중일 수 있어서 별표를 만들 때마다 칸 위치를 다시 재요
      measure()
      const size = markSize(width)
      const body = createBody(x, y, size)
      const img = document.createElement('img')
      img.src = MARK_SRC
      img.alt = ''
      img.width = size
      img.height = size
      img.className = 'falling-marks__mark'
      img.draggable = false
      layer.appendChild(img)
      body.el = img
      bodies.push(body)
      render(body)
      return body
    }

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05) // 탭을 잠시 떠났다 와도 순간이동하지 않게
      last = now
      acc += dt
      while (acc >= STEP) {
        step(bodies, obstacles, width, height)
        acc -= STEP
      }
      bodies.forEach(render)
      restFrames = isResting(bodies) ? restFrames + 1 : 0
      raf = restFrames > 45 ? 0 : requestAnimationFrame(loop)
    }

    const wake = () => {
      restFrames = 0
      if (raf || reduceMotion.matches) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }

    const settleInstantly = () => {
      for (let i = 0; i < 2400 && !(i > 30 && isResting(bodies)); i++) {
        step(bodies, obstacles, width, height)
      }
      bodies.forEach(render)
    }

    // 웹폰트가 늦게 들어오면 칸 위치가 바뀌니 폰트 로딩 뒤에 시작
    let cancelled = false
    const timers: number[] = []
    document.fonts.ready.then(() => {
      if (cancelled) return
      measure()
      const count = initialCount(width)
      const size = markSize(width)
      for (let i = 0; i < count; i++) {
        const x = size / 2 + Math.random() * (width - size)
        if (reduceMotion.matches) {
          addMark(x, -size - i * size * 0.6)
        } else {
          // 한꺼번에 말고 하나씩 톡톡 떨어지게
          timers.push(
            window.setTimeout(() => {
              addMark(x, -size)
              wake()
            }, 900 + i * 320), // 퍼즐이 먼저 나타난 다음 떨어지기 시작
          )
        }
      }
      if (reduceMotion.matches) settleInstantly()
    })

    // 화면 크기가 바뀌면 칸 위치를 다시 재고 더미를 다시 정리
    const resize = new ResizeObserver(() => {
      measure()
      if (reduceMotion.matches) settleInstantly()
      else wake()
    })
    resize.observe(container)

    // 빈 곳을 누르면 그 자리에서 별표가 하나 더 떨어짐 (링크·버튼을 누를 땐 제외)
    const onPointerDown = (e: PointerEvent) => {
      if (reduceMotion.matches || bodies.length >= MAX_MARKS) return
      if ((e.target as HTMLElement).closest('a, button, input, textarea, select, .crossword__cell, .clue')) return
      const base = container.getBoundingClientRect()
      const size = markSize(width)
      const x = Math.max(size / 2, Math.min(width - size / 2, (e.clientX - base.left) / scale(base)))
      addMark(x, -size)
      wake()
    }
    container.addEventListener('pointerdown', onPointerDown)

    // 마우스를 휙 지나가면 근처 별표가 아주 천천히 밀려나요 (혜민님 피드백: 너무 빠르지 않게)
    let lastPointer: { x: number; y: number; t: number } | null = null
    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion.matches || e.pointerType !== 'mouse') return
      const base = container.getBoundingClientRect()
      const k = scale(base)
      const x = (e.clientX - base.left) / k
      const y = (e.clientY - base.top) / k
      const now = performance.now()
      if (lastPointer) {
        const dt = Math.max((now - lastPointer.t) / 1000, 1 / 120)
        const vx = (x - lastPointer.x) / dt
        const vy = (y - lastPointer.y) / dt
        let pushed = false
        for (const b of bodies) {
          const dx = b.x - x
          const dy = b.y - y
          const reach = b.r + 24
          if (dx * dx + dy * dy > reach * reach) continue
          // 마우스 속도의 아주 작은 일부만 전달하고, 최대 속도도 낮게 묶어요
          b.vx = Math.max(-PUSH_MAX, Math.min(PUSH_MAX, b.vx + vx * PUSH_RATIO))
          b.vy = Math.max(-PUSH_MAX, Math.min(PUSH_MAX, b.vy + vy * PUSH_RATIO))
          b.spin += vx * 0.0003 * (dy > 0 ? -1 : 1)
          pushed = true
        }
        if (pushed) wake()
      }
      lastPointer = { x, y, t: now }
    }
    const onPointerLeave = () => {
      lastPointer = null
    }
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
      resize.disconnect()
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      layer.replaceChildren()
    }
  }, [containerRef])

  // aria-hidden: 순수 장식이라 스크린리더는 건너뛰어요
  return <div ref={layerRef} className="falling-marks" aria-hidden="true" />
}
