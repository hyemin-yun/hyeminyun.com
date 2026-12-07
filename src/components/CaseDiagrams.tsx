import { Fragment } from 'react'

/* 케이스 도식. 연한 면 위에 노드와 연결선만으로 흐름을 보여 줘요.
   색은 케이스 색(--brand) 하나: 핵심 노드와 핵심 단계에만 써요.
   노드 글은 실제 IDE 화면과 결정 문장에 있는 것만 썼어요. */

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

/** 세로 흐름 한 줄 (Before / After 열) */
function Column({ head, nodes, keyed }: { head: string; nodes: Node[]; keyed?: boolean }) {
  return (
    <div className={`dg-col${keyed ? ' dg-col--key' : ''}`}>
      <p className="dg-col__head">{head}</p>
      {nodes.map((n, i) => (
        <Fragment key={n.text}>
          {i > 0 && <span className="dg-down" aria-hidden="true" />}
          <N n={n} />
        </Fragment>
      ))}
    </div>
  )
}

/* 기준: 요청부터 반영까지 (프로세스 다이어그램) */
function Approval() {
  const row: [Node, string?][] = [
    [{ text: '말로 수정 요청', tone: 'start' }, ''],
    [{ text: '바뀔 파일 보여 주기', tone: 'key' }, '파일 3개 · +18 −2'],
    [{ text: '허용 · 변경 보기 · 거절', tone: 'key' }, '허용하면'],
    [{ text: '반영', tone: 'step' }, '바로'],
    [{ text: '미리보기에서 확인', tone: 'end' }],
  ]
  const Row = ({ items }: { items: [Node, string?][] }) => (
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
  )
  return (
    <figure className="dg dg-process" role="img" aria-label="말로 수정을 요청하면 바뀔 파일을 보여 주고, 허용 변경 보기 거절 중에 고르게 한 뒤, 허락받은 뒤에만 반영해 미리보기에서 확인하는 흐름">
      <p className="dg-cap">Process</p>
      <Row items={row} />
    </figure>
  )
}

/* 01: 자동으로 넘기면 vs Cocode IDE (Before / After) */
function Handoff() {
  return (
    <figure className="dg dg-compare" role="img" aria-label="사용 한도나 오류로 다른 에이전트로 자동으로 넘어가면 누가 고치는지 알 수 없다. Cocode IDE는 받을 에이전트와 넘길 내용을 고르게 하고 비밀값은 빼고, 이어받은 에이전트가 이해한 내용을 먼저 확인받는다">
      <Column
        head="자동으로 넘어가면"
        nodes={[
          { text: '사용 한도 · 오류', tone: 'start' },
          { text: '다른 에이전트로 자동 전환', tone: 'step' },
          { text: '지금 누가 고치는지 모름', tone: 'muted' },
        ]}
      />
      <span className="dg-divider" aria-hidden="true" />
      <Column
        keyed
        head="Cocode IDE"
        nodes={[
          { text: '사용 한도 · 오류', tone: 'start' },
          { text: '받을 에이전트 고르기', tone: 'key' },
          { text: '넘길 내용 확인', tone: 'key', sub: '목표 · 한 일 · 남은 일 · 지킬 규칙' },
          { text: 'API 키 · 토큰 · 환경 변수 값은 빼기', tone: 'step' },
          { text: '이해한 내용부터 확인받기', tone: 'key', sub: '끝난 것 · 남은 것 · 지킬 것' },
          { text: '이어서 작업', tone: 'end' },
        ]}
      />
    </figure>
  )
}

