import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { projects } from "./data/portfolio";
import useScrollReveal from "./hooks/useScrollReveal";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SkillsStrip from "./components/SkillsStrip";
import Projects from "./components/Projects";
import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";
import ProjectHistory from "./components/ProjectHistory";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [showIntro, setShowIntro] = useState(
    () => !window.location.hash || window.location.hash === "#top",
  );
  const introTransitioning = useRef(false);
  const finishIntro = useCallback((animate = false) => {
    if (introTransitioning.current) return;
    introTransitioning.current = true;
    const intro = document.querySelector(".intro");
    const source = document.querySelector("[data-intro-orb]");
    const destination = document.querySelector("[data-hero-orb]");
    const complete = () => {
      setShowIntro(false);
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.getElementById("top")?.focus({ preventScroll: true });
      });
    };
    if (
      !animate ||
      !intro ||
      !source ||
      !destination ||
      !source.animate ||
      destination.getClientRects().length === 0
    ) {
      complete();
      return;
    }
    const from = source.getBoundingClientRect();
    const orb = source.cloneNode(true);
    Object.assign(orb.style, {
      position: "fixed",
      inset: "auto",
      left: from.left + "px",
      top: from.top + "px",
      width: from.width + "px",
      height: from.height + "px",
      margin: "0",
      transform: "none",
      zIndex: "101",
      pointerEvents: "none",
    });
    document.body.appendChild(orb);
    destination.style.visibility = "hidden";
    intro.classList.add("is-leaving");
    window.scrollTo({ top: 0, behavior: "instant" });
    const to = destination.getBoundingClientRect();
    const dx = to.left + to.width / 2 - from.left - from.width / 2;
    const dy = to.top + to.height / 2 - from.top - from.height / 2;
    const scale = to.width / from.width;
    const motion = orb.animate(
      [
        { transform: "translate(0, 0) scale(1)" },
        {
          transform:
            "translate(" + dx + "px, " + dy + "px) scale(" + scale + ")",
        },
      ],
      {
        duration: 1200,
        easing: "cubic-bezier(.65, 0, .2, 1)",
        fill: "forwards",
      },
    );
    motion.finished
      .then(() => {
        destination.style.visibility = "";
        orb.remove();
        complete();
      })
      .catch(() => {
        destination.style.visibility = "";
        orb.remove();
        complete();
      });
  }, []);
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    if (!window.location.hash || window.location.hash === "#top") {
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);
  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
      if (
        window.location.hash === "#projects" ||
        window.location.hash.startsWith("#project/")
      )
        window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  useEffect(() => {
    if (hash === "#work")
      requestAnimationFrame(() =>
        document.getElementById("work")?.scrollIntoView(),
      );
  }, [hash]);
  useScrollReveal(!showIntro, hash);
  const selectedProject = projects.find(
    (project) =>
      hash === "#project/" + project.type ||
      hash === "#project/" + project.type + "/history",
  );
  if (hash === "#projects") return <ProjectHistory />;
  if (selectedProject)
    return (
      <ProjectDetail
        project={selectedProject}
        backHref={hash.endsWith("/history") ? "#projects" : "#work"}
      />
    );
  return (
    <>
      {showIntro && <Intro onComplete={finishIntro} />}
      <main id="top" tabIndex="-1">
        <div className="hero-viewport">
          <Header />
          <Hero introComplete={!showIntro} />
        </div>
        <SkillsStrip />
        <Projects />
        <About />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
