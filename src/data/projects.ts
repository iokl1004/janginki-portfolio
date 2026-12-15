import movieHome from '../assets/projects/movie-home.jpg'
import movieHover from '../assets/projects/movie-hover.jpg'
import movieDetail from '../assets/projects/movie-detail.jpg'
import bookHome from '../assets/projects/booknearby-home.jpg'
import bookSearch from '../assets/projects/booknearby-search.jpg'
import bookDetail from '../assets/projects/booknearby-detail.jpg'
import memoirHome from '../assets/projects/memoir-home.jpg'
import memoirSearch from '../assets/projects/memoir-search.jpg'
import memoirTodo from '../assets/projects/memoir-todo.jpg'
import memoirSync from '../assets/projects/memoir-sync.jpg'
import memoirShare from '../assets/projects/memoir-share.jpg'
import memoirAdmin from '../assets/projects/memoir-admin.jpg'
import memoirAdminInquiry from '../assets/projects/memoir-admin-inquiry.jpg'
// 휴대폰과 작은 카드용 720px 사본 (홈 화면에서 srcset으로 사용)
import movieHomeSm from '../assets/projects/movie-home-720.jpg'
import bookSearchSm from '../assets/projects/booknearby-search-720.jpg'
import bookDetailSm from '../assets/projects/booknearby-detail-720.jpg'
import memoirHomeSm from '../assets/projects/memoir-home-720.jpg'

export type Screenshot = {
  src: string
  caption: string
  small?: string // 720px 사본
  width: number
  height: number
}

export type Tech = {
  intro: string // 무엇을 만들었는지 한 문장
  shot: { src: string; alt: string } // 홈에 보이는 실제 화면 (1280x800)
  core: string // 소개 슬라이드에 보이는 핵심 기술
  stack: [string, string][] // [영역, 기술]
  arch: { name: string; role: string; parts: string[]; to?: string }[] // 위에서 아래로 흐르는 계층. to: 다음 계층과 잇는 방법
  points: { title: string; problem: string; solution: string }[]
  did: [string, string][] // 어떤 기술로 어떤 기능을 만들었는지: [기능, 기술과 방법]
}

export type Project = {
  id: string
  kind?: 'company' | 'personal' // 생략하면 회사 프로젝트
  featured?: number // 값이 있으면 대표 프로젝트로 크게 표시. 작을수록 앞에 나옴
  title: string
  company?: string
  period: string
  role: string
  summary: string
  headline?: { label: string; value: string }
  flow?: string[]
  screenshots?: Screenshot[] // 첫 두 장은 대표 카드에도 표시
  problem: string
  approach: string
  result: string[]
  why?: string
  qna?: { q: string; a: string }[]
  note?: string // 주의사항 (예: 배포본 제한)
  motive?: string // 만든 계기
  ai?: { mine: string[]; ai: string[]; caught?: string[] } // AI와 일한 방식: 제가 맡은 것 / Claude Code에 맡긴 것 / 검토하며 바로잡은 것
  code?: { title: string; file: string; url: string; snippet: string; points: string[] } // 핵심 코드: 설계를 정하고 검토한 코드 한 조각과 그 이유
  stack: string[]
  tech?: Tech // 홈의 개인 프로젝트: 구조와 해결한 문제
  links?: { label: string; url: string }[]
  isPrivate: boolean
}

// 최신순 정렬. 순서를 바꾸고 싶으면 배열 안의 항목 위치만 옮기면 됩니다.
// why(설계 선택 이유)는 문서에 근거가 없어 전부 비워 두었습니다. 기억나는 항목부터 채워 주세요.

