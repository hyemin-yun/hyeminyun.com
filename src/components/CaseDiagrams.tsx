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

/** 세로 흐름 한 줄 (Before / After 열) */
function Column({ head, nodes, keyed }: { head?: string; nodes: Node[]; keyed?: boolean }) {
  return (
    <div className={`dg-col${keyed ? ' dg-col--key' : ''}`}>
      {head && <p className="dg-col__head">{head}</p>}
      {nodes.map((n, i) => (
        <Fragment key={n.text}>
          {i > 0 && <span className="dg-down" aria-hidden="true" />}
          <N n={n} />
        </Fragment>
      ))}
    </div>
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

function Compare({ aria, left, right }: { aria: string; left: { head: string; nodes: Node[] }; right: { head: string; nodes: Node[] } }) {
  return (
    <figure className="dg dg-compare" role="img" aria-label={aria}>
      <Column head={left.head} nodes={left.nodes} />
      <span className="dg-divider" aria-hidden="true" />
      <Column keyed head={right.head} nodes={right.nodes} />
    </figure>
  )
}

function Branch({ aria, root, branches, rules }: { aria: string; root: Node; branches: { when: string; node: Node }[]; rules?: string[] }) {
  return (
    <figure className="dg dg-branch" role="img" aria-label={aria}>
      <div className="dg-branch__root"><N n={root} /></div>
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
      {rules && (
        <p className="dg-rules">
          {rules.map((r) => <span key={r}>{r}</span>)}
        </p>
      )}
    </figure>
  )
}

function Tree({ aria, top, groups }: { aria: string; top: Node[]; groups: { name: string; items: string[]; dark?: boolean }[] }) {
  return (
    <figure className="dg dg-tree" role="img" aria-label={aria}>
      <div className="dg-tree__top">
        {top.map((n, i) => (
          <Fragment key={n.text}>
            {i > 0 && <span className="dg-edge" aria-hidden="true" />}
            <N n={n} />
          </Fragment>
        ))}
      </div>
      <Lines n={groups.length} />
      <div className="dg-branch__cols" style={{ gridTemplateColumns: `repeat(${groups.length}, 1fr)` }}>
        {groups.map((g) => (
          <div key={g.name} className="dg-group">
            <p className={`dg-group__name${g.dark ? ' dg-group__name--dark' : ''}`}>{g.name}</p>
            {g.items.map((t) => <span key={t} className="dg-leaf">{t}</span>)}
          </div>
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

const Handoff = () => (
  <Compare
    aria="사용 한도나 오류로 다른 에이전트로 자동으로 넘어가면 누가 고치는지 알 수 없다. Cocode IDE는 받을 에이전트와 넘길 내용을 고르게 하고 비밀값은 빼고, 이어받은 에이전트가 이해한 내용을 먼저 확인받는다"
    left={{
      head: '자동으로 넘어가면',
      nodes: [
        { text: '사용 한도 · 오류', tone: 'start' },
        { text: '다른 에이전트로 자동 전환', tone: 'step' },
        { text: '지금 누가 고치는지 모름', tone: 'muted' },
      ],
    }}
    right={{
      head: 'Cocode IDE',
      nodes: [
        { text: '사용 한도 · 오류', tone: 'start' },
        { text: '받을 에이전트 고르기', tone: 'key' },
        { text: '넘길 내용 확인', tone: 'key', sub: '목표 · 한 일 · 남은 일 · 지킬 규칙' },
        { text: 'API 키 · 토큰 · 환경 변수 값은 빼기', tone: 'step' },
        { text: '이해한 내용부터 확인받기', tone: 'key', sub: '끝난 것 · 남은 것 · 지킬 것' },
        { text: '이어서 작업', tone: 'end' },
      ],
    }}
  />
)

/* 안내 구성 + 숨김 / 필요한 순간 (구성 카드와 변경 카드) */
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

const Panels = () => (
  <Branch
    aria="창 너비가 1280 이상이면 편집기와 미리보기를 나란히, 1280 미만이면 탭으로, 1024 코드 화면에서는 사이드바를 접는다. 편집기와 대화는 최소 560px, 창은 최소 1024 곱하기 700"
    root={{ text: '창 너비', tone: 'start' }}
    branches={[
      { when: '1280 이상', node: { text: '편집기와 미리보기 나란히', sub: '1440 분할 · 미리보기 400' } },
      { when: '1280 미만', node: { text: '나란히 대신 탭', sub: '대화 · 코드 · 미리보기', tone: 'key' } },
      { when: '1024 코드 화면', node: { text: '사이드바 접기', sub: '편집기는 전체 폭', tone: 'key' } },
    ]}
    rules={['편집기 · 대화 최소 560px', '창 최소 1024×700']}
  />
)

const Roles = () => (
  <Tree
    aria="하나의 홈 구조에서 Free는 체험 기간과 잠긴 앱 자리, Pro는 방문 예약 카드와 스토어 출시 공유 지식, Admin은 실행 중 세션 승인 대기 배포 AI 사용량을 보여 준다"
    top={[{ text: '앱 열기', tone: 'start' }, { text: '같은 홈 구조', tone: 'key' }]}
    groups={[
      { name: 'Free', dark: true, items: ['무료 체험 남은 기간', '앱 1개 · 잠긴 새 앱 자리', 'Pro 로 바꾸기'] },
      { name: 'Pro', items: ['방문 · 예약 · 앱 상태 카드', '스토어 출시', '공유 · 출시', '지식'] },
      { name: 'Admin', items: ['실행 중 세션', '승인 대기', '배포', 'AI 사용량'] },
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

/* 02: 노션 진행 순서 표의 0~6단계 */
function CouiOrder() {
  const stages = [
    { n: '0', name: '시험 운영', count: 1, note: 'EmptyState', key: true },
    { n: '1', name: '부품', count: 21, note: 'Icon · Skeleton 등 21개', key: true },
    { n: '2', name: '입력 나머지', count: 23 },
    { n: '3', name: '메뉴 · 내비게이션', count: 16 },
    { n: '4', name: '오버레이', count: 7 },
    { n: '5', name: '표시 · 컨테이너', count: 27 },
    { n: '6', name: '레이아웃 · 창', count: 14 },
  ]
  return (
    <figure className="dg dg-order" role="img" aria-label="0 시험 운영 EmptyState 1개, 1 부품 21개, 2 입력 나머지 23개, 3 메뉴 내비게이션 16개, 4 오버레이 7개, 5 표시 컨테이너 27개, 6 레이아웃 창 14개 순서로 바꿨다. Icon은 60개, Skeleton은 16개 컴포넌트 안에 쓰인다">
      <p className="dg-cap">진행 순서</p>
      <ol className="dg-order__track">
        {stages.map((s) => (
          <li key={s.n} className={s.key ? 'is-key' : ''}>
            <span className="dg-order__n">{s.n}</span>
            <strong>{s.name}</strong>
            <small>{s.note ?? `${s.count}개`}</small>
          </li>
        ))}
      </ol>
      <p className="dg-rules">
        <span>Icon → 컴포넌트 60개 안에</span>
        <span>Skeleton → 컴포넌트 16개 안에</span>
      </p>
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

const CouiContrast = () => (
  <Compare
    aria="눈으로 밝기를 맞추면 같은 단계라도 색마다 대비가 달라 초록 글자가 읽기 어렵다. 목표 대비 값에서 밝기를 거꾸로 계산하면 같은 단계는 어떤 색이든 흰 바탕 대비가 같다"
    left={{
      head: '눈으로 밝기 맞춤',
      nodes: [
        { text: '단계마다 밝기를 눈으로', tone: 'start' },
        { text: '같은 단계, 색마다 다른 대비', tone: 'step' },
        { text: '초록 글자가 읽기 어려움', tone: 'muted' },
      ],
    }}
    right={{
      head: '대비에서 거꾸로 계산',
      nodes: [
        { text: '목표 대비 값', tone: 'start' },
        { text: '밝기를 거꾸로 계산', tone: 'key', sub: '상태색 10단계' },
        { text: '같은 단계 = 같은 흰 바탕 대비', tone: 'key' },
        { text: '브랜드 색 하나로 팔레트 생성', tone: 'end', sub: '브랜드 컬러 제너레이터' },
      ],
    }}
  />
)

const CouiModes = () => (
  <Tree
    aria="같은 색 규칙을 Light, Dark, 고대비 Light, 고대비 Dark 네 모드에 적용했고, 네 모드 모두 새로 생긴 접근성 기준 미달 색 대비가 0이다"
    top={[{ text: '같은 색 규칙', tone: 'key' }]}
    groups={[
      { name: 'Light', dark: true, items: ['새 대비 미달 0'] },
      { name: 'Dark', dark: true, items: ['새 대비 미달 0'] },
      { name: '고대비 Light', items: ['새 대비 미달 0'] },
      { name: '고대비 Dark', items: ['새 대비 미달 0'] },
    ]}
  />
)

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

const BottariPlace = () => (
  <Process
    label="만날 장소 정하기"
    aria="지도에서 지구대나 CCTV가 있는 안전 장소를 먼저 표시하고, 장소를 보낼 때도 안전 장소를 먼저 추천하며, 대화에 보낸 장소는 CCTV 여부와 거리를 카드로 보여 준다"
    items={[
      [{ text: '지도', tone: 'start' }, '먼저 표시'],
      [{ text: '안전 장소', tone: 'key', sub: '지구대 · CCTV' }, ''],
      [{ text: '어디서 만날까요', tone: 'step', sub: '추천 장소 먼저' }, '보내기'],
      [{ text: '대화 속 장소 카드', tone: 'key', sub: 'CCTV 여부 · 거리' }, ''],
      [{ text: '만나기', tone: 'end' }],
    ]}
  />
)

const BottariRisk = () => (
  <Branch
    aria="대화 중에는 대화방 위에 계좌 이체 요구는 사기일 수 있다는 안내를 두고, 위험한 메시지에는 바로 경고를 띄우고, 만나기 전에는 위조지폐 확인 방법을, 문제가 생기면 신고 화면을 보여 준다"
    root={{ text: '대화방', tone: 'start' }}
    branches={[
      { when: '항상', node: { text: '대화방 위 안내', sub: '계좌 이체 요구는 사기일 수 있음' } },
      { when: '위험한 메시지', node: { text: '바로 경고', sub: '주의가 필요한 메시지', tone: 'key' } },
      { when: '만나기 전', node: { text: '위조지폐 확인', sub: '의심되면 거래 멈춤' } },
      { when: '문제가 생기면', node: { text: '신고하기', sub: '더 이상 매칭되지 않음', tone: 'key' } },
    ]}
  />
)

const BottariTrust = () => (
  <figure className="dg" role="img" aria-label="환전 등록이나 채팅 전에 한 번만 본인인증을 받고, 상대에게는 번호 대신 인증 배지만 보여 준다. 거래가 끝나면 키워드로 후기를 남기고 후기가 상대 프로필에 쌓인다">
    <p className="dg-cap">신뢰가 쌓이는 순서</p>
    <Column
      nodes={[
        { text: '환전 등록 · 채팅 전', tone: 'start' },
        { text: '본인인증 한 번', tone: 'step' },
        { text: '상대에게는 인증 배지만', tone: 'key', sub: '번호는 보이지 않음' },
        { text: '거래 후 키워드 후기', tone: 'key', sub: '좋았던 점 고르기' },
        { text: '상대 프로필에 쌓임', tone: 'end' },
      ]}
    />
  </figure>
)

const BottariBrand = () => (
  <Branch
    aria="Bottari Purple 564DEA는 흰 배경 대비 5.8대1이라 심볼과 FX에 쓰고, 검은 배경에서는 3.6대1이라 흰 로고를 쓰며, 짙은 보라 배경에서는 흰 로고가 9.1대1이다. 보라는 심볼, FX, 강조에만 쓰고 블랙은 Bottari 글자와 본문에 쓴다"
    root={{ text: 'Bottari Purple', sub: '#564DEA', tone: 'key' }}
    branches={[
      { when: '흰 배경 · 5.8:1', node: { text: '보라 심볼 · FX', tone: 'key' } },
      { when: '검은 배경 · 3.6:1', node: { text: '흰 로고', tone: 'step' } },
      { when: '짙은 보라 배경 · 9.1:1', node: { text: '흰 로고', sub: '#3E37A8', tone: 'step' } },
    ]}
    rules={['보라는 심볼 · FX · 강조에만', '블랙은 Bottari 글자와 본문', '앱 · 콘솔 · 네 가지 화면 모드']}
  />
)

const BottariMap = () => (
  <Tree
    aria="하나의 브랜드 규칙으로 모바일 앱과 운영 콘솔을 만들었다. 앱은 홈과 환전 등록, 지도와 만날 장소, 대화와 위험 안내, 본인인증과 후기, 신고하기. 콘솔은 대시보드, 환전글 관리, 한도 초과 의심 글, 처리 대기 신고"
    top={[{ text: 'Bottari FX 브랜드', tone: 'start' }, { text: '화면 106개', tone: 'key' }]}
    groups={[
      { name: '모바일 앱', items: ['홈 · 환전 등록', '지도 · 만날 장소', '대화 · 위험 안내', '본인인증 · 후기', '신고하기'] },
      { name: '운영 콘솔', dark: true, items: ['대시보드', '환전글 관리', '한도 초과 의심 글', '처리 대기 신고'] },
    ]}
  />
)

export const DIAGRAMS = {
  approval: Approval,
  handoff: Handoff,
  upgrade: Upgrade,
  panels: Panels,
  roles: Roles,
  'coui-pipeline': CouiPipeline,
  'coui-gate': CouiGate,
  'coui-order': CouiOrder,
  'coui-rules': CouiRules,
  'coui-contrast': CouiContrast,
  'coui-modes': CouiModes,
  'bottari-journey': BottariJourney,
  'bottari-place': BottariPlace,
  'bottari-risk': BottariRisk,
  'bottari-trust': BottariTrust,
  'bottari-brand': BottariBrand,
  'bottari-map': BottariMap,
} as const
export type DiagramKey = keyof typeof DIAGRAMS

export function Diagram({ k }: { k: DiagramKey }) {
  const C = DIAGRAMS[k]
  return <C />
}
