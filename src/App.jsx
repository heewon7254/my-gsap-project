import React, { useEffect, useState } from 'react';
import profilePhoto from './assets/img/profile-black-knit.png';
import exScreenshot from './assets/img/projects/ex.png';
import korailScreenshot from './assets/img/projects/korail.png';
import korailDetailScreenshot from './assets/img/projects/korail-detail.png';
import travelScreenshot from './assets/img/projects/travel.png';

const skills = [
  { label: 'HTML5', icon: 'html5' },
  { label: 'CSS3 / SCSS', icon: 'css3', secondIcon: 'sass' },
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'React', icon: 'react' },
  { label: 'JSP', icon: 'java' },
  { label: 'AG Grid', icon: 'grid' },
  { label: 'Highcharts', icon: 'chart' },
];

const projects = [
  { no:'01', category:'AI SERVICE · WEB APPLICATION', title:'EX-GPT', client:'한국도로공사 AI 업무지원 시스템', desc:'React 사용자 화면과 JSP 관리자 화면을 퍼블리싱하고, 라이트·다크 테마와 반응형 화면을 작업했습니다.', tags:['React','SCSS','반응형'], type:'ex', link:'https://heewon7254.github.io/ex-prj/' },
  { no:'02', category:'DATA PLATFORM · ADMIN', title:'통합메타관리시스템', client:'한국철도공사', desc:'통합검색, 메타관리, 대시보드 등 약 38개 관리자 화면을 단독으로 퍼블리싱했습니다.', tags:['AG Grid','Highcharts','관리자'], type:'korail', link:'https://heewon7254.github.io/korail-prj/' },
  { no:'03', category:'SAAS · CONTENT MANAGEMENT', title:'사내 SaaS CMS', client:'블록형 콘텐츠 편집 시스템', desc:'메뉴·콘텐츠·팝업 관리 화면과 누구나 쉽게 콘텐츠를 구성할 수 있는 블록형 편집 UI를 작업했습니다.', tags:['CMS','UI 컴포넌트','에디터'], type:'cms' },
  { no:'04', category:'TOURISM · RESPONSIVE WEB', title:'평창·횡성 반값여행', client:'지역 관광 서비스', desc:'PC·모바일·키오스크 화면을 퍼블리싱하고 운영에 따른 배너, 팝업, 문구 변경을 반영했습니다.', tags:['반응형','키오스크','운영'], type:'travel', link:'https://pc.halftrip.kr/' },
];

const projectDetails = {
 ex: { period: '2025.08부터 참여', role: '사용자 및 관리자 화면 퍼블리싱', overview: '한국도로공사의 AI 업무지원 서비스에서 사용자와 관리자 화면을 작업했습니다.', work: ['React 기반 사용자 화면 구조와 UI 상태를 작업하고 드래그 앤 드롭 및 국정감사 모드 관련 UI를 구현했습니다.', '공통 스타일과 라이트·다크 테마 구조를 작업하고 반응형 화면과 접근성을 검토했습니다.', 'JSP 기반 관리자 개별 화면을 퍼블리싱하고 1차 결과물을 전달했습니다.'], tech: 'React · Vite · Zustand · SCSS · JSP' },
 korail: { period: '2024.08 – 2024.12', role: '관리자 화면 단독 퍼블리싱', overview: '한국철도공사 통합메타관리시스템의 데이터 관리와 조회를 위한 관리자 화면을 만들었습니다.', work: ['통합검색, 메타관리, 대시보드, 통계 등 약 38개 관리자 화면을 단독 퍼블리싱했습니다.', 'AG Grid와 Highcharts를 화면별로 커스터마이징하여 데이터 조회와 시각화 화면을 작업했습니다.', '고정형 관리자 레이아웃과 화면 인터랙션을 구현했습니다.'], tech: 'HTML · CSS · JavaScript · AG Grid · Highcharts' },
 cms: { period: '임팩시스 재직 중', role: 'CMS 관리자 화면 및 콘텐츠 편집 UI', overview: '메뉴, 콘텐츠, 팝업 등을 관리하는 사내 SaaS CMS 화면을 작업했습니다.', work: ['일반 사용자도 여백과 이미지를 활용해 콘텐츠를 구성할 수 있는 블록형 편집 UI를 작업했습니다.', '버튼, 입력, 선택 등 공통 컴포넌트의 용도와 속성을 정리했습니다.', '좌석·대관·공연 등 예약 유형별 사용자 흐름과 필요한 화면 속성을 정리하고 예약 현황 UI를 개선했습니다.'], tech: 'Next.js · React · TypeScript · Tailwind CSS · TipTap' },
 travel: { period: '임팩시스 재직 중', role: '사용자 화면 퍼블리싱 및 운영', overview: '평창과 횡성의 반값여행 서비스에서 여러 이용 환경에 맞는 화면을 작업했습니다.', work: ['PC와 모바일 사용자 화면 및 현장 키오스크 화면을 퍼블리싱했습니다.', '서비스 운영에 따라 지역별 문구, 배너, 팝업과 푸터를 수정했습니다.', 'PC·모바일 화면을 검수하고 운영 중 발생한 UI 변경에 대응했습니다.'], tech: 'HTML · CSS · JavaScript · JSP · 반응형 웹' },
};