export const projects: Project[] = [
  {
    id: 'book-nearby',
    kind: 'personal',
    featured: 2,
    title: '책있나 (BookNearby)',
    period: '2026.11 ~ 2026.12',
    role: '1인 개발 (기획/디자인/프론트엔드/서버 함수/배포)',
    summary:
      '책을 검색하면 근처 도서관 중 그 책을 가진 곳과 지금 빌릴 수 있는지, 오늘 문을 여는지를 지도로 보여주는 웹 서비스',
    headline: { label: 'Lighthouse 접근성/권장 사항/SEO', value: '100점' },
    motive:
      'ERP 개발에서는 다뤄 보지 못한 외부 API를 여러 개 엮는 서비스를 직접 만들어 보고 싶었습니다. 보고 싶은 책을 찾으려고 도서관 사이트를 하나씩 뒤지던 불편을 주제로 골랐습니다.',
    flow: [
      '책 검색 (카카오 책 검색)',
      '소장 도서관 조회 (정보나루)',
      '대출 가능 여부 확인',
      '운영시간/공휴일 휴관 판단',
      '지도에 표시 (카카오맵)',
    ],
    screenshots: [
      { src: bookDetail, small: bookDetailSm, caption: '소장 도서관 목록과 지도: 동네/역 이름으로 위치 고르기, 다른 판본 함께 찾기, 대출 정보 확인 시각, 지도 정보 카드', width: 1280, height: 800 },
      { src: bookSearch, small: bookSearchSm, caption: '검색 결과: 제목/저자 동시 검색, 같은 책의 판본은 한 카드로 묶기', width: 1280, height: 800 },
      { src: bookHome, caption: '첫 화면: 요즘 많이 빌리는 책, 찜한 책', width: 1280, height: 800 },
    ],
    tech: {
      intro: '찾는 책을 지금 빌릴 수 있는 근처 도서관을 지도로 보여 주는 웹 서비스입니다.',
      shot: { src: bookDetail, alt: '근처 도서관의 대출 가능 여부와 운영시간을 목록과 지도로 보여 주는 책있나' },
      core: 'React / Vercel Functions / Redis / 공공 API',
      stack: [
        ['화면', 'React 19, TypeScript, TanStack Query, 카카오맵 SDK'],
        ['서버', 'Vercel Functions (Node.js, 서울 리전)'],
        ['캐시', '서버 메모리, Upstash Redis, Vercel CDN'],
        ['배포와 검증', 'GitHub Actions, 단위 테스트 193개, 화면 테스트 12개'],
      ],
      arch: [
        { name: '브라우저', role: '검색과 지도', parts: ['React 화면', 'TanStack Query', '카카오맵'], to: '/api 요청' },
        { name: 'Vercel CDN', role: '같은 응답 재사용', parts: ['응답 캐시'], to: '캐시에 없을 때만' },
        { name: 'Vercel Functions', role: 'API 키를 숨기고 응답을 합침', parts: ['휴관일 해석', '운영시간 JSON', '메모리 캐시', 'Redis 공용 캐시'], to: '캐시에 없을 때만' },
        { name: '외부 API', role: '원본 데이터', parts: ['도서관 정보나루', '카카오 책 검색', '카카오 로컬'] },
      ],
      points: [
        { title: '화면 1번에 API 호출 5건을 3건으로', problem: '도서관 정보나루는 하루 호출 한도가 있는데, 상세 화면 하나에 5번씩 호출했습니다.', solution: '메모리, Redis, CDN 3단계로 캐시하고, 대출 여부는 가까운 3곳부터 확인하게 했습니다.' },
        { title: '배포 서버에서만 실패하던 검색', problem: '도서 검색 API만 등록된 IP에서 허용됐는데, 배포 서버는 IP가 고정되지 않았습니다.', solution: '검색만 카카오 API로 바꾸고, 소장 도서관과 대출 여부는 ISBN으로 정보나루에 이었습니다.' },
        { title: '형식이 없는 휴관일 3,370곳 해석', problem: '"셋째 주 월", "일요일을 제외한 법정공휴일"처럼 도서관마다 표기가 달랐습니다.', solution: '원문을 요일과 주차 규칙으로 바꾸는 해석기를 만들고, 실제 표기로 테스트했습니다.' },
      ],
      did: [
        ['API 통합', 'Vercel Functions로 API 키를 숨기고, 정보나루와 카카오의 응답을 하나로 합쳐 전달'],
        ['장애 대비', 'Redis에 지난 결과를 7일 보관해, 정보나루가 실패해도 검색과 도서관 목록 표시'],
        ['오늘 운영 여부', '도서관 코드가 다른 두 공공데이터를 좌표와 이름으로 짝지어 운영시간 연결'],
        ['자동 테스트', 'Vitest와 Playwright 테스트를 GitHub Actions로 푸시마다 실행'],
      ],
    },
    problem:
      '보고 싶은 책이 있어도 어느 도서관에 있는지, 지금 빌릴 수 있는지, 오늘 문을 여는지를 알려면 도서관 사이트를 하나씩 찾아봐야 했습니다. 필요한 데이터는 도서관 정보나루, 카카오, 공공데이터포털에 흩어져 있었고, 정보나루는 하루 호출 한도가 있고 일부 기능은 등록된 IP에서만, 해외에서는 아예 접속되지 않는 제약이 있었습니다.',
    approach:
      'React 화면과 Vercel 서버 함수(서울 리전)를 나누어, 서버 함수가 API 키를 숨기고 여러 API를 하나의 응답으로 합치도록 했습니다. 검색은 IP 제한이 없는 카카오 책 검색으로, 소장 도서관과 대출 여부는 정보나루로 가져와 ISBN으로 이었습니다. 호출 한도를 지키기 위해 메모리 → 공용 Redis(Upstash) → CDN 3단계 캐시를 두고, 대출 여부는 가까운 3곳만 먼저 확인한 뒤 "더 보기"로 이어 받습니다. 운영시간은 전국도서관표준데이터를 미리 수집해 좌표와 이름으로 정보나루 도서관과 짝을 찾고, 정해진 형식이 없는 휴관일 표기("셋째 주 월", "일요일을 제외한 법정공휴일")를 해석해 공휴일까지 반영한 "오늘 운영 상태"를 보여줍니다.',
    result: [
      '검색 → 소장 도서관 → 대출 가능 여부 → 오늘 운영 여부 → 지도까지 한 화면에서 확인',
      '3단계 캐시와 "가까운 3곳 먼저" 조회로 상세 화면 1번당 정보나루 호출 5건 → 3건, 이름/동네 필터와 "오늘 여는 곳만"도 호출 수 증가 없이 구현',
      '휴관일 원문 해석 + 공휴일(특일 정보 API) 반영으로 "오늘 휴관(추석)"처럼 이유까지 표시',
      '지역/검색어/필터를 주소에 담아 공유 링크와 카카오톡 미리보기 카드(책 제목/표지)에서 같은 화면이 열리도록 구현',
      '배포 후 직접 써 보며 고침: 위치를 먼저 묻고(묻는 동안 대출 조회 0건), 오늘 휴관인 곳은 뒤로 보내고, 같은 책의 판본(큰글자도서/한정판)은 한 카드로 묶어 함께 찾기',
      '헛걸음 줄이기: 운영시간을 모르는 곳은 전화 버튼을 앞세우고, 모두 대출 중이면 예약/책바다(국가 상호대차)를 안내, 정보나루 좌표가 주소와 1km 넘게 어긋난 77곳을 주소 좌표로 바로잡음',
      'Vitest 단위 테스트 193개, Playwright 화면 클릭 테스트 12개를 GitHub Actions로 푸시마다 자동 실행',
      'Lighthouse(모바일) 성능 68 → 80, 접근성/권장 사항/SEO 100점',
    ],
    why:
      '서버를 따로 두지 않고 Vercel 서버 함수를 쓴 이유는, 이 서비스에 필요한 서버 역할이 "API 키 숨기기와 응답 합치기/캐시"뿐이었기 때문입니다. 함수 리전을 서울(icn1)로 둔 것은 정보나루가 해외 접속을 받지 않아서이고, 시간에 따라 바뀌는 "지금 운영 중" 판단은 CDN에 저장되지 않도록 브라우저에서 계산했습니다.',
    qna: [
      { q: '검색을 정보나루가 아니라 카카오로 바꾼 이유는 무엇인가요?', a: '정보나루의 도서 검색 기능만 등록된 IP에서 호출해야 했는데, Vercel 서버는 IP가 고정되어 있지 않아 배포 환경에서 "인증정보 불일치"로 거절됐습니다. 기능별로 호출해 원인을 좁힌 뒤, 검색은 IP 제한이 없는 카카오 책 검색으로 바꾸고 소장 도서관/대출 여부는 정보나루를 유지했습니다. 두 API를 ISBN으로 이어 붙였습니다.' },
      { q: '정보나루 하루 호출 한도는 어떻게 지켰나요?', a: '메모리 → 공용 Redis → CDN 순서의 캐시를 두고, 동시에 들어온 같은 요청은 한 번만 호출합니다. 대출 여부는 가까운 3곳만 먼저 묻고, 다른 지역 소장 현황(17건 호출)은 버튼을 눌렀을 때만 조회합니다. 위치는 약 1km 단위로 반올림해 근처 사용자끼리 캐시를 함께 쓰게 했습니다.' },
      { q: '캐시 때문에 오래된 대출 정보를 보여줄 수 있지 않나요?', a: '그래서 대출 여부만 저장 시간을 1시간으로 짧게 두고, 정보나루가 실패해도 지난 대출 정보는 대신 쓰지 않습니다. 화면에는 "대출 정보는 12분 전에 확인했어요"처럼 실제로 확인한 시각을 보여줍니다.' },
      { q: '배포한 뒤에는 무엇을 고쳤나요?', a: '배포된 사이트를 이용자처럼 써 보며 아쉬운 점을 찾았습니다. 위치를 모르면 정보나루가 주는 가나다순 앞 3곳이 나와 쓸모가 없어서 "어디서 찾을까요?"를 먼저 묻게 했고, 묻는 동안은 대출 조회를 하지 않아 호출도 줄었습니다. 휴관인 도서관을 목록 뒤로 보내고, 같은 책의 판본을 묶었습니다. 수원역에서 김포 도서관이 2.6km로 나오는 것을 보고 좌표를 전수 점검해 77곳을 바로잡았습니다. 날마다 바꾼 내용은 릴리즈 노트에 정리했습니다.' },
      { q: '잘못된 좌표는 어떻게 찾고 고쳤나요?', a: '전국 도서관의 주소를 카카오 주소 검색으로 좌표로 바꿔 정보나루 좌표와 비교하고, 1km 넘게 어긋난 곳만 주소 좌표로 바꿨습니다. 옛 지번 주소는 주소 검색이 틀릴 수 있어서, 어긋난 곳은 카카오맵에서 이름으로 한 번 더 찾아 어느 쪽이 맞는지 확인했습니다. 결과는 파일로 저장해 두어 실행 중에는 호출이 늘지 않습니다.' },
      { q: '테스트는 어떻게 구성했나요?', a: '휴관일 해석, 공휴일 판단, 캐시, 검색 결과 정리 같은 로직은 Vitest 단위 테스트로, 검색 → 상세 → 필터 → 찜 같은 사용자 흐름은 Playwright로 검증합니다. 화면 클릭 테스트는 API를 가짜 응답으로 바꿔 호출 한도를 쓰지 않고, GitHub Actions에서 푸시마다 자동으로 돌아갑니다.' },
    ],
    ai: {
      mine: [
        '기획과 범위: 소장 도서관, 대출 가능 여부, 오늘 운영 여부를 한 화면에 모으기로 정함',
        '판단: 배포 후 정보나루 검색이 막혔을 때 검색만 카카오로 바꾸고 소장/대출 조회는 유지하기로 결정',
        '검토: Claude Code가 만든 코드와 화면을 직접 읽고 써 보며 고칠 점을 다시 요청, 커밋 전 변경 내용 확인',
      ],
      ai: [
        '구현: React 화면, Vercel 서버 함수, 3단계 캐시, 휴관일 해석',
        '테스트: Vitest 단위 테스트와 Playwright 화면 클릭 테스트 작성',
      ],
    },
    code: {
      title: '휴관일 원문으로 "오늘 문을 닫는지" 판단하기',
      file: 'api/_lib/close-day.ts',
      url: 'https://github.com/iokl1004/book-nearby/blob/main/api/_lib/close-day.ts',
      snippet: `// 휴관일 원문이 오늘 공휴일(이름)에 문을 닫는다고 하는지
export function closedForHoliday(closeDay: string, name: string, day: number): boolean {
  const t = closeDay.replace(/\\s/g, '')
  if (/공휴일|국경일|법정휴일/.test(t)) {
    // "일요일을 제외한 법정공휴일": 일요일 공휴일은 평소 일요일처럼 연다
    const exceptSunday = /일(요일)?을?제외/.test(t) && !/겹치|공휴일인경우휴관/.test(t)
    return !(day === 0 && exceptSunday)
  }
  if (name.includes('설날')) return /설|구정|명절/.test(t)
  if (name.includes('추석')) return /추석|명절/.test(t)
  return false
}

// "셋째 주 월"처럼 해석한 규칙을 날짜와 맞춰 본다
export function isClosedOn(rules: Rule[], date: DayParts) {
  const week = Math.ceil(date.dateOfMonth / 7)
  const isLast = date.dateOfMonth + 7 > date.daysInMonth
  return rules.some((r) => r.day === date.day &&
    (r.nth.length === 0 || r.nth.includes(week) || (isLast && r.nth.includes(-1))))
}`,
      points: [
        '휴관일 표기는 도서관마다 형식이 달라("셋째 주 월", "일요일을 제외한 법정공휴일"), 원문을 요일/주차 규칙으로 바꾸는 단계와 날짜에 맞춰 보는 단계를 나눴습니다.',
        '"마지막 주"는 7일 뒤가 다음 달이면 마지막 주로 봅니다. 그래서 다섯째 주가 있는 달도 맞게 판단합니다.',
        '화면의 "오늘 운영 상태"와 서버의 "오늘 여는 곳만" 필터가 이 함수를 함께 써서 두 결과가 어긋나지 않습니다.',
        '실제 도서관 표기를 모아 단위 테스트로 확인합니다.',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Vercel Functions', 'Upstash Redis', '카카오맵 API', '도서관 정보나루 API', 'Vitest', 'Playwright', 'GitHub Actions'],
    links: [
      { label: 'Live', url: 'https://book-nearby.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/iokl1004/book-nearby' },
      { label: '릴리즈 노트', url: 'https://github.com/iokl1004/book-nearby/blob/main/docs/release-notes.md' },
    ],
    isPrivate: false,
  },
  {
    id: 'memoir',
    kind: 'personal',
    featured: 1,
    title: 'memoir (섹션별 메모 웹앱)',
    period: '2026.11 ~ 2026.12',
    role: '1인 개발 (기획/디자인/프론트엔드/DB 설계/배포)',
    summary:
      '섹션을 트리로 나눠 메모를 쓰고 키워드와 작성일로 다시 찾는 메모 웹앱. 오프라인 편집, 여러 기기 실시간 동기화, 공유 링크, Windows PC 앱까지 갖춰 배포해 운영합니다.',
    motive:
      '즐겨 쓰던 에버노트가 유료로 바뀌어 아쉬웠던 경험에서, 저 혼자 쓸 메모 앱으로 시작했습니다. 만들다 보니 있으면 좋을 기능이 계속 보였고, ERP 실무에서는 써 보지 못한 기술(실시간 동기화, 오프라인 저장, PC 앱)을 경험할 기회로 삼아 기능을 넓혔습니다. 그러다 Slack, Evernote 같은 서비스 홈페이지를 참고해 앱 소개 사이트까지 만들었습니다.',
    headline: { label: '실시간 동기화/오프라인 편집/PC 앱', value: '배포/운영 중' },
    flow: [
      'Spring Boot + MySQL로 개발',
      'Oracle 한국 리전 무료 VM 없음',
      '배포 방법 4가지 비교',
      'Supabase(서울) + Vercel 선택',
      '권한/규칙을 DB(RLS/트리거/함수)로 이전',
    ],
    screenshots: [
      { src: memoirHome, small: memoirHomeSm, caption: '섹션 트리, 메모 목록, 글과 그림을 함께 쓰는 편집기', width: 1280, height: 800 },
      { src: memoirSync, caption: '여러 기기 실시간 동기화: 휴대폰에서 체크하면 PC에도 새로 고침 없이 바로 반영(웹소켓)', width: 1280, height: 800 },
      { src: memoirShare, caption: '읽기 전용 공유 링크: 로그인 없이 읽고, 주인이 고치면 링크 화면도 바로 바뀜', width: 1280, height: 800 },
      { src: memoirSearch, caption: '입력하는 동안 검색 결과 미리보기: 섹션 경로와 작성일 표시', width: 1280, height: 800 },
      { src: memoirTodo, caption: '가입 없이 쓰는 체험 모드(/demo): 할 일 목록과 동작 알림', width: 1280, height: 800 },
      { src: memoirAdmin, caption: '관리자 화면(/admin, 인증 앱 2단계 인증): 운영 숫자가 실시간으로 바뀜. 예시 데이터로 찍은 화면', width: 1280, height: 800 },
      { src: memoirAdminInquiry, caption: '받은 문의와 답장 대화: 회원은 실시간 대화로, 비회원은 메일 속 링크로 이어 씀. 예시 데이터', width: 1280, height: 800 },
    ],
    tech: {
      intro: '메모를 트리로 정리하고 검색하는 웹앱입니다.',
      shot: { src: memoirSync, alt: '휴대폰에서 체크한 할 일이 PC 화면에도 바로 반영된 memoir' },
      core: 'React / Supabase / PostgreSQL / WebSocket',
      stack: [
        ['화면', 'React 19, TypeScript, TipTap, IndexedDB, Service Worker'],
        ['서버', 'Supabase (Auth, Realtime, Storage), Edge Functions (Deno)'],
        ['데이터', 'PostgreSQL 17, PL/pgSQL 함수, RLS, 트리거'],
        ['배포와 검증', 'Vercel, GitHub Actions, 단위 테스트 28개, 통합 테스트 31개'],
      ],
      arch: [
        { name: '브라우저', role: '먼저 이 기기에 저장', parts: ['React 화면', 'IndexedDB 저장소', '보낼 변경 목록'], to: 'RPC 호출 (JWT)' },
        { name: 'Supabase 서울 리전', role: '로그인과 서버 작업', parts: ['Auth', 'Edge Functions', 'Storage'], to: 'RLS로 주인 확인' },
        { name: 'PostgreSQL', role: '업무 규칙과 저장', parts: ['PL/pgSQL 함수', '트리거', '메모/섹션 테이블'], to: '트리거가 변경 신호 전송' },
        { name: 'Realtime', role: '다른 기기에 알림', parts: ['회원별 비공개 채널', '내용 없는 신호'] },
      ],
      points: [
        { title: '50만 건 검색을 1,337ms에서 27ms로', problem: '실행 계획을 보니 전체 건수를 세는 단계와 사용자 조건이 없는 FULLTEXT 인덱스가 느렸습니다.', solution: '건수는 1,000건까지만 세고, 단어 빈도에 따라 LIKE와 FULLTEXT 중 빠른 쪽을 고르게 했습니다. (Spring/MySQL로 만든 첫 버전)' },
        { title: '웹소켓으로 메모가 새지 않게', problem: '웹소켓에 메모를 실으면 채널 권한 실수 하나로 남의 메모가 보일 수 있습니다.', solution: 'DB 트리거가 "바뀌었다"는 신호만 보내고, 화면은 RLS 검사를 거쳐 다시 읽게 했습니다.' },
        { title: '오프라인에서 고친 메모의 충돌 처리', problem: '나중에 보낸 메모가 다른 기기에서 고친 내용을 덮어쓸 수 있습니다.', solution: '편집을 시작한 시점의 서버 수정 시각과 비교해, 그사이 바뀌었으면 사본을 만들어 둘 다 남깁니다.' },
      ],
      did: [
        ['실시간 동기화', '웹소켓(Supabase Realtime)으로 PC에서 고친 메모를 휴대폰에 새로 고침 없이 반영'],
        ['오프라인 편집', 'IndexedDB에 먼저 저장하고, 연결되면 밀린 변경을 차례로 전송'],
        ['데이터 권한', 'PostgreSQL RLS로 모든 테이블에서 본인 데이터만 조회하고 수정'],
        ['백엔드 전환', '무료로 쓸 서버를 구하지 못해 Spring Boot/MySQL을 Supabase로 옮기고, 서비스 로직을 트리거와 PL/pgSQL 함수로 이전'],
      ],
    },
    problem:
      '조건은 완전 무료 배포였습니다. Spring Boot 버전은 JVM과 MySQL이 늘 켜져 있어야 해서 사실상 Oracle Cloud Always Free만 가능했고, Docker 배포 묶음과 로컬 리허설까지 마쳤습니다. 그런데 Oracle 한국 리전에서 무료 VM을 받을 수 없었고, 일본 리전은 한 번 고른 홈 리전을 나중에 바꿀 수 없어 한국 리전이 열려도 옮길 수 없었습니다.',
    approach:
      'Oracle 일본 리전, Render, Cloudflare(Workers + D1), Supabase + Vercel을 장단점으로 비교해, 서울 리전이 있고 로그인/메일/캡차/파일 저장을 기본으로 주는 Supabase를 골랐습니다. 화면이 DB에 직접 붙게 되므로 서비스 계층의 주인 확인은 모든 테이블의 RLS로, 미분류 보호/순환 금지 같은 규칙은 트리거로, 여러 줄을 함께 바꾸는 일은 PL/pgSQL 함수 하나(트랜잭션 하나)로 옮겼습니다. 그림은 비공개 Storage에 두고 보여 줄 때만 서명 주소로 바꾸며, 형식/용량 확인과 계정 삭제는 Edge Function에서 처리했습니다. 무료 플랜의 약점(7일 일시 정지, 자동 백업 없음)은 매일 도는 GitHub Actions 하나로 함께 막았습니다.',
    result: [
      '웹소켓(Supabase Realtime) 실시간 기능 5가지: 여러 기기 동기화, 공유 링크, 관리자 화면 숫자와 받은 문의, 회원 문의 대화, 비회원 문의 화면. DB 트리거가 내용 없는 "바뀌었어요" 신호만 보내고 화면은 권한 검사를 거쳐 다시 읽어, 채널로는 메모나 문의 내용이 한 글자도 오가지 않음',
      '오프라인 편집: 바꾼 내용을 이 기기(IndexedDB)에 먼저 반영하고, 보내지 못한 변경은 연결되면 차례로 보내며, 다른 기기와 겹치면 덮어쓰지 않고 둘 다 남기도록 구현',
      'RLS와 트리거로 화면이 표를 직접 고쳐도 남의 데이터는 보이지 않고 규칙이 지켜지도록 설계',
      '기능과 화면은 그대로 둔 채 백엔드를 Spring Boot에서 Supabase(서울)로 전환하고, 이전 이유와 설계 대응표를 문서로 정리',
      '읽기 전용 공유 링크: 열쇠는 서버가 만든 32바이트 난수이고 주소의 # 뒤에 있어 서버 기록에 남지 않음. 링크를 끄면 바로 막히고, 받은 화면은 편집기와 같은 규칙으로 그려 허용하지 않은 태그가 들어가지 않음',
      '섹션 트리(단계 제한 없음, 끌어서 옮기기), 여러 단어/섹션/기간 검색과 입력 중 미리보기, 글/그림 편집기, 휴대폰 화면까지 구현',
      '그림은 올리기 전 브라우저에서 줄이고 서명 주소를 재사용해 무료 저장소(1GB)/전송량을 아끼고, 1인 50MB 한도와 사용량 막대 표시',
      'GitHub Actions가 매일 고아 그림 청소와 DB/그림 암호화 백업을 하며 일시 정지도 방지',
      'Windows PC 앱(Tauri): 배포한 사이트를 띄우는 창이라 사이트만 배포하면 앱도 바로 최신이고, 설치 파일은 GitHub Actions가 태그마다 빌드',
      '가입 없이 써 보는 체험 모드(/demo): 같은 저장소 코드를 메모리 모드로 열어 모든 기능을 쓰면서 서버 호출은 0건(테스트로 확인)',
      '자동 저장, 휴지통(30일), 맨 위에 고정, 할 일 목록, 내보내기(섹션 폴더별 Markdown + 그림을 zip으로, 압축 형식 직접 구현), 모든 동작의 알림과 되돌리기',
      '관리자 화면: 인증 앱 2단계 인증(TOTP)을 마친 로그인에서만 열리고(DB 함수와 실시간 채널 모두), 운영 숫자와 회원 목록은 보되 메모 내용은 어느 함수도 돌려주지 않음. 실제 운영 중인 화면이라 면접에서 휴대폰으로 바로 보여 드릴 수 있음',
      '문의하기: 회원/비회원 문의, 문의 번호와 상태, 관리자 답장과 메일 알림, 비회원은 메일 속 링크로 대화를 이어 씀. 캡차와 한 시간 횟수 제한으로 남용을 막음',
      '소개 화면의 사용 영상(118초, 12장면)은 헤드리스 Chrome(CDP)으로 실제 앱을 조작해 자동으로 녹화하는 스크립트로 만들어, 실시간 장면은 PC 창과 휴대폰 창을 나란히 띄워 녹화하고, 기능이 바뀌면 다시 찍기만 하면 됨',
      'Vitest 단위 테스트 28개와 로컬 Supabase에 대고 도는 통합 테스트 31개(RLS, DB 함수, Edge Function, 2단계 인증, 실시간 채널 권한, 메일)를 푸시마다 자동 실행',
    ],
    why:
      '일본 리전은 "한 번 고르면 영영 못 바꾸는" 선택이라 부담이 컸습니다. Supabase는 Spring이 하던 일(로그인, 세션, 메일, 캡차, 파일 저장)을 대부분 기본 기능으로 줘서 보안 패치/인증서/백업 같은 서버 운영이 사라지고, 권한 검사가 DB에 있어 기능을 늘려도 주인 확인을 빼먹을 일이 줄어듭니다.',
    qna: [
      { q: '에버노트/노션과 무엇이 다른가요?', a: '기능 수로 이기려는 앱이 아닙니다. 메모를 섹션으로 나누고 키워드/작성일로 다시 찾는 일에 집중했고, 기기 수 제한 없이 무료로 실시간 동기화됩니다. 메모 내용은 관리자 함수도 돌려주지 않고, 공유 링크의 열쇠는 주소의 # 뒤에 둬 웹 서버 접속 기록에 남지 않습니다. 오프라인에서 고친 내용이 다른 기기와 겹치면 덮어쓰지 않고 둘 다 남기며, 가입 없이 체험 모드에서 메모 쓰기와 검색을 바로 써 볼 수 있습니다.' },
      { q: '화면이 DB에 직접 붙으면 보안은 어떻게 지키나요?', a: '모든 테이블에 RLS(user_id = auth.uid())를 걸고, 새 테이블은 자동으로 공개되지 않게 둔 뒤 필요한 권한만 마이그레이션에서 열었습니다. 메모와 섹션은 (section_id, user_id) 복합 FK로 묶어 다른 사람의 섹션에 메모가 들어갈 수 없고, 한 사람당 메모/섹션 개수도 트리거로 제한했습니다. 화면에는 CSP 헤더를 둬 스크립트와 연결 대상을 이 사이트, Supabase, 캡차로만 한정했습니다.' },
      { q: 'Spring 버전에서 잃은 것은 무엇인가요?', a: 'Java 코드와 JUnit 테스트 91개, Docker 배포 묶음입니다. git 기록에는 남겨 두었습니다. "5번 틀린 뒤에만 캡차" 같은 세밀한 로그인 제한도 Supabase가 지원하지 않아, 사용자 눈에 보이지 않는 Invisible 캡차를 항상 켜는 방식으로 바꿨습니다.' },
      { q: '검색 성능은 어떻게 확인했나요?', a: 'Spring 버전에서 50만 건으로 MySQL LIKE와 FULLTEXT ngram을 비교했습니다. FULLTEXT는 드문 단어에서 15배 빨랐지만 흔한 단어나 섹션/기간 조건에서는 6~66배 느려서, 건수를 1,000건까지만 세고 방식을 자동으로 고르게 해 가장 느린 검색을 1,337ms에서 27ms로 줄였습니다. Supabase로 옮긴 뒤에는 개인 메모 규모에 맞게 ILIKE를 쓰고, 느려지면 pg_trgm 인덱스를 붙일 계획입니다.' },
      { q: '오프라인에서 고친 메모가 다른 기기에서 고친 내용과 겹치면 어떻게 되나요?', a: '저장할 때 편집을 시작한 시점의 서버 수정 시각을 함께 보내고, 그 뒤에 서버 메모가 바뀌었으면 덮어쓰지 않고 내 내용을 "(충돌 사본)"으로 따로 저장해 둘 다 남깁니다. 다른 기기에서 지운 메모는 새 메모로 살리고, 지워진 섹션의 메모는 미분류에 넣습니다. 서버 함수의 규칙과 오류 문구를 화면 쪽(offline.ts)이 그대로 따라 해서 오프라인에서도 같은 오류가 나고, 이 규칙은 단위 테스트로 검증합니다.' },
      { q: '체험 모드는 어떻게 서버 없이 돌아가나요?', a: '화면은 처음부터 이 기기의 저장소(store.ts)만 읽고 쓰고, 서버와는 뒤에서 맞추는 구조(오프라인 편집)였습니다. 체험이면 예시 데이터로 저장소를 열고 서버로 보내는 단계만 끄기 때문에, 화면 코드는 고치지 않고 실제 기능을 그대로 씁니다. 테스트가 모든 쓰기 기능을 실행한 뒤 서버 함수가 한 번도 불리지 않았는지 확인합니다.' },
      { q: '실시간 기능은 어떻게 만들었나요?', a: 'Supabase Realtime(웹소켓)을 썼습니다. 메모가 바뀌면 DB 트리거가 그 회원의 비공개 채널로 내용 없는 신호만 보내고, 화면은 신호를 받으면 평소처럼 권한 검사를 거쳐 바뀐 것만 다시 읽습니다. 그래서 채널 권한을 잘못 열어도 새는 내용이 없습니다. 트리거는 문장 단위라 메모 100개를 한 번에 옮겨도 신호는 한 번이고, 오래 숨겨 둔 탭에서 웹소켓이 조용히 끊길 수 있어 다시 이어지거나 탭으로 돌아올 때도 다시 읽습니다. 쓰고 있는 메모는 덮어쓰지 않고, 저장할 때 기존 충돌 처리로 넘깁니다.' },
      { q: '관리자 화면은 어떻게 지키나요?', a: '관리자 명단 표는 API로 읽거나 고칠 수 없고, 관리자 함수는 첫 줄에서 관리자인지, 그리고 인증 앱 2단계 로그인(aal2)까지 마쳤는지 확인합니다. 실시간 채널도 같은 조건의 정책을 걸었습니다. 패스워드가 새도 인증 앱 코드 없이는 열리지 않고, 메모 내용은 어느 관리자 함수도 돌려주지 않습니다. 2단계 전후, 틀린 코드, 일반 회원이 채널에 못 들어오는지를 DB 테스트로 확인합니다.' },
      { q: 'AI 기능은 넣지 않았나요?', a: '브라우저 안에서 도는 다국어 임베딩 모델과 pgvector로 "뜻이 비슷한 메모 찾기"를 만들어 30문장 시험에서 3위 안 정답률 73%까지 확인했습니다. 하지만 기기마다 약 120MB 모델을 받아야 하고 CSP에 wasm-unsafe-eval을 열어야 했는데, 실제로 써 보니 결과가 기대만큼 쓸모 있지 않아 기능과 표, 확장을 모두 지우고 보안 정책을 되돌렸습니다. 넣는 것보다 빼는 판단이 맞다고 봤습니다.' },
      { q: '그림 한도 50MB는 어떻게 정했나요?', a: '무료 저장소는 모든 사용자가 함께 쓰는 1GB입니다. 캡처 한 장을 넉넉히 500KB로 잡으면 약 2,000장이라, 한 사람 한도를 약 100장인 50MB로 정하고 계정 창에서 얼마나 썼는지 보여줍니다. 올리기는 Edge Function만 할 수 있어 한도를 서버에서 확인합니다.' },
    ],
    ai: {
      mine: [
        '기획과 범위: 섹션 트리, 키워드/기간 검색, "완전 무료 배포"라는 조건을 정함',
        '판단: 배포 방법 4가지 비교를 받아 Supabase + Vercel을 고르고, 검색 측정 결과를 보고 기본 방식을 정함',
        '검토: Claude Code가 만든 코드와 화면을 직접 읽고 매일 써 보며 고칠 점을 다시 요청, 커밋 전 변경 내용 확인',
        '안전장치: 단위/통합 테스트와 CI를 두고, AI가 바꾼 코드가 기존 기능을 깨지 않는지 푸시마다 확인',
      ],
      ai: [
        '구현: 화면, DB 마이그레이션(RLS/트리거/함수), Edge Function',
        '테스트와 도구: 단위/통합 테스트 코드, 검색 성능 측정 스크립트, 사용 영상 자동 녹화 스크립트',
        '자료: 배포 대안 조사와 장단점 정리, 이전 기록 문서 초안',
      ],
      caught: [
        '섹션을 고르면 하위 섹션 메모까지 섞여 보이던 동작을, 그 섹션에 바로 쓴 메모만 보이도록 바꾸게 함',
        '"뜻이 비슷한 메모 찾기"(AI 검색)를 직접 써 보고, 120MB 모델과 보안 정책 완화에 비해 쓸모가 적다고 판단해 통째로 빼게 함',
      ],
    },
    code: {
      title: '실시간 동기화: 내용 없는 "바뀌었어요" 신호만 보내기',
      file: 'supabase/migrations/20261201000014_memo_sync_signal.sql',
      url: 'https://github.com/iokl1004/memoir/blob/main/supabase/migrations/20261201000014_memo_sync_signal.sql',
      snippet: `-- 내 채널(sync:<내 번호>)만 구독할 수 있다
create policy "내 동기화 신호만 받아요" on realtime.messages
  for select to authenticated
  using (realtime.topic() = 'sync:' || (select auth.uid())::text);

create function public.signal_owner_sync()
returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid;
begin
  for owner in select distinct user_id from changed loop
    begin
      perform realtime.send('{}'::jsonb, 'changed', 'sync:' || owner::text, true);
    exception when others then null;
    end;
  end loop;
  return null;
end $$;

create trigger sync_update after update on public.memos
  referencing new table as changed
  for each statement execute function public.signal_owner_sync();`,
      points: [
        '신호에는 메모 내용이 없습니다(빈 JSON). 받은 화면은 평소처럼 RLS 검사를 거쳐 다시 읽기 때문에, 채널 권한을 잘못 열어도 내용이 새지 않습니다.',
        '줄 단위가 아니라 문장 단위(for each statement) 트리거라, 메모 100개를 한 번에 옮겨도 회원마다 신호는 한 번입니다.',
        '신호 전송이 실패해도 예외를 삼켜 메모 저장은 막지 않습니다. 동기화보다 저장이 먼저입니다.',
        '구독 정책과 신호 전송은 통합 테스트로 확인합니다.',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'TipTap', 'IndexedDB', 'Service Worker', 'Supabase', 'PostgreSQL (RLS, PL/pgSQL)', 'Supabase Realtime (WebSocket)', 'Edge Functions (Deno)', 'Vercel', 'Tauri', 'Cloudflare Turnstile', 'Vitest', 'GitHub Actions'],
    links: [
      { label: 'Live', url: 'https://memoir-note.vercel.app' },
      { label: '가입 없이 체험', url: 'https://memoir-note.vercel.app/demo' },
      { label: 'GitHub', url: 'https://github.com/iokl1004/memoir' },
      { label: '이전 기록', url: 'https://github.com/iokl1004/memoir/blob/main/docs/migration-to-supabase.md' },
      { label: '릴리즈 노트', url: 'https://github.com/iokl1004/memoir/blob/main/docs/release-notes.md' },
    ],
    isPrivate: false,
  },
  {
    id: 'haegwang-hr',
    title: '㈜해광 인사/평가/급여 ERP 개발',
    company: '사람누리',
    period: '2025.12 ~ 2026.04',
    role: 'ERP 개발자 / 기여도 15%',
    summary:
      'JPA/MyBatis 혼용 레거시 구조와 약 1,000건 규모의 그리드 화면 환경에서 인사/평가/급여 모듈을 개발한 프로젝트',
    problem:
      '데이터 접근 구조가 JPA와 MyBatis가 섞인 레거시 형태였고, 화면은 약 1,000건 규모의 인사 데이터를 IBSheet 그리드로 처리해야 했습니다. 전 사원 월 급여 조회 화면은 평균 8초가 걸렸습니다.',
    approach:
      '서버 로그에서 JPA가 사원마다 같은 쿼리를 반복하는 N+1을 확인하고, 이 조회를 MyBatis 조인 쿼리 한 번으로 바꿨습니다. PostgreSQL 실행 계획에서 풀 스캔이 나던 조건 컬럼에는 인덱스를 추가했고, 화면은 IBSheet 서버 페이징으로 보이는 구간만 요청합니다. 단순 조회와 저장은 JPA, 조건이 복잡한 조회는 MyBatis로 나누는 기준도 정리해 팀에 공유했습니다.',
    why:
      'N+1은 JPA fetch join으로도 줄일 수 있지만, 컬렉션 여러 개를 함께 가져오기 어렵고 페이징에도 제약이 있습니다. 전 사원 급여 조회는 조인과 조건이 많고 화면에서 페이징도 해야 해서, SQL을 직접 쓰고 실행 계획을 보며 조정할 수 있는 MyBatis를 골랐습니다.',
    result: [
      '전 사원 월 급여 조회 평균 응답 8초 → 2.4초',
      '기존 쿼리와 새 쿼리의 전 사원 금액을 대조해 불일치 0건 확인 후 배포',
      '약 1,000건의 인사 데이터를 조회하고 수정하는 IBSheet 화면 개발',
      '인사/급여 출력물을 Crownix Report 리포트로 개발',
    ],
    stack: [
      'Java 11',
      'Spring Framework',
      'JPA',
      'MyBatis',
      'JavaScript (ES6)',
      'jsViews',
      'IBSheet',
      'Crownix Report',
      'PostgreSQL',
      'SVN',
    ],
    qna: [
      { q: 'JPA와 MyBatis를 어떤 기준으로 나눠 사용했나요?', a: '간단한 쿼리는 JPA로, 복잡한 쿼리는 SQL을 직접 작성할 수 있는 MyBatis로 구분해 사용했습니다.' },
      { q: '약 1,000건 규모의 인사 데이터는 어떻게 다뤘나요?', a: '화면은 IBSheet와 JavaScript로 개발했고, 서버 페이징으로 보이는 구간만 요청하게 했습니다.' },
      { q: '맡은 범위는 어디까지였나요?', a: '㈜해광 인사/평가/급여 모듈 개발에 참여했고 기여도는 15%입니다. 인사/급여 출력물은 Crownix Report로 리포트 자동화까지 구현했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'toray-sap-export',
    title: '도레이첨단소재 SAP 수출(CBO) 모듈 유지보수',
    company: '티에이케이정보시스템',
    period: '2024.03 ~ 2024.07',
    role: 'SAP 수출(CBO) 모듈 개발/운영',
    summary:
      '수출 프로세스의 데이터 처리 오류와 인터페이스 문제를 분석해 수정하고, 수출 서류 자동 생성 기능을 개선한 유지보수',
    problem:
      '기존 SAP 수출 모듈에서 데이터 처리 오류와 인터페이스 문제가 발생하고 있었고, 거래처 정보와 출력폼에도 오류가 있었습니다.',
    approach:
      '오류 원인을 분석해 ABAP 코드를 수정했고, 수출 서류 자동 생성 기능을 개선했습니다. 거래처 정보와 출력폼 오류를 정비하고 커스터마이징 요청에 대응했습니다.',
    result: [
      '수출 데이터 처리와 인터페이스 오류의 원인을 찾아 ABAP 코드 수정',
      '수출 서류 자동 생성 기능 개선',
      '거래처 정보 및 출력폼 오류 정비',
    ],
    stack: ['SAP S/4HANA', 'ABAP'],
    qna: [
      { q: '어떤 문제를 다뤘나요?', a: '수출 모듈에서 발생하던 데이터 처리 오류와 인터페이스 문제를 분석해 수정했고, 거래처 정보와 출력폼 오류를 정비했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'hanmi-payroll',
    featured: 4,
    headline: { label: '급여 계산 대상', value: '사원 약 200명' },
    title: '한미엔택 인사/급여/근태 ERP 구축',
    company: '티에이케이정보시스템',
    period: '2023.11 ~ 2024.02',
    role: 'ERP 개발자 / 기여도 20%',
    summary:
      '근태 마감부터 급여 생성까지 한 흐름으로 이어지는 급여 자동 계산 구조를 만든 프로젝트',
    flow: [
      '근태 마감 (인사담당자)',
      '급여 마스터 기준 반영',
      '"급여 마감하기" 실행',
      '급여 마감 프로시저 계산',
      '사원별 전월 급여 생성',
    ],
    problem:
      '기존에는 인사, 급여, 근태 데이터가 개별적으로 운영되어 데이터 불일치와 중복 입력 문제가 있었고, 급여 지급도 수작업으로 진행되었습니다. 급여는 한 달치 근태 데이터, 직책/직무/직종에 따라 달라지는 통상시급, 인사담당자가 조정하는 성과금 같은 기준이 맞물려야 계산되므로 근태에서 급여까지 이어지는 계산 구조가 필요했습니다.',
    approach:
      '근태 마감, 급여 마스터, 급여 마감 화면을 순서대로 연결하고 계산은 MS-SQL의 급여 마감 스토어드 프로시저에 모았습니다. 인사담당자가 급여 마스터에서 직책/직무/직종별 성과금 등을 조정하면, 프로시저가 근태 데이터와 직책/직무/직종별 통상시급에 이 기준을 합쳐 산식을 계산하며, 근태 마감을 마친 뒤 급여 마감 화면에서 "급여 마감하기"를 누르면 사원별 전월 급여가 생성됩니다. 급여 마감 화면은 마감 전에는 마감취소 버튼을 비활성화하고 마감 후에 활성화하도록 마감 상태에 따라 버튼을 전환해, 마감하지 않은 상태에서 취소가 실행되는 일을 막았습니다.',
    result: [
      '"급여 마감하기" 한 번으로 사원 약 200명의 전월 급여 생성, 수작업 급여 계산을 대체',
      '따로 관리하던 인사/급여/근태 데이터를 ERP로 통합해 데이터 불일치와 중복 입력 문제 해결',
      '마감 상태에 따른 버튼 활성/비활성 제어로 마감/마감취소 오조작 방지',
      '출퇴근 기록, 연차, 휴가 신청 기능 개선',
      '관리자용 근태 현황 리포트 추가',
    ],
    stack: [
      'Java 1.8',
      'Spring Framework',
      'JPA',
      'MyBatis',
      'JavaScript (ES6)',
      'MS-SQL',
      '스토어드 프로시저',
      'MyBuilder',
      'SVN',
    ],
    qna: [
      { q: '급여 산식을 Java가 아닌 DB 프로시저에 둔 이유는 무엇인가요?', a: '급여 계산에는 한 달치 근태 데이터, 직책/직무/직종별 통상시급, 급여 마스터에서 조정한 성과금 등이 모두 필요합니다. 이 데이터를 DB에서 종합해 한 번에 계산하도록 MS-SQL 프로시저에 모았고, "급여 마감하기" 한 번으로 사원들의 전월 급여가 생성되도록 했습니다.' },
      { q: '급여 마감은 어떤 순서로 진행되나요?', a: '인사담당자가 근태 마감을 진행한 뒤 급여 마감 화면에서 "급여 마감하기"를 누르면 급여 마감 프로시저가 실행됩니다. 마감 전에는 마감취소 버튼이 비활성화되고, 마감 후에 활성화됩니다.' },
      { q: '인사담당자는 급여 기준을 어디서 조정하나요?', a: '급여 마스터 화면에서 직책/직무/직종별 성과금 등의 금액을 조정할 수 있습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'kfa-evaluation',
    title: '대한축구협회 인사평가 시스템 구축',
    company: '티에이케이정보시스템',
    period: '2023.10 ~ 2024.02',
    role: 'ERP 개발자 / 기여도 30% / Nexacro 화면 설계 주도',
    summary:
      '수작업으로 하던 인사평가를 다면 평가와 점수 산정, 보고서 출력까지 시스템 안에서 처리하도록 전산화한 프로젝트',
    flow: [
      '평가 데이터 입력',
      '평가 지표/점수 산정 (다면 평가)',
      '보고서 출력',
      '분석 리포트',
    ],
    problem:
      '인사평가가 수작업으로 이루어져 업무 부담이 컸고, 협회의 인사 정책에 맞는 평가 지표와 상사/동료/자기 평가를 아우르는 체계가 필요했습니다.',
    approach:
      '평가 데이터 입력, 계산, 보고서 출력까지 전 과정을 ERP 시스템 안에서 처리하도록 구성했습니다. 대한축구협회의 인사 정책을 반영한 맞춤형 평가 지표와 점수 산정 알고리즘을 개발하고, 상사/동료/자기 평가를 포함한 다면 평가를 구현했습니다. 프론트엔드는 Nexacro로 화면 설계를 주도했습니다.',
    result: [
      '수작업이던 평가를 입력, 점수 계산, 보고서 출력까지 시스템 안에서 처리',
      '협회 인사 정책에 맞춘 평가 지표와 상사/동료/자기 다면 평가 점수 계산 로직 개발',
      'Nexacro 화면 설계 주도',
      '평가 결과를 보는 분석 리포트와 관리자 기능 개발',
    ],
    stack: [
      'Java 1.8',
      'JavaScript (ES6)',
      'MyBatis',
      'NEXACRO',
      'Oracle 11g',
      'SVN',
    ],
    qna: [
      { q: '다면 평가는 어떻게 구성했나요?', a: '상사/동료/자기 평가를 포함한 다면 평가로 구성했고, 협회의 인사 정책을 반영한 맞춤형 평가 지표와 점수 산정 알고리즘을 개발했습니다.' },
      { q: '맡은 역할은 무엇이었나요?', a: '기여도 30%로 개발에 참여했고, Nexacro를 이용한 프론트엔드 화면 설계를 주도했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'cosmo-hr',
    title: '코스모신소재 인사 모듈 유지보수',
    company: '티에이케이정보시스템',
    period: '2023.05 ~ 2024.02',
    role: '인사(HR) 모듈 유지보수 및 기능 개선',
    summary:
      '반복 업무를 자동화해 업무 처리 속도를 개선하고 연말정산/급여 기준 변경에 대응한 유지보수',
    headline: { label: '반복 업무 처리 속도', value: '평균 20% 이상 개선' },
    problem:
      '반복적으로 수행되던 업무가 많아 처리 속도에 한계가 있었고, 데이터 입력 오류도 발생하고 있었습니다.',
    approach:
      '반복 업무를 자동화하고 데이터 입력 오류를 줄이는 방향으로 기능을 개선했으며, 연말정산 로직 개선과 급여 계산 기준 변경에도 대응했습니다. 대사우 홈페이지 개발과 유지보수도 함께 수행했습니다.',
    result: [
      '반복 업무 자동화로 업무 처리 속도 평균 20% 이상 개선 (사용자 설문 기준)',
      '연말정산 로직 개선, 급여 계산 기준 변경 대응',
      '대사우 홈페이지 개발 및 유지보수 수행',
    ],
    stack: [
      'Java 1.8',
      'Spring Framework',
      'JPA',
      'MyBatis',
      'JavaScript (ES6)',
      'MS-SQL',
      'MyBuilder',
      'SVN',
    ],
    qna: [
      { q: '"평균 20% 이상 개선"은 어떻게 확인했나요?', a: '사용자 설문을 통해 업무 처리 속도 개선 정도를 확인했습니다.' },
      { q: '유지보수에서 어떤 업무를 맡았나요?', a: '반복 업무 자동화, 연말정산 로직 개선, 급여 계산 기준 변경 대응을 맡았고, 대사우 홈페이지도 개발/유지보수했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'nextgen-erp',
    note: '정식 오픈 전 프로젝트입니다.',
    title: '자사 차세대 ERP 인사/급여/근태 모듈 개발',
    company: '티에이케이정보시스템',
    period: '2023.05 ~ 2023.12',
    role: 'ERP 개발자 / 기여도 30%',
    summary:
      'Spring Boot와 JPA 기반의 차세대 ERP에서 인사 모듈을 개발하고 다른 시스템과 연동한 프로젝트 (정식 오픈 전)',
    problem:
      '자사 ERP를 차세대 구조로 새로 구축하면서 인사/급여/근태 모듈을 신규 인프라 위에서 안정적으로 전환해야 했고, 다른 시스템과의 연동도 필요했습니다.',
    approach:
      '사내 R&D팀이 구성한 Spring Boot/JPA 기반 구조 위에서 인사 모듈을 개발하고 RESTful API를 설계해 다른 시스템과 연동했습니다. 직원 정보 등록/수정/조회와 출퇴근 기록, 연차/휴가 신청, 근태 승인 프로세스를 개선했고, 급여와 성과 평가 모듈을 연계해 자동 급여 계산과 성과 평가 반영 구조를 만들었습니다.',
    result: [
      '신규 ERP 인프라 위에 인사 모듈 개발 (정식 오픈 전)',
      'RESTful API 설계로 다른 시스템과의 연동 구현',
      '직원 정보 등록/수정/조회 기능 개발',
      '근태 승인 프로세스 개선',
      '급여 및 성과 평가 모듈 연계로 자동 급여 계산과 성과 평가 반영 구축',
    ],
    stack: [
      'Java 1.8',
      'Spring Framework',
      'JPA',
      'MyBatis',
      'RESTful API',
      'JavaScript (ES6)',
      'MS-SQL',
      'Git',
    ],
    qna: [
      { q: 'Spring Boot와 JPA는 직접 선택한 기술인가요?', a: '아닙니다. 사내 R&D팀이 구성한 차세대 ERP 기반 구조(Spring Boot/JPA)를 따랐고, 저는 그 위에서 인사/급여/근태 모듈 개발을 담당했습니다.' },
      { q: '맡은 기능은 무엇이었나요?', a: '인사/급여/근태 모듈 개발을 담당했고(기여도 30%), 직원 정보 등록/수정/조회와 출퇴근 기록, 연차/휴가 신청, 근태 승인 프로세스를 개선했습니다. 급여와 성과 평가 모듈을 연계해 자동 급여 계산과 평가 반영도 구현했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'plantyfarm-erp',
    title: '플랜티팜 구매/물류/영업 ERP 구축',
    company: '티에이케이정보시스템',
    period: '2022.11 ~ 2023.02',
    role: 'ERP 개발자 / 기여도 20%',
    summary:
      '실시간 재고 추적부터 고객 주문-출고까지 하나의 흐름으로 묶은 구매/물류/영업 모듈 구축',
    problem:
      '구매/물류/영업 모듈을 새로 구축하면서 부서별 수불 관리, 재고 추적, 고객 주문부터 출고까지의 흐름을 하나의 시스템으로 묶어야 했습니다.',
    approach:
      'K-Studio와 MS-SQL로 구매/물류/영업 모듈을 개발했습니다. 실시간 재고 추적 시스템을 만들고 물류 흐름을 시각화했으며, 고객 주문부터 출고까지 일원화된 시스템을 도입하고 매출 데이터 분석 기능을 추가했습니다.',
    result: [
      '고객 주문부터 출고까지 한 흐름으로 처리하는 화면 개발',
      '부서별 수불 관리와 실시간 재고 조회 개발',
      '물류 흐름을 시각화한 화면과 매출 데이터 분석 기능 추가',
    ],
    stack: ['K-Studio', 'MS-SQL'],
    qna: [
      { q: '맡은 범위는 어디까지였나요?', a: '구매/물류/영업 모듈 개발에 참여했고(기여도 20%), 실시간 재고 추적, 고객 주문부터 출고까지의 흐름 일원화, 매출 데이터 분석 기능을 구현했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'cosmo-hr-build',
    headline: { label: '고객 설문 업무 효율', value: '약 60% 개선' },
    title: '코스모신소재 인사/급여/근태/평가/채용 모듈 구축',
    company: '티에이케이정보시스템',
    period: '2022.07 ~ 2023.04',
    role: 'ERP 개발자 / 기여도 30%',
    summary:
      '10개월 동안 기획부터 개발, 테스트, 운영 안정화까지 참여한 인사/급여 통합 구축 프로젝트',
    flow: [
      '기획',
      '개발',
      '테스트',
      '운영 안정화',
      '사용자 교육 및 피드백 반영',
    ],
    problem:
      '인사, 급여, 근태, 평가, 채용 데이터를 통합 관리하는 시스템이 필요했고, 급여는 공제 항목 반영과 연말정산, 상여금 지급 프로세스까지 자동화해야 했습니다.',
    approach:
      '직원 정보, 근태, 평가 데이터를 통합 관리하는 시스템을 구축하고 조직도 및 직급별 권한 관리 기능을 추가했습니다. 급여 계산을 자동화하면서 공제 항목을 반영했고, 연말정산과 상여금 지급 프로세스를 개선했으며, 직원 이력과 급여 등 HR 데이터 분석 기능과 맞춤형 리포트 생성 기능을 더했습니다. 기능 테스트와 사용자 피드백을 바탕으로 개선을 주도했습니다. 많은 사원 정보를 읽는 급여/근태 프로시저는 직장 선배에게 SQL 피드백을 받아 튜닝했습니다.',
    result: [
      '종료 후 고객 설문에서 업무 효율 약 60% 개선',
      '10개월 안에 구축을 마치고, 납기가 촉박한 프로그램도 기한 안에 인도',
      '직원 약 300명의 HR 데이터 통합 관리(실사용자 10명 이내)와 조직도/직급별 권한 관리',
      '공제 항목을 반영한 급여 자동 계산, 연말정산과 상여금 지급 흐름 개선',
      '급여/근태 프로시저 튜닝: 인덱스 컬럼에 함수를 쓴 조건 제거, 반복되는 서브쿼리를 한 번의 조회로 통합, 상관 서브쿼리를 조인과 EXISTS로 변경',
      'HR 데이터 분석과 맞춤형 리포트 기능 개발',
      '사용자 교육과 피드백 반영',
    ],
    stack: [
      'Java 1.8',
      'Spring Framework',
      'JPA',
      'MyBatis',
      'JavaScript (ES6)',
      'MS-SQL',
      '스토어드 프로시저',
      'MyBuilder',
      'SVN',
    ],
    qna: [
      { q: '급여/근태 프로시저는 어떻게 튜닝했나요?', a: '직장 선배에게 SQL 피드백을 받으며 고쳤습니다. 조건절에서 인덱스 컬럼에 함수를 쓰면 인덱스를 제대로 타지 못하므로, 앞 글자를 잘라 비교하던 조건을 LIKE로 바꾸는 식으로 정리했습니다. 같은 테이블을 여러 번 읽던 서브쿼리는 CASE 문으로 한 번에 읽게 합쳤고, 행마다 반복 실행되던 상관 서브쿼리는 조인이나 EXISTS로 풀었습니다. 필요한 컬럼만 조회하고, 조인 순서는 실행 계획을 보고 조정했습니다.' },
      { q: '구축 과정에서 어떤 역할을 했나요?', a: '기여도 30%로 인사/급여/근태/평가/채용 모듈 개발에 참여했고, 기획부터 개발, 테스트, 운영 안정화까지 전 과정에 함께했습니다. 기능 테스트와 사용자 피드백을 바탕으로 한 개선을 주도했습니다.' },
      { q: '권한 관리는 어떻게 구성했나요?', a: '조직도와 직급별로 권한을 나누는 관리 기능을 추가했습니다.' },
    ],
    isPrivate: true,
  },
  {
    id: 'movie-web-service',
    kind: 'personal',
    title: '영화 정보 웹 서비스',
    period: '2024.10 ~ 2024.11',
    role: '1인 개발 / 인프런 강의 수강 후 직접 확장',
    summary:
      'TMDB API로 영화 정보를 보여주는 웹 서비스를 강의로 익힌 뒤, 강의에 없던 기능과 예외 처리를 직접 추가한 개인 프로젝트',
    problem:
      '인프런 John Ahn 강사님의 Movie_React 강의 내용만으로는 회원탈퇴, 중복 가입, 탈퇴한 회원의 댓글처럼 실제 서비스에서 생기는 예외 상황이 다뤄지지 않았습니다.',
    approach:
      'React 클라이언트와 Node.js/MongoDB 서버를 구성하고 RESTful API로 TMDB의 영화 정보를 불러왔습니다. 강의에 없던 회원탈퇴, 회원가입 시 중복 이메일 예외처리, 회원정보 수정, 댓글 삭제와 탈퇴한 회원의 댓글 삭제 예외처리, 영화 카드에 마우스를 올리면 제목/평점/소개글을 보여주는 기능, 유효하지 않은 페이지 예외처리를 직접 개발했습니다. 기능을 추가할 때마다 릴리즈 노트를 작성해 언제 어떤 기능을 개발했는지 기록했습니다.',
    result: [
      '로그인, 회원가입, 회원정보 수정, 회원탈퇴 구현',
      '좋아요/싫어요, 댓글/대댓글, 영화 즐겨찾기 기능 구현',
      '중복 이메일, 삭제된 댓글, 탈퇴한 회원의 댓글, 잘못된 페이지 주소에 대한 예외 처리',
      '기능별 릴리즈 노트 작성 및 GitHub 코드 공개',
    ],
    note:
      '배포본은 GitHub Pages(정적 호스팅)에 올라가 있어서, 로그인/댓글/좋아요처럼 서버가 필요한 기능은 로컬 개발 환경에서만 동작합니다.',
    screenshots: [
      { src: movieHome, small: movieHomeSm, caption: '메인 화면', width: 1280, height: 608 },
      { src: movieHover, caption: '영화 카드에 마우스를 올리면 제목, 평점, 소개글 표시', width: 1280, height: 594 },
      { src: movieDetail, caption: '영화 상세 정보 화면', width: 1280, height: 608 },
    ],
    stack: ['React', 'React Router', 'Node.js', 'MongoDB', 'RESTful API', 'TMDB API'],
    links: [
      { label: 'Live', url: 'https://iokl1004.github.io/John_Ahn_POP_Movie_React/' },
      { label: 'GitHub', url: 'https://github.com/iokl1004/John_Ahn_POP_Movie_React' },
    ],
    isPrivate: false,
  },
]
