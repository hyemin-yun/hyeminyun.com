import { Fragment, type JSX } from 'react'
import type { DiagramKey } from '../content/work'
export type { DiagramKey }

/* 케이스 도식. 연한 면 위에 노드와 연결선만으로 흐름을 보여 줘요.
   색은 케이스 색(--brand) 하나: 핵심 노드와 핵심 단계에만 써요.
   노드 글은 실제 화면, 결정 문장, 실제 문서(노션 표, 브랜드 가이드)에 있는 것만 썼어요. */

type Tone = 'start' | 'step' | 'key' | 'end' | 'muted'
type Node = { text: string; tone?: Tone; sub?: string }

function N({ n }: { n: Node }) {
  return (
    <span className={`dg-node dg-node--${n.tone ?? 'step'}`}>
      {n.text}
      {n.sub && <small>{n.sub}</small>}
    </span>
  )
}

/** 가지 n개로 갈라지는 선. 열 가운데에 맞춰요 */
function Lines({ n }: { n: number }) {
  const xs = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 300)
  const d = `M150 0V16 M${xs[0]} 16H${xs[n - 1]} ${xs.map((x) => `M${x} 16V40`).join(' ')}`
  return (
    <svg className="dg-branch__lines" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* ── 공용 틀 ── */

/* ════ Cocode IDE ════ */

/* 두 줄: 요청 → 보여 주기 → 고르기, 허용하면 아래로 → 반영 → 미리보기 */
const Approval = () => (
  <figure className="dg dg-approval" role="img" aria-label="말로 수정을 요청하면 바뀔 파일을 보여 주고, 허용 변경 보기 거절 중에 고르게 한 뒤, 허락받은 뒤에만 반영해 미리보기에서 확인하는 흐름">
    <p className="dg-cap">Process</p>
    <div className="dg-approval__grid">
      <N n={{ text: '말로 수정 요청', tone: 'start' }} />
      <span className="dg-edge" aria-hidden="true" />
      <N n={{ text: '바뀔 파일 보여 주기', tone: 'key' }} />
      <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">파일 3개 · +18 −2</span></span>
      <N n={{ text: '허용 · 변경 보기 · 거절', tone: 'key' }} />
      <span className="dg-approval__down" aria-hidden="true">
        <span className="dg-down" />
        <span className="dg-edge__chip">허용하면</span>
      </span>
      <span className="dg-approval__r2">
        <N n={{ text: '반영', tone: 'step' }} />
        <span className="dg-approval__tail">
          <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">바로</span></span>
          <N n={{ text: '미리보기에서 확인', tone: 'end' }} />
        </span>
      </span>
    </div>
  </figure>
)

/* 키트 04: 스킬이 레이어 이름으로 찾는 자리. 왼쪽 템플릿 위 자리, 오른쪽 같은 이름의 레이어 구조 */
const KIT_TREE: [string, number][] = [
  ['Android/Phone 9:16/Hero', 0],
  ['header', 1],
  ['headline', 2],
  ['subhead', 2],
  ['device', 1],
  ['Screen', 2],
  ['Logo', 1],
]
const KitNames = () => (
  <figure className="dg dg-kitnames" role="img" aria-label="스토어 스크린샷 템플릿의 자리와 레이어 이름. header 안에 headline과 subhead, device 안에 Screen, 그리고 Logo. 스킬은 이 이름으로 문구와 화면을 넣을 자리를 찾는다">
    <div className="kn-poster" aria-hidden="true">
      <div className="kn-zone kn-header">
        <span className="kn-tag">header</span>
        <div className="kn-zone kn-headline">
          <span className="kn-tag">headline</span>
          <p>Title</p>
        </div>
        <div className="kn-zone kn-subhead">
          <span className="kn-tag">subhead</span>
          <p>Sub text</p>
        </div>
      </div>
      <div className="kn-zone kn-device">
        <span className="kn-tag">device</span>
        <div className="kn-phone">
          <i className="kn-cam" />
          <div className="kn-zone kn-screen">
            <span className="kn-tag">Screen</span>
            <p>Screen<br />1080 × 2400</p>
          </div>
        </div>
      </div>
    </div>
    <div className="kn-tree">
      <p className="dg-cap">스킬이 찾는 이름</p>
      <ul>
        {KIT_TREE.map(([name, depth], i) => {
          // 레벨 L에 아래로 이어지는 형제가 있는지 (얕은 행을 만나기 전까지)
          const more = (L: number) => {
            for (const [, d] of KIT_TREE.slice(i + 1)) {
              if (d < L) return false
              if (d === L) return true
            }
            return false
          }
          return (
            <li key={name} className="kn-row" style={{ paddingLeft: depth * 32 }}>
              {Array.from({ length: depth }, (_, j) => j + 1).map((L) =>
                L === depth ? (
                  <span key={L} className={`kn-elbow${more(L) ? ' kn-elbow--more' : ''}`} style={{ left: (L - 1) * 32 + 14 }} />
                ) : more(L) ? (
                  <span key={L} className="kn-pipe" style={{ left: (L - 1) * 32 + 14 }} />
                ) : null,
              )}
              <span className={depth === 0 ? 'kn-root' : 'kn-name'}>{name}</span>
            </li>
          )
        })}
      </ul>
    </div>
  </figure>
)

/* 제너레이터 02: 보정 전·후 색 칩 */
function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <span className="dg-swatch">
      <i style={{ background: hex }} />
      <span>{name}</span>
      <small>{hex}</small>
    </span>
  )
}
const GenStatus = () => (
  <figure className="dg dg-swatches" role="img" aria-label="보정 전에는 브랜드 색 #1352AA와 정보 색 600 #006ED1의 색차가 15 미만이라 비슷하다. 보정 후에는 정보 색의 색상각을 20도 옮겨 #007CAC가 되고 색차는 15.6이 된다">
    <span className="dg-swatches__group">
      <span className="dg-cap">보정 전</span>
      <span className="dg-swatches__chips"><Swatch name="브랜드 색" hex="#1352AA" /><Swatch name="info 600" hex="#006ED1" /></span>
      <span className="dg-swatches__note">색차 15 미만</span>
    </span>
    <span className="dg-swatches__arrow" aria-hidden="true">→</span>
    <span className="dg-swatches__group">
      <span className="dg-cap">보정 후</span>
      <span className="dg-swatches__chips"><Swatch name="브랜드 색" hex="#1352AA" /><Swatch name="info 600" hex="#007CAC" /></span>
      <span className="dg-swatches__note">색상각 −20° · 색차 15.6</span>
    </span>
  </figure>
)

