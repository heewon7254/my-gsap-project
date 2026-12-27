import { useEffect, useRef, useState } from "react";
import { projectHistory } from "../data/projectHistory";
import Footer from "./Footer";

const screenshots = import.meta.glob("../assets/img/history/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

const screenshotNames = {
  "https://www.ggeea.or.kr/Home/index": "ggeea",
  "https://project.impacsys.kr/gpc/20261231/intro.html": "policy-letter",
  "https://k-cure.mohw.go.kr/": "k-cure",
  "https://heewon7254.github.io/my-design-system/": "design-system",
  "https://heewon7254.github.io/ex-prj/": "ex-gpt",
  "https://heewon7254.github.io/iruda-prj/": "iruda",
  "https://heewon7254.github.io/korail-prj/": "korail",
  "https://sw.kangwon.ac.kr/": "kangwon-sw",
  "https://aiboot.kangwon.ac.kr/Home/index": "kangwon-ai",
  "https://pc.halftrip.kr/": "pyeongchang",
  "https://hs.halftrip.kr/": "hoengseong",
  "https://ccwood.kr/": "chuncheon",
  "https://gwnuri.gwe.go.kr/": "nurisup",
  "https://coaltour.com/Home/index": "coal",
  "https://cw.imcorp.kr/": "cheorwon",
  "https://sokcho.go.kr/kidsafety/": "sokcho",
  "https://aegibong.or.kr/Home/index": "aegibong",
};

function ProjectScreenshots({ project }) {
  const images = project.links?.filter((link) => screenshotNames[link.url]);
  if (!images?.length) return null;

  return (
    <div
      className={`history-screenshots${images.length > 1 ? " has-multiple" : ""}`}
    >
      {images.map((link) => (
        <a
          className="history-screenshot"
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} ${link.label} 사이트 새 창으로 보기`}
        >
          <img
            src={
              screenshots[
                `../assets/img/history/${screenshotNames[link.url]}.jpg`
              ]
            }
            alt=""
            loading="lazy"
          />
          <span>
            {link.label} <span aria-hidden="true">↗</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function ProjectLinks({ project }) {
  const links = (project.links ?? []).filter((link) => {
    const name = screenshotNames[link.url];
    return !name || !screenshots[`../assets/img/history/${name}.jpg`];
  });
  if (!project.detail && !links.length) return null;

  return (
    <div className="history-links">
      {project.detail && (
        <a href={`#project/${project.detail}/history`}>
          프로젝트 자세히 보기 <span aria-hidden="true">↗</span>
        </a>
      )}
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} ${link.label} (새 창)`}
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function ProjectWork({ project }) {
  return (
    <>
      {project.work && (
        <ul className="history-work">
          {project.work.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <ProjectScreenshots project={project} />
      <ProjectLinks project={project} />
    </>
  );
}

function HistoryCompany({ company, index }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const entries = Array.from(
      sectionRef.current.querySelectorAll(".history-entry"),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.35;
      let current = 0;
      entries.forEach((entry, entryIndex) => {
        if (entry.getBoundingClientRect().top <= marker) current = entryIndex;
      });
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="history-company"
      aria-labelledby={`company-${index}`}
    >
      <div className="history-company-heading">
        <p>
          EXPERIENCE{" "}
          <span aria-hidden="true">/ {String(index + 1).padStart(2, "0")}</span>
        </p>
        <h2 id={`company-${index}`}>{company.company}</h2>
        <div className="history-current" aria-hidden="true">
          <span>PROJECT PERIOD</span>
          <strong key={active}>
            {company.projects[active].shortPeriod ?? company.projects[active].period}
          </strong>
        </div>
      </div>
      <ol className="history-timeline">
        {company.projects.map((project) => (
          <li className="history-entry" key={project.title}>
            <p className="history-date">{project.period}</p>
            <div className="history-content">
              <h3>{project.title}</h3>
              <ProjectWork project={project} />
              {project.children && (
                <div className="history-subprojects">
                  {project.children.map((child) => (
                    <article className="history-subproject" key={child.title}>
                      <h4>{child.title}</h4>
                      <ProjectWork project={child} />
                    </article>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function ProjectHistory() {
  return (
    <>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="#work">
            HEEWON<span>.</span>
          </a>
          <a className="history-back" href="#work">
            ← 메인으로 돌아가기
          </a>
        </div>
      </header>
      <main className="history-page" id="top" tabIndex="-1">
        <div className="shell">
          <div className="history-intro">
            <p className="history-eyebrow">PROJECT HISTORY</p>
            <h1>프로젝트 이력<span>.</span></h1>
            <p>실무와 사이드 프로젝트의 작업 내용을 정리했습니다.</p>
            <span className="history-intro-mark" aria-hidden="true">
              H<span>.</span>
            </span>
          </div>

          {projectHistory.map((company, index) => (
            <HistoryCompany
              key={company.company}
              company={company}
              index={index}
            />
          ))}
          <a href="#work" className="history-bottom-back">
            ← 메인 프로젝트로 돌아가기
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
