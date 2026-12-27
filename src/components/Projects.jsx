import { projects } from "../data/portfolio";
import Preview from "./Preview";

export default function Projects() {
  return (
    <section className="section work-section" id="work">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">SELECTED WORK</div>
            <h2>주요 프로젝트</h2>
            <p>다양한 환경과 사용자를 고민하며 만들어온 프로젝트입니다.</p>
          </div>
          <a className="projects-more" href="#projects">
            MORE PROJECTS <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <article className="project" key={p.no}>
              <div className="project-visual">
                <div aria-hidden="true">
                  <Preview type={p.type} />
                </div>
                {p.link && (
                  <a
                    className="project-arrow"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} 사이트 새 창으로 보기`}
                  >
                    ↗
                  </a>
                )}
              </div>
              <div className="project-title">
                <div>
                  <h3>{p.title}</h3>
                  <b>{p.client}</b>
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} 사이트 새 창으로 보기`}
                  >
                    ↗
                  </a>
                )}
              </div>
              <a className="project-detail-link" href={`#project/${p.type}`}>
                자세히 보기 <span aria-hidden="true">↗</span>
              </a>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {p.type === "travel" && (
                <div className="extra-links">
                  <a
                    href="https://pc.halftrip.kr/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    평창 ↗
                  </a>
                  <a
                    href="https://hs.halftrip.kr/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    횡성 ↗
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