/* ════ CoUI ════ */

/* 원칙: 코드 한 곳의 값이 Figma 캔버스·웹·Flutter로 똑같이 나가고, 디자이너가 확인해 게시.
   박스 이름 대신 실제로 움직이는 값(예시: 버튼 반경 8)을 보여 줘요. */
function MiniBtn() {
  return <span className="dgx-btn">저장</span>
}

function CouiPipeline() {
  return (
    <figure className="dg dgx dgx-pipe" role="img" aria-label="예시로 버튼 반경 8을 이슈에 명세로 남기고, 코드에 머지하면 그 값으로 Figma 캔버스, 웹, Flutter 화면이 같은 모습으로 만들어진다. 디자이너가 세 화면을 대조해 확인한 뒤 라이브러리로 게시한다">
      <p className="dg-cap">Pipeline <span className="dgx-eg">예시: 버튼 반경 8</span></p>
      <div className="dgx-pipe__row">
        <div className="dgx-step">
          <div className="dgx-card dgx-issue">
            <p className="dgx-issue__head"><i aria-hidden="true" />이슈 · Button</p>
            <p className="dgx-issue__spec">반경 <b>8</b> · 높이 32</p>
          </div>
          <p className="dgx-step__label"><span>1</span>이슈에 명세</p>
        </div>
        <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">머지</span></span>
        <div className="dgx-step">
          <div className="dgx-card dgx-code">
            <code className="is-cm">// Button</code>
            <code><span className="dgx-code__k">radius</span>: <b>8</b>,</code>
          </div>
          <p className="dgx-step__label is-key"><span>2</span>코드 = 값의 기준</p>
        </div>
        <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">자동 생성</span></span>
        <div className="dgx-step">
          <div className="dgx-surfaces">
            {['Figma 캔버스', '웹', 'Flutter'].map((t) => (
              <div key={t} className="dgx-surface">
                <span className="dgx-surface__tag">{t}</span>
                <MiniBtn />
              </div>
            ))}
          </div>
          <p className="dgx-step__label"><span>3</span>세 화면이 같은지 대조</p>
        </div>
        <span className="dg-edge" aria-hidden="true" />
        <div className="dgx-step">
          <div className="dgx-done">
            <span className="dgx-check" aria-hidden="true">
              <svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3L15 6.5" /></svg>
            </span>
            <span className="dgx-pill">라이브러리 게시</span>
          </div>
          <p className="dgx-step__label is-key"><span>4</span>디자이너 확인 후 게시</p>
        </div>
      </div>
    </figure>
  )
}

