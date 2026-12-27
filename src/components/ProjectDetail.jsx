import { projectDetails } from "../data/portfolio";
import korailDetailScreenshot from "../assets/img/projects/korail-detail.png";
import cmsScreenshot from "../assets/img/projects/cms.png";
import Preview from "./Preview";

function ProjectDetail({ project, backHref = "#work" }) {
  const detail = projectDetails[project.type];
  return (
    <>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="#work">
            HEEWON<span>.</span>
          </a>
          <a className="detail-back" href={backHref}>
            ← 프로젝트 목록
          </a>
        </div>
      </header>
      <main className="detail-page">
        <div className="shell">
          <a className="detail-back" href={backHref}>
            ← 목록으로 돌아가기
          </a>
          <div className="detail-heading">
            <div className="eyebrow">{project.category}</div>
            <h1>{project.title}</h1>
            <p>{project.client}</p>
          </div>
          <div className="detail-layout">
            <div>
              <div className="detail-preview">
                {project.type === "korail" ? (
                  <img
                    className="detail-full-screenshot"
                    src={korailDetailScreenshot}
                    alt="한국철도공사 통합메타 관리 시스템의 검색과 대시보드 화면"
                  />
                ) : project.type === "cms" ? (
                  <img
                    className="detail-full-screenshot"
                    src={cmsScreenshot}
                    alt="CMS 관리자 페이지의 홈페이지 SEO 설정 화면"
                  />
                ) : (
                  <div aria-hidden="true">
                    <Preview type={project.type} />
                  </div>
                )}
              </div>
              <section className="detail-section">
                <h2>프로젝트 소개</h2>
                <p>{detail.overview}</p>
              </section>
              <section className="detail-section">
                <h2>주요 작업</h2>
                <ul>
                  {detail.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
            <aside className="detail-aside">
              <div>
                <span>참여 기간</span>
                <strong>{detail.period}</strong>
              </div>
              <div>
                <span>담당 역할</span>
                <strong>{detail.role}</strong>
              </div>
              <div>
                <span>사용 기술</span>
                <strong>{detail.tech}</strong>
              </div>
              {project.link && (
                <a
                  className="button primary"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  사이트 바로가기 <span>↗</span>
                </a>
              )}
              {project.type === "travel" && (
                <a
                  className="detail-extra-link"
                  href="https://hs.halftrip.kr/"
                  target="_blank"
                  rel="noreferrer"
                >
                  횡성 반값여행 바로가기 ↗
                </a>
              )}
            </aside>
          </div>
          <a className="detail-bottom-link" href={backHref}>
            ← 다른 프로젝트 보기
          </a>
        </div>
      </main>
    </>
  );
}

export default ProjectDetail;
