"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const revealSelector = [
  ".intro > .sectionKicker",
  ".introGrid > *",
  ".developmentsTopline",
  ".projectCard",
  ".numbers > .sectionKicker",
  ".numberGrid > div",
  ".contactTop",
  ".contact > h2",
  ".contactActions",
  ".detailIntro > *",
  ".projectStats > div",
  ".projectFilm",
  ".featureSection > *",
  ".projectGallery .sectionTopline",
  ".galleryGrid figure",
  ".livingIntro > *",
  ".homeTypes article",
  ".amenitySection > .sectionKicker",
  ".amenityGrid > div",
  ".viewingCta > *",
  ".nextProject > *",
].join(",");

export default function SiteMotion() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [loaderVisible, setLoaderVisible] = useState(true);

  useEffect(() => {
    document.body.classList.add("isLoading");
    let pageLoaded = document.readyState === "complete";
    let value = 0;

    const markLoaded = () => { pageLoaded = true; };
    window.addEventListener("load", markLoaded, { once: true });
    const fallback = window.setTimeout(markLoaded, 4500);
    const timer = window.setInterval(() => {
      const ceiling = pageLoaded ? 100 : 92;
      const step = pageLoaded ? 2.6 : 1.15;
      value = Math.min(ceiling, value + step);
      setProgress(Math.round(value));
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setLoaderVisible(false);
          document.body.classList.remove("isLoading");
        }, 420);
      }
    }, 28);

    return () => {
      window.removeEventListener("load", markLoaded);
      window.clearTimeout(fallback);
      window.clearInterval(timer);
      document.body.classList.remove("isLoading");
    };
  }, []);

  useEffect(() => {
    if (loaderVisible) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    elements.forEach((element, index) => {
      element.classList.add("gentleReveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
    });

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("isRevealed"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("isRevealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7%" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [loaderVisible, pathname]);

  return (
    <div className={`siteLoader${loaderVisible ? " isVisible" : " isHidden"}`} aria-hidden={!loaderVisible}>
      <div className="loaderMark">OVID <span>REAL ESTATE</span></div>
      <div className="loaderFoot">
        <span>Building tomorrow’s Addis</span>
        <strong>{String(progress).padStart(3, "0")}%</strong>
      </div>
      <div className="loaderProgress"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
    </div>
  );
}
