function HeroConcept({ introComplete }) {
  return (
    <div
      className={`hero-orb-visual${introComplete ? " is-revealed" : ""}`}
      aria-hidden="true"
    >
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="shared-orb hero-shared-orb" data-hero-orb />
      <div className="hero-droplets">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-identity">
        <span>HEEWON</span>
        <span>
          PORTFOLIO<span className="hero-identity-dot">.</span>
        </span>
      </div>
    </div>
  );
}

export default function Hero({ introComplete }) {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> WEB PUBLISHER
          </div>
          <h1>
            피부 고민을 세심하게 살피는 메디힐처럼,
            <br />
            사용자의 필요를 살펴 화면에 담는
            <br />
            <em>웹 퍼블리셔, 최희원입니다.</em>
          </h1>
          <p className="hero-desc">
            브랜드가 전하는 정보를 쉽게 찾고,
            <br />
            콘텐츠를 편리하게 다루는 화면을 만듭니다.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              프로젝트 살펴보기 <span>↗</span>
            </a>
            <a className="text-link" href="#approach">
              메디힐에 기여할 역량 보기 <span>↓</span>
            </a>
          </div>
          <div className="hero-sign">
            <div className="hero-sign-main">
              <span className="hero-sign-dot" aria-hidden="true" />
              <b>최희원</b>
              <span className="hero-sign-separator" aria-hidden="true" />
              <span className="hero-sign-role">WEB PUBLISHER</span>
            </div>
            <small
              className="hero-values"
              aria-label="MINDFUL, DETAILED, HUMAN-CENTERED"
            >
              <span>
                <strong>M</strong>INDFUL
              </span>
              <span>
                <strong>D</strong>ETAILED
              </span>
              <span>
                <strong>H</strong>UMAN-CENTERED
              </span>
            </small>
          </div>
        </div>
        <HeroConcept introComplete={introComplete} />
      </section>
      <div className="shell stats">
        <div className="experience-stat">
          <div
            className="experience-number"
            aria-label="실무 경력 약 4년 3개월"
          >
            <span className="experience-value">
              4<span>년</span>
            </span>
            <span className="experience-separator" aria-hidden="true">
              ·
            </span>
            <span className="experience-value">
              3<span>개월</span>
            </span>
          </div>
          <p>
            웹 퍼블리싱 실무 경험<small>EXPERIENCE</small>
          </p>
        </div>
        <div>
          <small>THE FOCUS</small>
          <p>
            구조부터 디테일까지,
            <br />
            사용자를 생각하는 화면
          </p>
        </div>
        <a href="#work">
          아래로 스크롤 <span>↓</span>
        </a>
      </div>
    </>
  );
}
