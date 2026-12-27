import exScreenshot from "../assets/img/projects/ex.png";
import korailScreenshot from "../assets/img/projects/korail.png";
import travelScreenshot from "../assets/img/projects/travel.png";
import cmsScreenshot from "../assets/img/projects/cms-card.png";

const projectScreenshots = {
  ex: exScreenshot,
  korail: korailScreenshot,
  travel: travelScreenshot,
  cms: cmsScreenshot,
};
function Preview({ type }) {
  const screenshot = projectScreenshots[type];
  return screenshot ? (
    <div className={`project-screenshot screenshot-${type}`}>
      <img src={screenshot} alt="" loading="lazy" />
    </div>
  ) : (
    <div className="project-screenshot screenshot-unavailable">
      <span>CMS</span>
      <p>이미지 준비 중</p>
    </div>
  );
}

export default Preview;
