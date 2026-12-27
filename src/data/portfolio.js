export const skills = [
  { label: "HTML5", icon: "html5" },
  { label: "CSS3 / SCSS", icon: "css3", secondIcon: "sass" },
  { label: "JavaScript", icon: "javascript" },
  { label: "React", icon: "react" },
  { label: "JSP", icon: "java" },
  { label: "AG Grid", icon: "grid" },
  { label: "Highcharts", icon: "chart" },
];

export const projects = [
  {
    no: "01",
    category: "AI SERVICE · WEB APPLICATION",
    title: "EX-GPT",
    client: "한국도로공사 AI 업무지원 시스템",
    desc: "React 사용자 화면과 JSP 관리자 화면을 퍼블리싱하고, 라이트·다크 테마와 반응형 화면을 작업했습니다.",
    tags: ["React", "SCSS", "반응형"],
    type: "ex",
    link: "https://heewon7254.github.io/ex-prj/",
  },
  {
    no: "02",
    category: "DATA PLATFORM · ADMIN",
    title: "통합메타관리시스템",
    client: "한국철도공사",
    desc: "통합검색, 메타관리, 대시보드 등 약 38개 관리자 화면을 단독으로 퍼블리싱했습니다.",
    tags: ["AG Grid", "Highcharts", "관리자"],
    type: "korail",
    link: "https://heewon7254.github.io/korail-prj/",
  },
  {
    no: "03",
    category: "SAAS · CONTENT MANAGEMENT",
    title: "사내 SaaS CMS",
    client: "블록형 콘텐츠 편집 시스템",
    desc: "메뉴·콘텐츠·팝업 관리 화면과 누구나 쉽게 콘텐츠를 구성할 수 있는 블록형 편집 UI를 작업했습니다.",
    tags: ["CMS", "UI 컴포넌트", "에디터"],
    type: "cms",
  },
  {
    no: "04",
    category: "TOURISM · RESPONSIVE WEB",
    title: "평창·횡성 반값여행",
    client: "지역 관광 서비스",
    desc: "PC·모바일·키오스크 화면을 퍼블리싱하고 운영에 따른 배너, 팝업, 문구 변경을 반영했습니다.",
    tags: ["반응형", "키오스크", "운영"],
    type: "travel",
    link: "https://pc.halftrip.kr/",
  },
];

export const projectDetails = {
  ex: {
    period: "2025.08부터 참여",
    role: "사용자 및 관리자 화면 퍼블리싱",
    overview:
      "한국도로공사의 AI 업무지원 서비스에서 사용자와 관리자 화면을 작업했습니다.",
    work: [
      "React 기반 사용자 화면 구조와 UI 상태를 작업하고 드래그 앤 드롭 및 국정감사 모드 관련 UI를 구현했습니다.",
      "공통 스타일과 라이트·다크 테마 구조를 작업하고 반응형 화면과 접근성을 검토했습니다.",
      "JSP 기반 관리자 개별 화면을 퍼블리싱하고 1차 결과물을 전달했습니다.",
    ],
    tech: "React · Vite · Zustand · SCSS · JSP",
  },
  korail: {
    period: "2024.08 – 2024.12",
    role: "관리자 화면 단독 퍼블리싱",
    overview:
      "한국철도공사 통합메타관리시스템의 데이터 관리와 조회를 위한 관리자 화면을 만들었습니다.",
    work: [
      "통합검색, 메타관리, 대시보드, 통계 등 약 38개 관리자 화면을 단독 퍼블리싱했습니다.",
      "AG Grid와 Highcharts를 화면별로 커스터마이징하여 데이터 조회와 시각화 화면을 작업했습니다.",
      "고정형 관리자 레이아웃과 화면 인터랙션을 구현했습니다.",
    ],
    tech: "HTML · CSS · JavaScript · AG Grid · Highcharts",
  },
  cms: {
    period: "임팩시스 재직 중",
    role: "CMS 관리자 화면 및 콘텐츠 편집 UI",
    overview:
      "메뉴, 콘텐츠, 팝업 등을 관리하는 사내 SaaS CMS 화면을 작업했습니다.",
    work: [
      "일반 사용자도 여백과 이미지를 활용해 콘텐츠를 구성할 수 있는 블록형 편집 UI를 작업했습니다.",
      "버튼, 입력, 선택 등 공통 컴포넌트의 용도와 속성을 정리했습니다.",
      "좌석·대관·공연 등 예약 유형별 사용자 흐름과 필요한 화면 속성을 정리하고 예약 현황 UI를 개선했습니다.",
    ],
    tech: "Next.js · React · TypeScript · Tailwind CSS · TipTap",
  },
  travel: {
    period: "임팩시스 재직 중",
    role: "사용자 화면 퍼블리싱 및 운영",
    overview:
      "평창과 횡성의 반값여행 서비스에서 여러 이용 환경에 맞는 화면을 작업했습니다.",
    work: [
      "PC와 모바일 사용자 화면 및 현장 키오스크 화면을 퍼블리싱했습니다.",
      "서비스 운영에 따라 지역별 문구, 배너, 팝업과 푸터를 수정했습니다.",
      "PC·모바일 화면을 검수하고 운영 중 발생한 UI 변경에 대응했습니다.",
    ],
    tech: "HTML · CSS · JavaScript · JSP · 반응형 웹",
  },
};
