"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    eyebrow: "Bole VIP Ovid Apartments",
    lines: ["Live above", "the ordinary."],
    image: "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-CLR_RND-1-1.jpg",
    href: "#projects",
    cta: "Explore residences",
    facts: [["100%", "Completed"], ["3 km", "From airport"], ["Addis Ababa", "Ethiopia"]],
  },
  {
    eyebrow: "Kings’ Towers / Project 03",
    lines: ["A new altitude", "for Addis."],
    image: "https://ovid-realestates.com/wp-content/uploads/2024/02/Main-Header-01.webp",
    href: "/kings-towers",
    cta: "Explore Kings’ Towers",
    facts: [["1,740", "Residences"], ["49,600 m²", "Site area"], ["2026", "Completion"]],
  },
  {
    eyebrow: "Chaka Housing / Project 04",
    lines: ["A city within", "the forest."],
    image: "https://ovid-realestates.com/wp-content/uploads/2024/02/video-cover.webp",
    href: "/chaka-housing",
    cta: "Explore Chaka Housing",
    facts: [["1,900", "Apartments"], ["9 ha", "Green setting"], ["2026", "Completion"]],
  },
  {
    eyebrow: "African Heights / Project 02",
    lines: ["Life, composed", "above the city."],
    image: "https://ovid-realestates.com/wp-content/uploads/2023/12/main-header-scaled.webp",
    href: "/african-heights",
    cta: "Explore African Heights",
    facts: [["324", "Apartments"], ["349", "Parking spaces"], ["2025", "Completion"]],
  },
  {
    eyebrow: "Ovid Gellan Gurra / Project 05",
    lines: ["Where tomorrow", "thrives today."],
    image: "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-STANDARD-VR02-12-2048x1152.jpg",
    href: "/ovid-gellan-gurra",
    cta: "Explore Gellan Gurra",
    facts: [["60,000", "Homes"], ["04", "Residence types"], ["Addis Ababa", "Ethiopia"]],
  },
] as const;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const clearPrevious = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((next: number) => {
    const normalized = (next + slides.length) % slides.length;
    if (normalized === current) return;
    setPrevious(current);
    if (clearPrevious.current) clearTimeout(clearPrevious.current);
    clearPrevious.current = setTimeout(() => setPrevious(null), 1500);
    setCurrent(normalized);
  }, [current]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => goTo(current + 1), 7000);
    return () => window.clearInterval(timer);
  }, [current, goTo, paused]);

  useEffect(() => () => {
    if (clearPrevious.current) clearTimeout(clearPrevious.current);
  }, []);

  const slide = slides[current];

  return (
    <div
      className="heroSlider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <svg className="rippleDefs" aria-hidden="true">
        <filter id="waterRipple">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </svg>

      <div className="heroSlides" aria-hidden="true">
        {slides.map((item, index) => (
          <div
            className={`heroSlide${index === current ? " isActive" : ""}${index === previous ? " isPrevious" : ""}`}
            style={{ backgroundImage: `url(${item.image})` }}
            key={item.image}
          />
        ))}
      </div>
      <div className="heroShade" />

      <div className="homeHeroContent" key={`content-${current}`}>
        <p className="eyebrow">{slide.eyebrow}</p>
        <h1 className="heroTitle">
          <span>{slide.lines[0]}</span>
          <span><em>{slide.lines[1]}</em></span>
        </h1>
        <Link className="textCta" href={slide.href}>
          {slide.cta} <span aria-hidden="true">&#8594;</span>
        </Link>
      </div>

      <div className="homeHeroFacts" aria-label="Featured project facts" key={`facts-${current}`}>
        {slide.facts.map(([value, label]) => (
          <div key={label}><span>{label}</span><strong>{value}</strong></div>
        ))}
      </div>

      <div className="heroSliderControls" aria-label="Featured projects slider">
        <button type="button" onClick={() => goTo(current - 1)} aria-label="Previous featured project">&#8592;</button>
        <span><strong>{String(current + 1).padStart(2, "0")}</strong> / {String(slides.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => goTo(current + 1)} aria-label="Next featured project">&#8594;</button>
      </div>
    </div>
  );
}
