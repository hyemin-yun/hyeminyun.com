import { useMemo, useState } from 'react'
import { MODES, buildRamp, contrast, hexToRgb, type RGB } from '../lib/brandColor'

/* 브랜드 색 하나를 넣으면 10단계 팔레트와 4모드 미리보기, 대비 표가 바로 바뀌는 데모 */
const PRESETS = ['#564DEA', '#F42A4B', '#12A150', '#FF6A1A', '#2563EB', '#E83E8C']
const WHITE: RGB = { r: 1, g: 1, b: 1 }
const BLACK: RGB = { r: 0, g: 0, b: 0 }

export function BrandPlayground() {
  const [hex, setHex] = useState('#564DEA')
  const [draft, setDraft] = useState('#564DEA')
  const brand = hexToRgb(hex) ?? hexToRgb('#564DEA')!
  const ramp = useMemo(() => buildRamp(brand), [hex]) // eslint-disable-line react-hooks/exhaustive-deps
  const byStep = (s: number) => ramp.find((r) => r.step === s)!
  const brandOnWhite = contrast(brand, WHITE)
  const nearest = ramp.reduce((a, b) => (Math.abs(b.onWhite - brandOnWhite) < Math.abs(a.onWhite - brandOnWhite) ? b : a))

  const apply = (v: string) => {
    setDraft(v)
    const ok = hexToRgb(v)
    if (ok) setHex(v.startsWith('#') ? v.toUpperCase() : `#${v.toUpperCase()}`)
  }

  return (
    <div className="playground">
      <div className="playground__head">
        <div className="playground__pick">
          <span className="mono-l muted">Brand color · 브랜드 색</span>
          <label className="playground__color">
            <input type="color" value={hex} onChange={(e) => apply(e.target.value)} aria-label="브랜드 색 고르기" />
            <input
              type="text"
              value={draft}
              onChange={(e) => apply(e.target.value)}
              spellCheck={false}
              aria-label="브랜드 색 HEX 값"
            />
          </label>
          <div className="playground__presets" role="group" aria-label="예시 색">
            {PRESETS.map((p) => (
              <button key={p} type="button" style={{ background: p }} aria-label={`${p}로 바꾸기`} aria-pressed={p === hex} onClick={() => apply(p)} />
            ))}
          </div>
        </div>
        <dl className="playground__stats">
          <div>
            <dt className="mono-l muted">흰 바탕 대비</dt>
            <dd>{brandOnWhite.toFixed(2)}:1</dd>
          </div>
          <div>
            <dt className="mono-l muted">가장 가까운 단계</dt>
            <dd>{nearest.step}</dd>
          </div>
        </dl>
      </div>

      <ol className="playground__ramp" aria-label="10단계 팔레트">
        {ramp.map((r) => (
          <li key={r.step} aria-current={r.step === nearest.step ? 'true' : undefined}>
            <span className="playground__swatch" style={{ background: r.hex }} />
            <span className="mono-s playground__step">{r.step}</span>
            <span className="mono-s muted">{r.hex}</span>
            <span className="mono-s muted">{r.onWhite.toFixed(1)}:1</span>
          </li>
        ))}
      </ol>

      <div className="playground__modes">
        {MODES.map((m) => {
          const primary = byStep(m.primary)
          const on = m.onPrimary === 'white' ? WHITE : m.onPrimary === 'black' ? BLACK : byStep(m.onPrimary).rgb
          const onHex = m.onPrimary === 'white' ? '#FFFFFF' : m.onPrimary === 'black' ? '#000000' : byStep(m.onPrimary).hex
          const bg = hexToRgb(m.bg)!
          const c1 = contrast(on, primary.rgb)
          const c2 = contrast(primary.rgb, bg)
          return (
            <figure key={m.id} className="playground__mode">
              <div className="playground__screen" style={{ background: m.bg, color: m.text }} aria-hidden="true">
                <span className="playground__tag" style={{ color: primary.hex }}>●</span>
                <p className="playground__title">오늘의 예약</p>
                <p className="playground__sub">3건 · 오후 2시부터</p>
                <span className="playground__btn" style={{ background: primary.hex, color: onHex }}>
                  예약 확정
                </span>
                <span className="playground__link" style={{ color: primary.hex }}>
                  자세히 보기
                </span>
              </div>
              <figcaption>
                <p className="mono-l">{m.name}</p>
                <dl className="playground__checks mono-s">
                  <div>
                    <dt className="muted">버튼 글자</dt>
                    <dd className={c1 >= m.min ? 'is-pass' : 'is-fail'}>{c1.toFixed(1)}:1</dd>
                  </div>
                  <div>
                    <dt className="muted">링크</dt>
                    <dd className={c2 >= m.min ? 'is-pass' : 'is-fail'}>{c2.toFixed(1)}:1</dd>
                  </div>
                </dl>
              </figcaption>
            </figure>
          )
        })}
      </div>
      <p className="body-s muted">
        글자 대비 기준은 4.5:1, 고대비 모드는 7:1입니다. 플러그인의 팔레트 규칙을 웹으로 옮긴 축소판입니다.
      </p>
    </div>
  )
}