function ProjectDetail({ project }) {
 const detail = projectDetails[project.type];
 return <><header className="header"><div className="shell header-inner"><a className="brand" href="#work">HEEWON<span>.</span></a><a className="detail-back" href="#work">← 프로젝트 목록</a></div></header><main className="detail-page"><div className="shell"><a className="detail-back" href="#work">← 목록으로 돌아가기</a><div className="detail-heading"><div className="eyebrow">{project.category}</div><h1>{project.title}</h1><p>{project.client}</p></div><div className="detail-layout"><div><div className="detail-preview">{project.type === 'korail' ? <img className="detail-full-screenshot" src={korailDetailScreenshot} alt="한국철도공사 통합메타 관리 시스템의 검색과 대시보드 화면" /> : <div aria-hidden="true"><Preview type={project.type}/></div>}</div><section className="detail-section"><h2>프로젝트 소개</h2><p>{detail.overview}</p></section><section className="detail-section"><h2>주요 작업</h2><ul>{detail.work.map(item => <li key={item}>{item}</li>)}</ul></section></div><aside className="detail-aside"><div><span>참여 기간</span><strong>{detail.period}</strong></div><div><span>담당 역할</span><strong>{detail.role}</strong></div><div><span>사용 기술</span><strong>{detail.tech}</strong></div>{project.link && <a className="button primary" href={project.link} target="_blank" rel="noreferrer">사이트 바로가기 <span>↗</span></a>}{project.type === 'travel' && <a className="detail-extra-link" href="https://hs.halftrip.kr/" target="_blank" rel="noreferrer">횡성 반값여행 바로가기 ↗</a>}</aside></div><a className="detail-bottom-link" href="#work">← 다른 프로젝트 보기</a></div></main></>;
}

const projectScreenshots = { ex: exScreenshot, korail: korailScreenshot, travel: travelScreenshot };
function Preview({type}) {
 const screenshot = projectScreenshots[type];
 return screenshot ? <div className="project-screenshot"><img src={screenshot} alt="" loading="lazy" /></div> : <div className="project-screenshot screenshot-unavailable"><span>CMS</span><p>이미지 준비 중</p></div>;
}

