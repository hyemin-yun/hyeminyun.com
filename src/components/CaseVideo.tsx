import { useEffect, useRef, useState } from 'react'

const PLAYBACK_RATE = 1.25

/* 케이스 상단 화면 녹화. GIF 대신 mp4(소리 없음, 반복)를 써서 같은 화질에 용량을 크게 줄였어요.
   "동작 줄이기"를 켠 사람에게는 자동 재생하지 않고 첫 장면 + 재생 버튼만 보여 줘요. */
export function CaseVideo({
  src,
  srcHevc,
  poster,
  label,
  url,
  frame = 'browser',
  rate = PLAYBACK_RATE,
}: {
  src: string
  srcHevc?: string
  poster: string
  label: string
  /** 브라우저 목업 주소창에 보일 주소 */
  url?: string
  frame?: 'browser' | 'app' | 'phone'
  /** 재생 속도 */
  rate?: number
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    // 녹화 원본보다 조금 빠르게 보여 줘요
    v.defaultPlaybackRate = rate
    v.playbackRate = rate
    if (reduce) return
    v.play().catch(() => {})
  }, [reduce, rate])

  return (
    // 회색 무대 위에 창 목업을 띄우고 그 안에서 영상이 재생돼요 (위·좌우 여백, 그림자).
    // 데스크톱 앱(app)은 녹화 화면에 이미 창 제목 막대가 있어서 주소창 막대를 그리지 않아요
    // 앱(phone)은 폰 목업과 무대까지 영상에 담겨 있어서 틀 없이 그대로 보여 줘요
    <div className={`case-visual case-stage${frame === 'phone' ? ' case-stage--phone' : ''}`}>
      <div className={`browser-mock browser-mock--${frame}`}>
        {frame === 'browser' && (
        <div className="browser-mock__bar" aria-hidden="true">
          <span className="browser-mock__dots">
            <i />
            <i />
            <i />
          </span>
          {url && <span className="browser-mock__url">{url}</span>}
        </div>
        )}
        <video
      ref={ref}
      className="case-video"
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={!reduce}
      controls={reduce}
      preload="metadata"
      onLoadedMetadata={(e) => { e.currentTarget.playbackRate = rate }}
      aria-label={label}
    >
      {/* 레티나에서도 선명하도록 2배 해상도(2560×1600)로 녹화.
          HEVC를 재생할 수 있는 브라우저(Safari, Mac Chrome)는 용량이 1/3인 HEVC를, 나머지는 H.264를 받아요 */}
      {srcHevc && <source src={srcHevc} type='video/mp4; codecs="hvc1"' />}
      <source src={src} type="video/mp4" />
        </video>
      </div>
    </div>
  )
}
