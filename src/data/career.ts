// 홈의 경력: 회사마다 맡은 프로젝트를 펼쳐 보여 줍니다. 내용은 경력기술서와 자기소개서에 적은 사실만 씁니다
export type Work = {
  id?: string // 케이스 스터디가 있으면 projects.ts의 id
  title: string
  period: string
  share: string
  stack: string[]
  did?: [string, string][] // [머리말, 내용]
  line?: string // 짧게 보여 줄 프로젝트: 한두 문장. did 대신 씁니다
  solved?: { problem: string; why?: string; solution: string; result: string } // why: 다른 방법 대신 이 방법을 고른 이유
}

export type Job = { company: string; role: string; period: string; summary: string; works: Work[] }

export const jobs: Job[] = [
  {
    company: '사람누리',
    role: '급여팀 책임',
    period: '2025.12 ~ 2026.06',
    summary: '클라우드/구축형 HR 플랫폼 회사에서 고객사 인사/평가/급여 ERP를 개발했습니다.',
    works: [
      {
        id: 'haegwang-hr',
        title: '㈜해광 인사/평가/급여 ERP 개발',
        period: '2025.12 ~ 2026.04',
        share: 'ERP 개발자, 기여도 15%',
        stack: ['Java 11', 'Spring', 'JPA', 'MyBatis', 'PostgreSQL', 'IBSheet', 'Crownix Report'],
        solved: {
          problem: '전 사원 월 급여 조회에 평균 8초가 걸렸습니다. 서버 로그에서 사원마다 같은 쿼리가 반복되는 JPA N+1을 확인했습니다.',
          why: 'JPA fetch join은 컬렉션 여러 개를 함께 가져오기 어렵고 페이징에도 제약이 있어, 조인과 조건을 SQL로 직접 조정할 수 있는 MyBatis를 골랐습니다.',
          solution: 'MyBatis 조인 쿼리 한 번으로 바꾸고, 실행 계획에서 풀 스캔이 나던 조건 컬럼에 인덱스를 추가했습니다. 화면은 서버 페이징으로 보이는 구간만 요청합니다.',
          result: '평균 응답 8초 → 2.4초. 기존 쿼리와 전 사원 금액을 대조해 불일치 0건을 확인한 뒤 배포했습니다.',
        },
        did: [
          ['데이터 접근 기준', '단순 조회와 저장은 JPA, 조건이 복잡한 조회는 MyBatis로 나누는 기준을 정리해 팀에 공유'],
          ['인사 화면', '약 1,000건의 인사 데이터를 IBSheet 그리드에서 조회하고 수정하는 화면 개발'],
          ['출력물', '인사/급여 출력물을 Crownix Report 리포트로 개발'],
        ],
      },
    ],
  },
  {
    company: '티에이케이정보시스템',
    role: 'SM2팀 주임',
    period: '2022.04 ~ 2024.07',
    summary: '도레이첨단소재 IT 계열사에서 ERP 구축 5건과 운영 2건을 맡았습니다. 인사 모듈 프로시저를 100개 넘게 작성했습니다.',
    works: [
      {
        id: 'hanmi-payroll',
        title: '한미엔택 인사/급여/근태 ERP 구축',
        period: '2023.11 ~ 2024.02',
        share: 'ERP 개발자, 기여도 20%',
        stack: ['Java', 'Spring', 'JPA', 'MyBatis', 'MS-SQL 프로시저', 'MyBuilder'],
        solved: {
          problem: '인사, 급여, 근태 데이터가 따로 관리돼 값이 어긋났고 급여는 수작업으로 계산했습니다.',
          solution: '근태 마감, 급여 마스터, 급여 마감 화면을 순서대로 잇고, 흩어진 계산을 급여 마감 프로시저 한 곳에 모았습니다.',
          result: '"급여 마감하기" 한 번으로 사원 약 200명의 전월 급여를 생성합니다.',
        },
        did: [
          ['급여 마감 프로시저', '한 달치 근태, 직책/직무/직종별 통상시급, 급여 마스터의 성과금 기준을 합쳐 산식 계산'],
          ['마감 상태 제어', '마감 상태에 따라 마감과 마감취소 버튼을 전환해, 마감 전에 취소가 실행되는 일을 차단'],
          ['근태 화면', '출퇴근 기록과 연차/휴가 신청 개선, 관리자용 근태 현황 리포트 추가'],
        ],
      },
      {
        id: 'cosmo-hr-build',
        title: '코스모신소재 인사/급여/근태/평가/채용 모듈 구축',
        period: '2022.07 ~ 2023.04',
        share: 'ERP 개발자, 기여도 30%',
        stack: ['Java', 'Spring', 'JPA', 'MyBatis', 'MS-SQL 프로시저', 'MyBuilder'],
        solved: {
          problem: '인사, 급여, 근태, 평가, 채용 데이터를 한곳에서 관리할 시스템이 필요했고, 급여는 공제, 연말정산, 상여금까지 이어서 처리해야 했습니다.',
          solution: '직원 정보, 근태, 평가 데이터를 통합하고 공제 항목을 반영해 급여를 자동으로 계산하게 했습니다. 조직도와 직급에 따라 볼 수 있는 범위도 나눴습니다.',
          result: '종료 후 고객 설문에서 업무 효율 약 60% 개선. 직원 약 300명 규모를 10개월 동안 구축했고, 납기가 촉박한 프로그램도 기한 안에 인도했습니다.',
        },
        did: [
          ['프로시저 튜닝', '직장 선배에게 SQL 피드백을 받아 급여/근태 프로시저 개선. 인덱스 컬럼에 함수를 쓴 조건을 없애고, 반복되는 서브쿼리를 한 번의 조회로 합치고, 상관 서브쿼리를 조인과 EXISTS로 변경'],
          ['급여', '연말정산과 상여금 지급 흐름 개선'],
          ['구축부터 안정화까지', '기획, 개발, 테스트, 운영 안정화에 참여하고 사용자 교육과 피드백 반영까지 진행'],
        ],
      },
      {
        id: 'kfa-evaluation',
        title: '대한축구협회 인사평가 시스템 구축',
        period: '2023.10 ~ 2024.02',
        share: 'ERP 개발자, 기여도 30%, Nexacro 화면 설계 주도',
        stack: ['Java', 'MyBatis', 'Nexacro', 'Oracle 11g'],
        line: '수작업이던 인사평가를 입력, 상사/동료/자기 다면 평가 점수 계산, 보고서 출력까지 시스템 안에서 처리하게 했습니다.',
      },
      {
        id: 'nextgen-erp',
        title: '자사 차세대 ERP 인사/급여/근태 모듈 개발',
        period: '2023.05 ~ 2023.12',
        share: 'ERP 개발자, 기여도 30%, 정식 오픈 전',
        stack: ['Spring Boot', 'JPA', 'MyBatis', 'MS-SQL', 'REST API', 'Git'],
        line: '출퇴근, 연차/휴가, 근태 승인 흐름을 개발하고 성과 평가 결과를 급여 계산에 반영했습니다. 다른 시스템과 주고받는 REST API도 설계했습니다.',
      },
      {
        id: 'plantyfarm-erp',
        title: '플랜티팜 구매/물류/영업 ERP 구축',
        period: '2022.11 ~ 2023.02',
        share: 'ERP 개발자, 기여도 20%',
        stack: ['K-Studio', 'MS-SQL'],
        line: '고객 주문부터 출고까지 한 흐름으로 처리하는 화면과 부서별 수불, 실시간 재고 조회, 매출 분석 화면을 개발했습니다.',
      },
      {
        id: 'cosmo-hr',
        title: '코스모신소재 인사 모듈 운영',
        period: '2023.05 ~ 2024.02',
        share: '운영과 기능 개선',
        stack: ['Java', 'Spring', 'JPA', 'MyBatis', 'MS-SQL'],
        line: '반복 업무를 자동화해 처리 속도를 평균 20% 이상 개선했습니다(사용자 설문 기준). 연말정산 로직과 급여 계산 기준 변경도 반영했습니다.',
      },
      {
        id: 'toray-sap-export',
        title: '도레이첨단소재 SAP 수출(CBO) 모듈 운영',
        period: '2024.03 ~ 2024.07',
        share: '운영과 개발',
        stack: ['SAP S/4HANA', 'ABAP'],
        line: '수출 데이터 처리와 인터페이스 오류의 원인을 찾아 ABAP 코드를 수정하고, 수출 서류 자동 생성 기능을 개선했습니다.',
      },
    ],
  },
  {
    company: '새연에스엔에스',
    role: 'RPA 운영/개발팀 사원',
    period: '2020.11 ~ 2021.11',
    summary: 'EY한영회계법인의 반복 업무를 RPA로 자동화하고 운영했습니다.',
    works: [
      {
        title: 'EY한영회계법인 HR/BD/Assurance팀 RPA 개발과 운영',
        period: '2020.11 ~ 2021.11',
        share: '운영 담당 1인',
        stack: ['Peon (RPA)'],
        did: [
          ['운영', '3개 팀의 봇 6대와 RPA 업무 43개를 혼자 운영'],
          ['개발', '넘겨받은 33개에 더해 현업 요청 10개를 새로 개발'],
          ['예시', 'DART 기업 보고서 같은 회계 자료를 내려받아 보고서로 만들고 사내 파일 서버로 옮기는 자동화'],
        ],
      },
    ],
  },
]
