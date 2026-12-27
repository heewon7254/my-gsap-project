import { useEffect, useRef, useState } from "react";

const introMessages = [
  {
    eyebrow: "PORTFOLIO FOR MEDIHEAL",
    title: "MINDFUL.",
    caption: "메디힐의 세심함을 닮아",
  },
  {
    eyebrow: "PORTFOLIO FOR MEDIHEAL",
    title: "DETAILED.",
    caption: "디테일을 놓치지 않는 화면으로",
  },
  {
    eyebrow: "PORTFOLIO FOR MEDIHEAL",
    title: "HUMAN-CENTERED.",
    caption: "힐링이 전하는 경험까지",
  },
];
function Intro({ onComplete }) {
  const introRef = useRef(null);
  const finalStarted = useRef(false);
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (reducedMotion) return;
    const sections = document.querySelectorAll("[data-intro-step]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || finalStarted.current) continue;
          const step = Number(entry.target.dataset.introStep);
          if (step === introMessages.length - 1) finalStarted.current = true;
          setActive(step);
        }
      },
      { threshold: 0.5 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [reducedMotion]);
  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      if (!introRef.current || finalStarted.current) return;
      const intro = introRef.current;
      const rect = intro.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(100, (-rect.top / travel) * 100));
      intro.style.setProperty("--intro-progress-value", String(progress));
      const bottom = rect.bottom;
      if (bottom <= window.innerHeight * 1.5) {
        finalStarted.current = true;
        intro.style.setProperty("--intro-progress-value", "100");
        if (bottom < window.innerHeight)
          window.scrollBy({
            top: bottom - window.innerHeight,
            behavior: "instant",
          });
        setActive(introMessages.length - 1);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);
  useEffect(() => {
    if (!reducedMotion && active !== introMessages.length - 1) return;
    introRef.current?.style.setProperty("--intro-progress-value", "100");
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const fadeTimer = window.setTimeout(() => onComplete(!reducedMotion), 1600);
    return () => {
      window.clearTimeout(fadeTimer);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [active, reducedMotion, onComplete]);
  const visibleStep = reducedMotion ? introMessages.length - 1 : active;
  return (
    <section
      ref={introRef}
      className={`intro${reducedMotion ? " intro-reduced" : ""}`}
      aria-label="포트폴리오 소개"
    >
      <div className="intro-sticky">
        <svg className="intro-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle className="intro-ring-track" cx="100" cy="100" r="98" />
          <circle className="intro-ring-progress" cx="100" cy="100" r="98" />
        </svg>
        <div
          className="shared-orb intro-shared-orb"
          data-intro-orb
          aria-hidden="true"
        />
        <div className="intro-header">
          <span>
            HEEWON<span className="intro-dot">.</span>
          </span>
        </div>
        <div className="intro-center">
          <p className="intro-eyebrow">PORTFOLIO FOR MEDIHEAL</p>
          <div className="intro-scenes">
            {introMessages.map((message, index) => (
              <div
                className={`intro-scene${index === visibleStep ? " is-active" : ""}`}
                key={message.title}
                aria-hidden={index !== visibleStep}
              >
                <h1
                  className={
                    message.title === "HUMAN-CENTERED."
                      ? "intro-title-long"
                      : undefined
                  }
                >
                  {message.title}
                </h1>
                <p className="intro-caption">
                  <strong>{message.caption.slice(0, 1)}</strong>
                  {message.caption.slice(1)}
                </p>
              </div>
            ))}
          </div>
          <div className="intro-acrostic" aria-hidden="true">
            {["메", "디", "힐"].map((letter, index) => (
              <span
                className={index === visibleStep ? "is-active" : undefined}
                key={letter}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
        <div className="intro-bottom">
          <span>WEB PUBLISHER · CHOI HEEWON</span>
          {!reducedMotion && (
            <span className="intro-progress" aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / 03
            </span>
          )}
          <button type="button" onClick={() => onComplete(false)}>
            {reducedMotion ? "포트폴리오 보기" : "본문 바로 보기"}{" "}
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
      {!reducedMotion &&
        introMessages.map((item, index) => (
          <div
            className="intro-step"
            data-intro-step={index}
            key={item.title}
            aria-hidden="true"
          />
        ))}
    </section>
  );
}

export default Intro;