function App(){
 const [hash, setHash] = useState(window.location.hash);
 useEffect(() => { const onHashChange = () => { setHash(window.location.hash); if (window.location.hash.startsWith('#project/')) window.scrollTo(0, 0); }; window.addEventListener('hashchange', onHashChange); return () => window.removeEventListener('hashchange', onHashChange); }, []);
 useEffect(() => { if (hash === '#work') requestAnimationFrame(() => document.getElementById('work')?.scrollIntoView()); }, [hash]);
 const selectedProject = projects.find(project => hash === '#project/' + project.type);
 if (selectedProject) return <ProjectDetail project={selectedProject}/>;
 return <>
<header className="header"><div className="shell header-inner"><a className="brand" href="#top">HEEWON<span>.</span></a><nav aria-label="주 메뉴"><a href="#work">프로젝트</a><a href="#about">소개</a><a href="#approach">하는 일</a><a className="nav-contact" href="#contact">함께 이야기해요 <span>↗</span></a></nav></div></header>
<main id="top">
<section className="hero shell"><div className="hero-copy"><div className="eyebrow"><span/> WEB PUBLISHER · SEOUL</div><h1>메디힐의 브랜드 경험을<br/>더 편리한 화면으로 만드는<br/><em>웹 퍼블리셔, 최희원입니다.</em></h1><p className="hero-desc">브랜드의 매력은 선명하게, 쇼핑 경험은 편리하게.<br/>고객과 운영자 모두를 생각하는 화면을 만듭니다.</p><div className="hero-actions"><a className="button primary" href="#work">프로젝트 살펴보기 <span>↗</span></a><a className="text-link" href="#approach">메디힐에 기여할 역량 보기 <span>↓</span></a></div><div className="hero-sign"><div className="sign-icon">H<span>.</span></div><div><b>최희원</b><small>WEB PUBLISHER</small></div><span className="sign-line"/> <small>DETAIL · USABILITY · EXPERIENCE</small></div></div><div className="hero-art" aria-hidden="true"><div className="art-meta"><span>✳ &nbsp; MAKING IDEAS VISIBLE</span><span>SELECTED WORKS / 2026</span></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-card card-back"><div className="window-dots">● ● ●</div><div className="art-bars"><i/><i/><i/></div><div className="art-grid"><i/><i/><i/><i/></div></div><div className="art-card card-front"><div className="window-dots">● ● ●</div><span className="art-star">✳</span><strong>Good design<br/>works in detail.</strong><small>DESIGNED FOR EVERY SCREEN</small></div><div className="cursor cursor-one">↖ <span>design</span></div><div className="cursor cursor-two">↖ <span>publish</span></div><div className="art-bottom"><span>FROM STRUCTURE TO EXPERIENCE</span><span>01 — 04  ↗</span></div></div></section>
<div className="shell stats"><div className="experience-stat"><div className="experience-number" aria-label="실무 경력 약 4년 3개월"><span className="experience-value">4<span>년</span></span><span className="experience-separator" aria-hidden="true">·</span><span className="experience-value">3<span>개월</span></span></div><p>웹 퍼블리싱 실무 경험<small>EXPERIENCE</small></p></div><div><small>THE FOCUS</small><p>구조부터 디테일까지,<br/>사용자를 생각하는 화면</p></div><a href="#work">아래로 스크롤 <span>↓</span></a></div>
<div className="skill-strip"><div className="shell strip-inner"><small>TOOLS & EXPERIENCE</small><div className="skill-list">{skills.map(skill => <div className="skill-item" key={skill.label}><span className="skill-icons"><img src={`${import.meta.env.BASE_URL}icons/${skill.icon}.svg`} alt="" />{skill.secondIcon && <img src={`${import.meta.env.BASE_URL}icons/${skill.secondIcon}.svg`} alt="" />}</span><b>{skill.label}</b></div>)}</div></div></div>
<section className="section work-section" id="work"><div className="shell"><div className="section-heading"><div><div className="eyebrow">SELECTED WORK</div><h2>화면으로 풀어낸 이야기</h2><p>다양한 환경과 사용자를 고민하며 만들어온 프로젝트입니다.</p></div><span className="heading-note">SELECTED PROJECTS ↗</span></div><div className="project-grid">{projects.map(p=><article className="project" key={p.no}><div className="project-visual"><div aria-hidden="true"><Preview type={p.type}/></div>{p.link && <a className="project-arrow" href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} 사이트 새 창으로 보기`}>↗</a>}</div><div className="project-title"><div><h3>{p.title}</h3><b>{p.client}</b></div>{p.link && <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} 사이트 새 창으로 보기`}>↗</a>}</div><a className="project-detail-link" href={`#project/${p.type}`}>자세히 보기 <span aria-hidden="true">↗</span></a><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.type==='travel' && <div className="extra-links"><a href="https://pc.halftrip.kr/" target="_blank" rel="noreferrer">평창 ↗</a><a href="https://hs.halftrip.kr/" target="_blank" rel="noreferrer">횡성 ↗</a></div>}</article>)}</div></div></section>
<section className="about-section section" id="about"><div className="shell about-grid"><div className="about-art"><img className="profile-photo" src={profilePhoto} alt="웹 퍼블리셔 최희원 프로필 사진" /></div><div className="about-copy"><div className="eyebrow">THE PERSON BEHIND THE SCREEN</div><h2>사용자를 생각하고<br/>디테일을 채우는<br/><em>웹 퍼블리셔.</em></h2><p>안녕하세요, 웹 퍼블리셔 최희원입니다.<br/>데이터스트림즈와 임팩시스에서 공공기관 홈페이지와 데이터 포털, 관리자 시스템부터 React 기반 서비스까지 다양한 화면을 작업했습니다.</p><p>화면을 만드는 것에서 그치지 않고, 운영 과정에서 필요한 변경과 오류를 살피며 더 편리한 사용자 경험을 고민합니다.</p><a className="text-link" href="#approach">제가 하는 일 살펴보기 <span>↗</span></a></div></div><div className="shell values"><div><span>01</span><h3>구조를 생각합니다</h3><p>다양한 화면에 적용할 수 있도록 공통 스타일과 컴포넌트를 정리합니다.</p></div><div><span>02</span><h3>사용자를 생각합니다</h3><p>복잡한 데이터와 콘텐츠도 쉽고 편하게 사용할 수 있는 화면을 만듭니다.</p></div><div><span>03</span><h3>끝까지 살펴봅니다</h3><p>운영 변경 사항을 반영하고 화면 오류와 검수 항목을 꼼꼼히 확인합니다.</p></div></div></section>
<section className="approach section" id="approach"><div className="shell approach-grid"><div><div className="eyebrow light">WHAT I DO</div><h2>더 나은 화면을<br/>함께 만듭니다.</h2><p>작은 디테일을 쌓아 사용하기 편하고<br/>오래 쓰기 좋은 화면을 만듭니다.</p><div className="approach-orbit"><span>GOOD EXPERIENCES<br/>START HERE</span></div></div><div className="services"><div><span>01</span><div><h3>웹 퍼블리싱</h3><p>다양한 디바이스와 환경을 고려한 반응형 화면을 구현합니다.</p><small>RESPONSIVE WEB · WEB APPLICATION</small></div></div><div><span>02</span><div><h3>관리자 시스템 & 데이터 UI</h3><p>검색, 대시보드, 데이터 조회 등 정보가 잘 보이는 화면을 만듭니다.</p><small>ADMIN · DASHBOARD · DATA VISUALIZATION</small></div></div><div><span>03</span><div><h3>CMS 콘텐츠 편집 UI</h3><p>일반 사용자도 여백과 이미지를 활용해 콘텐츠를 구성할 수 있는 블록형 편집 UI를 작업합니다.</p><small>CMS · CONTENT EDITOR · COMPONENTS</small></div></div></div></div></section>
<section className="contact section" id="contact"><div className="shell"><div className="contact-top"><span>NEXT, WITH YOU</span><span>HEEWON / PORTFOLIO</span></div><div className="contact-grid"><h2>브랜드의 매력을<br/>더 편리한 경험으로<span>.</span></h2><div><p>고객에게는 사용하기 쉬운 화면을,<br/>운영자에게는 관리하기 편한 구조를 만듭니다.</p><p>메디힐의 브랜드 경험을 세심한 화면으로 이어가겠습니다.</p><a href="mailto:heewon7254@naver.com">heewon7254@naver.com <span aria-hidden="true">↗</span></a><small>THANK YOU FOR YOUR VISIT.</small></div></div></div></section>
</main><footer><div className="shell"><a className="brand" href="#top">HEEWON<span>.</span></a><small>© 2026 CHOI HEEWON. ALL RIGHTS RESERVED.</small><a href="#top">맨 위로 ↑</a></div></footer></>}
export default App;