/* 02: 안내 구성 + 숨김 / 필요한 순간 (구성 카드와 변경 카드) */
function Upgrade() {
  return (
    <figure className="dg dg-change" role="img" aria-label="업그레이드 안내는 잠금 표시, 이유, 다음 행동으로 구성한다. 쓸 수 없는 기능은 메뉴에서 숨기고, 앱 목록, 공유, 체험 한도처럼 필요한 순간에만 안내한다">
      <div className="dg-panel">
        <p className="dg-cap dg-cap--key">안내 구성</p>
        <ol className="dg-parts">
          <li><span>1</span><strong>잠금 표시</strong><small>쓸 수 없다는 것</small></li>
          <li><span>2</span><strong>이유</strong><small>왜 막혔는지</small></li>
          <li><span>3</span><strong>다음 행동</strong><small>지금 앱 고치기 · Pro 로 바꾸기</small></li>
        </ol>
      </div>
      <div className="dg-split">
        <div>
          <p className="dg-cap">메뉴</p>
          <div className="dg-card dg-card--muted"><strong>쓸 수 없는 기능은 숨김</strong><small>메뉴를 눌렀다가 막히지 않게</small></div>
        </div>
        <div>
          <p className="dg-cap dg-cap--key">필요한 순간</p>
          <div className="dg-card"><span className="dg-where">앱 목록</span>Pro 에서 앱을 더 만들 수 있어요</div>
          <div className="dg-card"><span className="dg-where">공유</span>Pro 에서 열리는 공유</div>
          <div className="dg-card"><span className="dg-where">한도</span>체험에서는 앱을 1개만 만들 수 있어요</div>
        </div>
      </div>
    </figure>
  )
}

/* 03: 창 너비 → 세 갈래 규칙 (분기 다이어그램) */
function Panels() {
  const branches = [
    { when: '1280 이상', then: '편집기와 미리보기 나란히', note: '1440 분할 · 미리보기 400' },
    { when: '1280 미만', then: '나란히 대신 탭', note: '대화 · 코드 · 미리보기', key: true },
    { when: '1024 코드 화면', then: '사이드바 접기', note: '편집기는 전체 폭', key: true },
  ]
  return (
    <figure className="dg dg-branch" role="img" aria-label="창 너비가 1280 이상이면 편집기와 미리보기를 나란히, 1280 미만이면 탭으로, 1024 코드 화면에서는 사이드바를 접는다. 편집기와 대화는 최소 560px, 창은 최소 1024 곱하기 700">
      <div className="dg-branch__root"><N n={{ text: '창 너비', tone: 'start' }} /></div>
      <svg className="dg-branch__lines" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M150 0V16 M50 16H250 M50 16V40 M150 16V40 M250 16V40" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="dg-branch__cols">
        {branches.map((b) => (
          <div key={b.when} className="dg-branch__col">
            <span className="dg-edge__chip">{b.when}</span>
            <span className="dg-down" aria-hidden="true" />
            <N n={{ text: b.then, tone: b.key ? 'key' : 'step', sub: b.note }} />
          </div>
        ))}
      </div>
      <p className="dg-rules">
        <span>편집기 · 대화 최소 560px</span>
        <span>창 최소 1024×700</span>
      </p>
    </figure>
  )
}

/* 결과: 같은 홈 → 세 권한 (유저 플로우 트리) */
function Roles() {
  const groups = [
    { name: 'Free', items: ['무료 체험 남은 기간', '앱 1개 · 잠긴 새 앱 자리', 'Pro 로 바꾸기'] },
    { name: 'Pro', items: ['방문 · 예약 · 앱 상태 카드', '스토어 출시', '공유 · 출시', '지식'] },
    { name: 'Admin', items: ['실행 중 세션', '승인 대기', '배포', 'AI 사용량'] },
  ]
  return (
    <figure className="dg dg-tree" role="img" aria-label="하나의 홈 구조에서 Free는 체험 기간과 잠긴 앱 자리, Pro는 방문 예약 카드와 스토어 출시 공유 지식, Admin은 실행 중 세션 승인 대기 배포 AI 사용량을 보여 준다">
      <div className="dg-tree__top">
        <N n={{ text: '앱 열기', tone: 'start' }} />
        <span className="dg-edge" aria-hidden="true" />
        <N n={{ text: '같은 홈 구조', tone: 'key' }} />
      </div>
      <svg className="dg-branch__lines" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M150 0V16 M50 16H250 M50 16V40 M150 16V40 M250 16V40" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="dg-branch__cols">
        {groups.map((g) => (
          <div key={g.name} className="dg-group">
            <p className="dg-group__name">{g.name}</p>
            {g.items.map((t) => <span key={t} className="dg-leaf">{t}</span>)}
          </div>
        ))}
      </div>
    </figure>
  )
}

export const DIAGRAMS = { approval: Approval, handoff: Handoff, upgrade: Upgrade, panels: Panels, roles: Roles } as const
export type DiagramKey = keyof typeof DIAGRAMS

export function Diagram({ k }: { k: DiagramKey }) {
  const C = DIAGRAMS[k]
  return <C />
}