/* 01: 다섯 조건 → 반영 / 미반영 */
function CouiGate() {
  const checks = ['코드 머지', 'Figma 캔버스 재생성', '웹과 Flutter 일치', '디자이너 확인', '라이브러리 게시']
  return (
    <figure className="dg dg-gate" role="img" aria-label="코드 머지, Figma 캔버스 재생성, 웹과 Flutter 일치, 디자이너 확인, 라이브러리 게시 다섯 가지가 모두 맞으면 반영이고 디자이너가 이슈를 닫는다. 하나라도 빠지면 미반영으로 이슈를 열어 둔다">
      <div className="dg-checks">
        <p className="dg-cap dg-cap--key">반영 조건 5</p>
        <ol>
          {checks.map((c, i) => <li key={c}><span>{i + 1}</span>{c}</li>)}
        </ol>
      </div>
      <Lines n={2} />
      <div className="dg-branch__cols" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="dg-branch__col">
          <span className="dg-edge__chip">모두 맞으면</span>
          <span className="dg-down" aria-hidden="true" />
          <N n={{ text: '반영', tone: 'key', sub: '디자이너가 이슈 닫기' }} />
        </div>
        <div className="dg-branch__col">
          <span className="dg-edge__chip">하나라도 빠지면</span>
          <span className="dg-down" aria-hidden="true" />
          <N n={{ text: '미반영', tone: 'muted', sub: '이슈를 열어 둠' }} />
        </div>
      </div>
    </figure>
  )
}

/* 03: 같은 규칙, 세 곳 + Figma 수정이 코드로 가는 길 */
function CouiRules() {
  return (
    <figure className="dg dg-rules3" role="img" aria-label="같은 규칙을 사람은 기여 가이드, 코드는 저장소 규칙, 에이전트는 AI 에이전트 스킬에서 본다. Figma에서 바뀐 값은 cc-coui-sync 스킬이 찾아 작업 이슈로 만들고 사람이 확인한 뒤 코드에 넣는다">
      <div className="dg-tree">
        <div className="dg-tree__top"><N n={{ text: '같은 규칙', tone: 'key' }} /></div>
        <Lines n={3} />
        <div className="dg-branch__cols">
          {[
            ['사람', '기여 가이드'],
            ['코드', '저장소 규칙'],
            ['에이전트', 'AI 에이전트 스킬'],
          ].map(([who, where]) => (
            <div key={who} className="dg-branch__col">
              <span className="dg-edge__chip">{who}</span>
              <span className="dg-down" aria-hidden="true" />
              <N n={{ text: where }} />
            </div>
          ))}
        </div>
      </div>
      <div className="dg-sub dgx dgx-sync">
        <p className="dg-cap">Figma에서 값을 고치면 <span className="dgx-eg">예시: 카드 반경 12 → 16</span></p>
        <div className="dgx-pipe__row">
          <div className="dgx-step">
            <div className="dgx-card dgx-figma">
              <span className="dgx-figma__shape" aria-hidden="true" />
              <span className="dgx-figma__val">반경 <s>12</s> <b>16</b></span>
            </div>
            <p className="dgx-step__label"><span>1</span>Figma에서 수정</p>
          </div>
          <span className="dg-edge dgx-edge--tall" aria-hidden="true">
            <span className="dgx-skill">cc-coui-sync<small>직접 만든 스킬이 차이를 찾음</small></span>
          </span>
          <div className="dgx-step">
            <div className="dgx-card dgx-issue">
              <p className="dgx-issue__head"><i aria-hidden="true" />이슈 · Figma와 코드가 다름</p>
              <p className="dgx-issue__spec">Card 반경 12 → <b>16</b></p>
            </div>
            <p className="dgx-step__label"><span>2</span>작업 이슈로 남김</p>
          </div>
          <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">사람 확인</span></span>
          <div className="dgx-step">
            <div className="dgx-card dgx-code dgx-diff">
              <code className="is-cm">// Card</code>
              <code className="is-del">− radius: 12,</code>
              <code className="is-add">+ radius: <b>16</b>,</code>
            </div>
            <p className="dgx-step__label is-key"><span>3</span>코드에 반영</p>
          </div>
        </div>
      </div>
    </figure>
  )
}

