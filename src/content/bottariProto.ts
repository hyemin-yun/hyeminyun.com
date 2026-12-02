// Bottari FX 앱 프로토타입. 피그마(010 홈·등록)에 이어 둔 프로토타입 연결을 그대로 옮겼어요.
// 좌표는 피그마 프레임 기준(폭 402). back: 뒤로 가기, any: 화면 어디를 눌러도 이동
export type ProtoHotspot = { x: number; y: number; w: number; h: number; to: string; label: string }
export type ProtoScreen = { id: string; name: string; src: string; h: number; hotspots: ProtoHotspot[]; any?: 'back' }

const BACK = { x: 16, y: 68, w: 44, h: 44, to: 'back', label: '뒤로' }
const HOME_LINKS: ProtoHotspot[] = [
  { x: 20, y: 201, w: 362, h: 25, to: 'mine', label: '내 환전 관리' },
  { x: 319, y: 513, w: 63, h: 40, to: 'sort', label: '정렬 바꾸기' },
  { x: 348, y: 68, w: 44, h: 44, to: 'alerts', label: '알림 보기' },
]

export const BOTTARI_PROTO: { width: number; start: string; screens: ProtoScreen[] } = {
  width: 402,
  start: 'home',
  screens: [
    { id: 'home', name: '홈', src: '/media/bottari-proto/home.jpg', h: 874, hotspots: HOME_LINKS },
    {
      id: 'mine', name: '내 환전', src: '/media/bottari-proto/mine.jpg', h: 874,
      hotspots: [
        BACK,
        { x: 318, y: 80, w: 64, h: 24, to: 'new', label: '새 환전 등록' },
        { x: 40, y: 457, w: 157, h: 40, to: 'edit', label: '수정하기' },
        { x: 205, y: 457, w: 157, h: 40, to: 'done-confirm', label: '거래 완료로 표시' },
      ],
    },
    { id: 'sort', name: '정렬 시트', src: '/media/bottari-proto/sort.jpg', h: 874, hotspots: [], any: 'back' },
    { id: 'alerts', name: '알림', src: '/media/bottari-proto/alerts.jpg', h: 874, hotspots: [BACK] },
    {
      id: 'new', name: '환전 등록', src: '/media/bottari-proto/new.jpg', h: 874,
      hotspots: [BACK, { x: 20, y: 784, w: 362, h: 56, to: 'new-done', label: '등록하기' }],
    },
    {
      id: 'new-done', name: '새 환전 등록 완료', src: '/media/bottari-proto/new-done.jpg', h: 874,
      hotspots: [BACK, { x: 40, y: 457, w: 157, h: 40, to: 'edit', label: '수정하기' }],
    },
    {
      id: 'edit', name: '환전 수정', src: '/media/bottari-proto/edit.jpg', h: 1040,
      hotspots: [BACK, { x: 20, y: 950, w: 362, h: 56, to: 'edit-done', label: '수정 완료' }],
    },
    { id: 'done-confirm', name: '완료 처리 확인', src: '/media/bottari-proto/done-confirm.jpg', h: 874, hotspots: [], any: 'back' },
    { id: 'edit-done', name: '수정 완료', src: '/media/bottari-proto/edit-done.jpg', h: 874, hotspots: HOME_LINKS },
  ],
}
