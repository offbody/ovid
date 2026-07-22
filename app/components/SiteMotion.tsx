"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [transitionStage, setTransitionStage] = useState<"idle" | "covering" | "revealing">("idle");
  const stageRef = useRef<"idle" | "covering" | "revealing">("idle");
  const pendingPath = useRef<string | null>(null);
  const previousPath = useRef(pathname);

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
    const handleInternalLink = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const rail = anchor.closest<HTMLElement>(".projectRail");
      if (rail?.dataset.suppressNavigation === "true") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      event.preventDefault();
      event.stopPropagation();
      if (stageRef.current !== "idle") return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(`${destination.pathname}${destination.search}${destination.hash}`);
        return;
      }

      pendingPath.current = `${destination.pathname}${destination.search}${destination.hash}`;
      stageRef.current = "covering";
      setTransitionStage("covering");
      document.body.classList.add("isTransitioning");
      window.setTimeout(() => {
        if (pendingPath.current) router.push(pendingPath.current);
      }, 720);
    };

    document.addEventListener("click", handleInternalLink, true);
    return () => document.removeEventListener("click", handleInternalLink, true);
  }, [router]);

  useEffect(() => {
    if (pathname === previousPath.current) return;
    previousPath.current = pathname;
    if (!pendingPath.current) return;

    stageRef.current = "revealing";
    setTransitionStage("revealing");
    const timer = window.setTimeout(() => {
      stageRef.current = "idle";
      pendingPath.current = null;
      setTransitionStage("idle");
      document.body.classList.remove("isTransitioning");
    }, 920);
    return () => window.clearTimeout(timer);
  }, [pathname]);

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
    <>
      <div className={`siteLoader${loaderVisible ? " isVisible" : " isHidden"}`} aria-hidden={!loaderVisible}>
        <div className="loaderMark">OVID <span>REAL ESTATE</span></div>
        <div className="loaderFoot">
          <span>Building tomorrow’s Addis</span>
          <strong>{String(progress).padStart(3, "0")}%</strong>
        </div>
        <div className="loaderProgress"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
      </div>
      <div className={`pageTransition is-${transitionStage}`} aria-hidden="true">
        <div className="pageTransitionBrand">OVID <span>REAL ESTATE</span></div>
        <p>Spaces for life</p>
      </div>
    </>
  );
}