/* ════ Bottari FX ════ */

/* 기준: 거래의 불안한 순간마다 걱정과 행동 */
function BottariJourney() {
  const steps = [
    { stage: '상대 확인', worry: '믿을 수 있는 사람일까', act: '인증 배지', sub: '번호는 보이지 않음' },
    { stage: '대화', worry: '먼저 송금해 달라고 하면', act: '바로 경고', sub: '신고까지 한 흐름' },
    { stage: '장소 정하기', worry: '어디서 만나야 안전할까', act: '안전 장소 먼저', sub: '지구대 · CCTV' },
    { stage: '만나서 거래', worry: '위조지폐면 어떡하지', act: '위조지폐 확인', sub: '의심되면 거래 멈춤' },
    { stage: '거래 후', worry: '다음 사람은 어떻게 알까', act: '키워드 후기', sub: '상대 프로필에 쌓임' },
  ]
  return (
    <figure className="dg dg-journey" role="img" aria-label={steps.map((s) => `${s.stage}: ${s.worry}, ${s.act}`).join('. ')}>
      <p className="dg-cap">거래 흐름</p>
      <ol className="dg-journey__track">
        {steps.map((s, i) => (
          <li key={s.stage}>
            <p className="dg-journey__stage"><span>{i + 1}</span>{s.stage}</p>
            <p className="dg-journey__worry">{s.worry}</p>
            <span className="dg-down" aria-hidden="true" />
            <N n={{ text: s.act, sub: s.sub, tone: 'key' }} />
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** 뿌리 하나에서 n갈래 */
function Branch({ aria, root, branches }: { aria: string; root: Node; branches: { when: string; node: Node }[] }) {
  return (
    <figure className="dg dg-branch" role="img" aria-label={aria}>
      <N n={root} />
      <Lines n={branches.length} />
      <div className="dg-branch__cols" style={{ gridTemplateColumns: `repeat(${branches.length}, 1fr)` }}>
        {branches.map((b) => (
          <div key={b.when} className="dg-branch__col">
            <span className="dg-edge__chip">{b.when}</span>
            <span className="dg-down" aria-hidden="true" />
            <N n={b.node} />
          </div>
        ))}
      </div>
    </figure>
  )
}

/* ════ Store Operations Flow ════ */

/* 상품 하나를 처리하는 단계: 기존 6 → 새 3 */
function ErpSteps() {
  const old = ['상품명 검색', '상품 선택', '상품 상세', '입고', '뒤로', '폐기']
  // 새 흐름은 기존 단계 위치에 맞춰 놓는다: 상품 상세는 위아래로, 입고·폐기·수정은 기존 마지막 세 칸을 덮는다
  const next = [
    { text: '바코드 스캔', col: '1 / 2' },
    { edge: true, col: '2 / 5' },
    { text: '상품 상세', col: '5 / 6' },
    { edge: true, col: '6 / 7' },
    { text: '입고 · 폐기 · 수정', col: '7 / 12' },
  ]
  return (
    <figure className="dg dg-steps" role="img" aria-label="기존에는 상품명 검색, 상품 선택, 상품 상세, 입고, 뒤로, 폐기 6단계. 새 흐름은 바코드 스캔, 상품 상세, 입고 폐기 수정 3단계">
      <div className="dg-steps__grid">
        <p className="dg-cap dg-steps__cap" style={{ gridRow: 1 }}>기존 {old.length}단계</p>
        {old.map((t, i) => (
          <Fragment key={t}>
            {i > 0 && <span className="dg-edge" aria-hidden="true" style={{ gridRow: 2, gridColumn: `${i * 2} / ${i * 2 + 1}` }} />}
            <div className="dg-steps__cell" style={{ gridRow: 2, gridColumn: `${i * 2 + 1} / ${i * 2 + 2}` }}><N n={{ text: t, tone: 'start' }} /></div>
          </Fragment>
        ))}
        <p className="dg-cap dg-cap--key dg-steps__cap" style={{ gridRow: 3 }}>새 흐름 3단계</p>
        {next.map((x, i) => x.edge
          ? <span key={i} className="dg-edge" aria-hidden="true" style={{ gridRow: 4, gridColumn: x.col }} />
          : <div key={i} className="dg-steps__cell" style={{ gridRow: 4, gridColumn: x.col }}><N n={{ text: x.text!, tone: 'key' }} /></div>)}
      </div>
    </figure>
  )
}

/* ════ Notification Rules ════ */

const NorricPriority = () => (
  <Branch
    aria="생길 수 있는 협업 이벤트 10가지를 사용자가 행동해야 하면 Action P1, 단순 정보면 System P2, 진행 관리면 Workflow P3로 나눴다"
    root={{ text: '협업 이벤트 10가지', tone: 'start' }}
    branches={[
      { when: '행동해야 함', node: { text: 'Action · P1', tone: 'key' } },
      { when: '단순 정보', node: { text: 'System · P2' } },
      { when: '진행 관리', node: { text: 'Workflow · P3' } },
    ]}
  />
)

/* 노릭 02: 같은 댓글 하나, 전에는 참여자 모두 / 바꾼 뒤에는 다음 행동이 필요한 사람만 (인원은 예시) */
const PEOPLE = ['A', 'B', 'C', 'D', 'E', 'F']
const AFTER: Record<string, string> = { B: '담당자', D: '멘션된 사람', F: '스레드 참여자' }
function People({ who }: { who: 'all' | 'some' }) {
  return (
    <ul className="nr-people">
      {PEOPLE.map((p) => {
        const on = who === 'all' || p in AFTER
        return (
          <li key={p} className={on ? 'is-on' : ''}>
            <span className="nr-avatar">{p}{on && <i className="nr-bell" />}</span>
            {who === 'some' && on && <span className="nr-role">{AFTER[p]}</span>}
          </li>
        )
      })}
    </ul>
  )
}
const NorricRecipient = () => (
  <figure className="dg dg-recipients" role="img" aria-label="같은 댓글 하나에 대해, 처음에는 프로젝트 참여자 모두가 알림을 받았고, 바꾼 뒤에는 담당자, 멘션된 사람, 스레드 참여자처럼 다음 행동이 필요한 사람만 받는다. 인원은 예시">
    <div className="nr-col">
      <p className="dg-cap">처음 생각</p>
      <span className="nr-event">새 댓글</span>
      <span className="nr-fan" aria-hidden="true" />
      <People who="all" />
      <p className="nr-note">프로젝트 참여자 모두에게 알림</p>
    </div>
    <span className="dg-swatches__arrow" aria-hidden="true">→</span>
    <div className="nr-col">
      <p className="dg-cap dg-cap--key">바꾼 규칙</p>
      <span className="nr-event">새 댓글</span>
      <span className="nr-fan" aria-hidden="true" />
      <People who="some" />
      <p className="nr-note">다음 행동이 필요한 사람에게만</p>
    </div>
  </figure>
)

export const DIAGRAMS = {
  approval: Approval,
  'gen-status': GenStatus,
  'kit-names': KitNames,
  'coui-pipeline': CouiPipeline,
  'coui-gate': CouiGate,
  'coui-rules': CouiRules,
  'bottari-journey': BottariJourney,
  'erp-steps': ErpSteps,
  'norric-priority': NorricPriority,
  'norric-recipient': NorricRecipient,
} satisfies Record<DiagramKey, () => JSX.Element>

export function Diagram({ k }: { k: DiagramKey }) {
  const C = DIAGRAMS[k]
  return <C />
}
