import { useState } from 'react'

const RULES = [
  { name: '질문 배정', level: 0, when: '질문이 나에게 배정됨', who: '배정된 사람' },
  { name: '배정 해제', level: 0, when: '맡던 질문의 배정이 풀림', who: '이전 담당자' },
  { name: '새 댓글', level: 0, when: '질문에 댓글이 달림', who: '질문 담당자' },
  { name: '새 제안', level: 0, when: '질문에 제안이 올라옴', who: '질문 담당자' },
  { name: '멘션', level: 0, when: '댓글에서 나를 언급함', who: '언급된 사람' },
  { name: '답글', level: 0, when: '참여한 스레드에 답글이 달림', who: '스레드 참여자' },
  { name: '문서 읽기 완료', level: 1, when: '프로젝트 문서를 다 읽어 옴', who: '프로젝트를 만든 사람' },
  { name: '분석 완료', level: 1, when: '프로젝트 분석이 끝남', who: '프로젝트를 만든 사람' },
  { name: '마감 임박', level: 2, when: '프로젝트 마감일이 다가옴', who: '담당 질문이 있는 사람' },
  { name: '상태 변경', level: 2, when: '질문의 진행 상태가 바뀜', who: '질문 담당자' },
]
const LEVELS = [
  { code: 'P1', name: 'Action', note: '사용자가 행동해야 함' },
  { code: 'P2', name: 'System', note: '단순 정보' },
  { code: 'P3', name: 'Workflow', note: '진행 관리' },
]

/* 알림을 고르면 우선순위와 받는 사람이 바로 보여요 */
export function NotificationRules() {
  const [i, setI] = useState(2)
  const r = RULES[i]
  return (
    <div className="oh-noti">
      <p className="oh-noti__q">어떤 알림인가요?</p>
      <div className="oh-chips" role="group" aria-label="알림 고르기">
        {RULES.map((x, k) => (
          <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.name}</button>
        ))}
      </div>
      <ol className="oh-noti__levels">
        {LEVELS.map((l, k) => (
          <li key={l.code} className={k === r.level ? 'is-on' : ''}>
            <b>{l.code}</b><span>{l.name}</span><em>{l.note}</em>
          </li>
        ))}
      </ol>
      <dl aria-live="polite">
        <div><dt>언제</dt><dd>{r.when}</dd></div>
        <div><dt>받는 사람</dt><dd>{r.who}</dd></div>
      </dl>
    </div>
  )
}
