import { Fragment } from 'react'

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

/** 가로 한 줄 프로세스. edge는 다음 노드로 가는 선 위 칩 */
function Process({ label, aria, items }: { label: string; aria: string; items: [Node, string?][] }) {
  return (
    <figure className="dg dg-process" role="img" aria-label={aria}>
      <p className="dg-cap">{label}</p>
      <div className="dg-row">
        {items.map(([n, edge]) => (
          <Fragment key={n.text}>
            <N n={n} />
            {edge !== undefined && (
              <span className="dg-edge" aria-hidden="true">
                {edge && <span className="dg-edge__chip">{edge}</span>}
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </figure>
  )
}

/* ════ Cocode IDE ════ */

const Approval = () => (
  <Process
    label="Process"
    aria="말로 수정을 요청하면 바뀔 파일을 보여 주고, 허용 변경 보기 거절 중에 고르게 한 뒤, 허락받은 뒤에만 반영해 미리보기에서 확인하는 흐름"
    items={[
      [{ text: '말로 수정 요청', tone: 'start' }, ''],
      [{ text: '바뀔 파일 보여 주기', tone: 'key' }, '파일 3개 · +18 −2'],
      [{ text: '허용 · 변경 보기 · 거절', tone: 'key' }, '허용하면'],
      [{ text: '반영', tone: 'step' }, '바로'],
      [{ text: '미리보기에서 확인', tone: 'end' }],
    ]}
  />
)

/* ════ CoUI ════ */

const CouiPipeline = () => (
  <Process
    label="Pipeline"
    aria="디자인 결정을 이슈에 명세로 남기고, 코드에 머지하면 Figma 캔버스가 코드에서 다시 만들어지고, 디자이너가 확인한 뒤 라이브러리로 게시하는 흐름"
    items={[
      [{ text: '이슈에 명세', tone: 'start' }, ''],
      [{ text: '코드 머지', tone: 'key', sub: '값의 기준' }, '자동 생성'],
      [{ text: 'Figma 캔버스', tone: 'step' }, '웹 · Flutter 대조'],
      [{ text: '디자이너 확인', tone: 'key' }, ''],
      [{ text: '라이브러리 게시', tone: 'end' }],
    ]}
  />
)

/* 01: 다섯 조건 → 반영 / 미리보기 */
function CouiGate() {
  const checks = ['코드 머지', 'Figma 캔버스 재생성', '웹과 Flutter 일치', '디자이너 확인', '라이브러리 게시']
  return (
    <figure className="dg dg-gate" role="img" aria-label="코드 머지, Figma 캔버스 재생성, 웹과 Flutter 일치, 디자이너 확인, 라이브러리 게시 다섯 가지가 모두 맞으면 반영이고 디자이너가 이슈를 닫는다. 하나라도 빠지면 미리보기로 둔다">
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
          <N n={{ text: '미리보기', tone: 'muted', sub: '반영이 아님' }} />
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
      <div className="dg-sub">
        <p className="dg-cap">Figma에서 값을 고치면</p>
        <div className="dg-row">
          <N n={{ text: 'Figma 수정', tone: 'start' }} />
          <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">찾기</span></span>
          <N n={{ text: 'cc-coui-sync', tone: 'key', sub: '직접 만든 스킬' }} />
          <span className="dg-edge" aria-hidden="true" />
          <N n={{ text: '작업 이슈' }} />
          <span className="dg-edge" aria-hidden="true"><span className="dg-edge__chip">사람 확인</span></span>
          <N n={{ text: '코드에 반영', tone: 'end' }} />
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

export const DIAGRAMS = {
  approval: Approval,
  'coui-pipeline': CouiPipeline,
  'coui-gate': CouiGate,
  'coui-rules': CouiRules,
  'bottari-journey': BottariJourney,
} as const
export type DiagramKey = keyof typeof DIAGRAMS

export function Diagram({ k }: { k: DiagramKey }) {
  const C = DIAGRAMS[k]
  return <C />
}
