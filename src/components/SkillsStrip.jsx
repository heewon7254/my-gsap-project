import { skills } from "../data/portfolio";

function SkillsStrip() {
  const renderSkills = () =>
    skills.map((skill) => (
      <div className="skill-item" key={skill.label}>
        <span className="skill-icons">
          <img
            src={`${import.meta.env.BASE_URL}icons/${skill.icon}.svg`}
            alt=""
          />
          {skill.secondIcon && (
            <img
              src={`${import.meta.env.BASE_URL}icons/${skill.secondIcon}.svg`}
              alt=""
            />
          )}
        </span>
        <b>{skill.label}</b>
      </div>
    ));
  return (
    <div className="skill-strip">
      <div className="shell strip-inner">
        <div className="skill-heading">
          <small>TOOLS &amp; EXPERIENCE</small>
        </div>
        <div
          className="skill-marquee"
          role="region"
          aria-label="사용 기술 목록"
          tabIndex="0"
        >
          <div className="skill-track">
            <div className="skill-list">{renderSkills()}</div>
            <div className="skill-list skill-copy" aria-hidden="true">
              {renderSkills()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillsStrip;
