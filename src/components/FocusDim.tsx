import { useId } from 'react'
import type { Focus } from '../content/work'

/** 강조 영역만 밝게 두고 나머지를 60% 어둡게 덮어요.
 *  좌표·반경은 원본 이미지 픽셀(2배 해상도) 기준이라, 실제 UI 요소의 둥근 모서리를 그대로 따라가요.
 *  강조할 곳이 떨어져 있으면 여러 개를 줄 수 있어요(겹쳐 두 번 어두워지지 않게 마스크 하나로 그림). */
export function FocusDim({ focus, aspect }: { focus: Focus | Focus[]; aspect?: string }) {
  const id = useId()
  const [w, h] = (aspect ?? '1600 / 1000').split('/').map((v) => Number(v.trim()))
  const rects = Array.isArray(focus) ? focus : [focus]
  return (
    <svg className="focus-dim" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
        <rect width={w} height={h} fill="#fff" />
        {rects.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} rx={f.r ?? 0} fill="#000" />
        ))}
      </mask>
      <rect width={w} height={h} fill="rgb(8 8 10 / 0.6)" mask={`url(#${CSS.escape(id)})`} />
    </svg>
  )
}
