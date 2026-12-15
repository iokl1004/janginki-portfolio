export type PersonalProject = {
  title: string
  period: string
  tag: string // 성격: 강의 실습 / 개인 학습 등
  description: string
  live?: string
  repo?: string
  detail?: string // 상세 페이지가 있으면 projects.ts의 id
}

// 최신순. 접속이 안 되는 링크는 live 줄을 지우면 버튼이 사라집니다.
export const personalProjects: PersonalProject[] = [
  {
    title: '영화 정보 웹 서비스 (React & Node.js)',
    period: '2024.10 ~ 2024.11',
    tag: '인프런 강의 실습 후 직접 확장',
    description: '강의에 없던 회원 탈퇴, 중복 이메일 등의 예외 처리를 직접 추가',
    live: 'https://iokl1004.github.io/John_Ahn_POP_Movie_React/',
    repo: 'https://github.com/iokl1004/John_Ahn_POP_Movie_React',
    detail: 'movie-web-service',
  },
  {
    title: '영화 소개 Movie App',
    period: '2022.02',
    tag: '개인 학습',
    description: '영화 소개 데이터를 크롤링해 만든 Movie App 홈페이지',
    live: 'https://iokl1004.github.io/react-movie/',
    repo: 'https://github.com/iokl1004/react-movie',
  },
  {
    title: '간단한 게시판 블로그',
    period: '2022.02',
    tag: '개인 학습',
    description: 'React.js로 만든 간단한 게시판 블로그 페이지',
    repo: 'https://github.com/iokl1004/react-simple-blog',
  },
  {
    title: 'ToDoList',
    period: '2022.02',
    tag: '개인 학습',
    description: 'React.js로 만든 간단한 ToDoList 홈페이지',
    live: 'https://iokl1004.github.io/mashup-todolist',
    repo: 'https://github.com/iokl1004/mashup-todolist',
  },
]
