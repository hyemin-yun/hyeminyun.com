import type { ReactNode } from 'react'

/* 케이스 그래픽: 실제 화면을 단순하게 다시 그린 카드들.
   케이스 색 한 가지가 번지는 판 위에 흰 카드, 얇은 연결선, 부드러운 그림자.
   안의 글은 전부 실제 IDE 화면에 있는 문구예요 (지어낸 기능 없음). */

const I = {
  file: <path d="M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5" />,
  lock: <path d="M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  agent: <path d="M12 3v3 M6 8h12v11H6z M9.5 13h0.01 M14.5 13h0.01 M3 12v4 M21 12v4" />,
  arrow: <path d="M5 12h14 M14 7l5 5-5 5" />,
  eye: <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
}

function Ico({ name, className = '' }: { name: keyof typeof I; className?: string }) {
  return (
    <svg className={`gx-ico ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {I[name]}
    </svg>
  )
}

function Panel({ children, className = '', label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <figure className={`gx ${className}`} role="img" aria-label={label}>
      {children}
    </figure>
  )
}

/* 문제: 파일이 바뀌었지만 무엇이 왜 바뀌었는지 보이지 않음 */
export function GxUnknownChanges() {
  return (
    <Panel className="gx--dark" label="에이전트가 파일 3개를 바꿨지만 무엇이 바뀌었는지 보이지 않는 상태">
      <div className="gx-card gx-unknown">
        <div className="gx-row gx-row--head">
          <Ico name="agent" />
          <strong>에이전트가 작업 중</strong>
          <span className="gx-pulse" aria-hidden="true" />
        </div>
        {['booking_page.dart', 'payment_service.dart', 'pubspec.yaml'].map((f) => (
          <div key={f} className="gx-row gx-row--file">
            <Ico name="file" />
            <code>{f}</code>
            <span className="gx-q">?</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* 기준: 요청 → 승인 카드 → 반영 */
export function GxApprovalFlow() {
  return (
    <Panel className="gx--dark gx-flow" label="요청을 받으면 바뀔 파일을 보여 주고 허락을 받은 뒤 반영하는 흐름">
      <div className="gx-card gx-bubble">
        <Ico name="chat" />
        <span>예약하기 버튼을 누르면 예약금 1만원을 먼저 받게 해줘</span>
      </div>
      <svg className="gx-wire gx-wire--down" viewBox="0 0 2 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 0V40" /></svg>
      <div className="gx-card gx-approve">
        <div className="gx-row gx-row--head">
          <span className="gx-tag">승인 필요</span>
          <span className="gx-diff"><b>+18</b> −2</span>
        </div>
        {[['M', 'booking_page.dart'], ['A', 'payment_service.dart'], ['M', 'pubspec.yaml']].map(([k, f]) => (
          <div key={f} className="gx-row gx-row--file">
            <span className="gx-k">{k}</span>
            <code>{f}</code>
          </div>
        ))}
        <div className="gx-btns">
          <span className="gx-btn gx-btn--on">허용</span>
          <span className="gx-btn">변경 보기</span>
          <span className="gx-btn gx-btn--ghost">거절</span>
        </div>
      </div>
      <svg className="gx-wire gx-wire--down" viewBox="0 0 2 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 0V40" /></svg>
      <div className="gx-card gx-done">
        <span className="gx-done__ico"><Ico name="check" /></span>
        <span>
          <strong>반영됨</strong>
          <small>미리보기에 바로 반영</small>
        </span>
      </div>
    </Panel>
  )
}

/* 01: 다른 에이전트로 넘길 내용을 고르고, 비밀값은 넘기지 않음 */
export function GxHandoff() {
  const rows: [string, string, boolean][] = [
    ['목표', '관리자 화면에 오늘 예약 통계', true],
    ['한 일', '통계 카드 2개 · 파일 3개', true],
    ['남은 일', '통계 카드 1개 · 테스트', true],
    ['지킬 규칙', 'C-01~C-05 · 운영 배포 금지', true],
    ['대화 원문', '메시지 42개는 길어서 기본으로 빼요', false],
  ]
  return (
    <Panel className="gx-handoff" label="Claude Code에서 Codex로 넘길 내용을 고르는 화면. 목표, 한 일, 남은 일, 지킬 규칙은 넘기고 비밀값은 넘기지 않는다">
      <div className="gx-nodes">
        <span className="gx-node"><Ico name="agent" />Claude Code</span>
        <svg className="gx-wire gx-wire--right" viewBox="0 0 64 12" aria-hidden="true"><path d="M0 6H58 M53 1l6 5-6 5" /></svg>
        <span className="gx-node gx-node--on"><Ico name="agent" />Codex</span>
      </div>
      <div className="gx-card gx-list">
        <p className="gx-cap">넘길 내용</p>
        {rows.map(([t, d, on]) => (
          <div key={t} className={`gx-row gx-row--check${on ? '' : ' is-off'}`}>
            <span className="gx-box">{on && <Ico name="check" />}</span>
            <span><strong>{t}</strong><small>{d}</small></span>
          </div>
        ))}
        <p className="gx-safe"><Ico name="lock" />API 키, 토큰, 환경 변수 값은 넘기지 않아요</p>
      </div>
    </Panel>
  )
}

/* 02: 막히는 순간에 보이는 안내 */
export function GxUpgrade() {
  return (
    <Panel className="gx-upgrade" label="앱 목록의 잠긴 새 앱 자리와, 누르면 열리는 체험 한도 안내">
      <div className="gx-slots">
        <div className="gx-slot gx-slot--app"><span className="gx-slot__thumb" /><strong>모아헤어 예약</strong><small>미리보기 중</small></div>
        <div className="gx-slot gx-slot--locked"><Ico name="lock" /><small>Pro 에서 앱을 더 만들 수 있어요</small></div>
      </div>
      <div className="gx-card gx-limit">
        <p className="gx-limit__title"><Ico name="lock" />체험에서는 앱을 1개만 만들 수 있어요</p>
        <p className="gx-limit__body">지금 앱을 고치거나, Pro 로 바꾸면 앱을 제한 없이 만들 수 있어요.</p>
        <div className="gx-btns gx-btns--end">
          <span className="gx-btn">지금 앱 고치기</span>
          <span className="gx-btn gx-btn--on">Pro 로 바꾸기</span>
        </div>
      </div>
    </Panel>
  )
}

/* 03: 창 폭에 따라 바뀌는 작업 공간 */
export function GxPanels() {
  return (
    <Panel className="gx-panels" label="1440 창은 편집기와 미리보기 분할, 1280보다 좁으면 탭, 1024 코드 화면은 사이드바를 접는 규칙">
      {[
        { w: '1440', note: '분할 · 미리보기 400', cls: 'is-1440' },
        { w: '1280 미만', note: '나란히 대신 탭', cls: 'is-1280' },
        { w: '1024', note: '사이드바 접기', cls: 'is-1024' },
      ].map((s) => (
        <div key={s.w} className={`gx-win ${s.cls}`}>
          <div className="gx-win__bar"><i /><i /><i /><span className="gx-win__w">{s.w}</span></div>
          <div className="gx-win__body">
            <span className="gx-win__side" />
            <span className="gx-win__tabs"><b /><b /><b /></span>
            <span className="gx-win__editor"><em /><em /><em /><em /></span>
            <span className="gx-win__preview"><span /></span>
          </div>
          <p className="gx-win__note">{s.note}</p>
        </div>
      ))}
    </Panel>
  )
}

/* 결과: 같은 홈 구조에서 권한마다 달라지는 것 */
export function GxRoles() {
  const roles = [
    { name: 'Free', items: ['무료 체험 남은 기간', '앱 1개 · 잠긴 새 앱 자리'] },
    { name: 'Pro', items: ['방문 · 예약 · 스토어 출시', '공유 · 출시와 지식 메뉴'] },
    { name: 'Admin', items: ['실행 중 세션 · 승인 대기', '배포 · AI 사용량'] },
  ]
  return (
    <Panel className="gx-roles" label="하나의 홈 구조가 Free, Pro, Admin 권한에 따라 다른 카드와 메뉴를 보여 준다">
      <div className="gx-card gx-root"><Ico name="file" />같은 홈 구조</div>
      <svg className="gx-tree" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0V14 M16.6 14H83.4 M16.6 14V40 M50 14V40 M83.4 14V40" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="gx-roles__row">
        {roles.map((r) => (
          <div key={r.name} className="gx-card gx-role">
            <p className="gx-role__name"><Ico name="user" />{r.name}</p>
            {r.items.map((t) => <p key={t} className="gx-role__item">{t}</p>)}
          </div>
        ))}
      </div>
    </Panel>
  )
}

export const GRAPHICS = {
  unknown: GxUnknownChanges,
  approval: GxApprovalFlow,
  handoff: GxHandoff,
  upgrade: GxUpgrade,
  panels: GxPanels,
  roles: GxRoles,
} as const
export type GraphicKey = keyof typeof GRAPHICS
