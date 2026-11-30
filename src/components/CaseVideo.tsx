import { useEffect, useRef, useState } from 'react'

/* 케이스 상단 화면 녹화. GIF 대신 mp4(소리 없음, 반복)를 써서 용량을 1/5 이하로 줄였어요.
   "동작 줄이기"를 켠 사람에게는 자동 재생하지 않고 첫 장면 + 재생 버튼만 보여 줘요. */
export function CaseVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    v.play().catch(() => {})
  }, [reduce])

  return (
    <video
      ref={ref}
      className="case-visual case-video"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={!reduce}
      controls={reduce}
      preload="metadata"
      aria-label={label}
    />
  )
}
