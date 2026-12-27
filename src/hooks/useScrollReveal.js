import { useEffect } from "react";

function useScrollReveal(enabled, route) {
  useEffect(() => {
    if (
      !enabled ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const elements = Array.from(
      document.querySelectorAll(
        ".stats, .skill-strip .strip-inner, .work-section .section-heading, .project, .about-grid > *, .values > div, .approach-grid > *, .contact-top, .contact-grid > *, .detail-heading, .detail-preview, .detail-section, .detail-aside",
      ),
    );
    const pending = elements.filter(
      (element) =>
        element.getBoundingClientRect().top >= window.innerHeight - 24,
    );
    if (!pending.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    pending.forEach((element) => {
      const siblings = Array.from(element.parentElement?.children || []);
      element.style.setProperty(
        "--reveal-delay",
        Math.min(siblings.indexOf(element) % 4, 2) * 65 + "ms",
      );
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      pending.forEach((element) => {
        element.classList.remove("scroll-reveal", "is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [enabled, route]);
}

export default useScrollReveal;
