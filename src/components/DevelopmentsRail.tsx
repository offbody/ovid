"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "../projects";
import { Link } from "../router";

export default function DevelopmentsRail({ projects }: { projects: Project[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ down: false, x: 0, lastX: 0, lastTime: 0, velocity: 0, moved: false });
  const momentumFrame = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [gliding, setGliding] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  const updatePosition = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>(".projectCard"));
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const nextDistance = Math.abs(cardCenter - center);
      if (nextDistance < distance) {
        closest = index;
        distance = nextDistance;
      }
    });
    setActive(closest);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("resize", updatePosition);
      if (momentumFrame.current) window.cancelAnimationFrame(momentumFrame.current);
    };
  }, [updatePosition]);

  const stopMomentum = () => {
    if (momentumFrame.current) window.cancelAnimationFrame(momentumFrame.current);
    momentumFrame.current = null;
    setGliding(false);
  };

  const startMomentum = () => {
    const rail = railRef.current;
    if (!rail || Math.abs(pointer.current.velocity) < 0.04) {
      setGliding(false);
      return;
    }

    setGliding(true);
    let velocity = pointer.current.velocity;
    let previousTime = performance.now();

    const glide = (time: number) => {
      const frameTime = Math.min(32, time - previousTime);
      previousTime = time;
      rail.scrollLeft += velocity * frameTime;
      velocity *= Math.pow(0.94, frameTime / 16.67);

      const atBoundary = rail.scrollLeft <= 0 || rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
      if (Math.abs(velocity) < 0.025 || atBoundary) {
        momentumFrame.current = null;
        setGliding(false);
        return;
      }
      momentumFrame.current = window.requestAnimationFrame(glide);
    };

    momentumFrame.current = window.requestAnimationFrame(glide);
  };

  const move = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const next = Math.max(0, Math.min(projects.length - 1, active + direction));
    const card = rail.querySelectorAll<HTMLElement>(".projectCard")[next];
    if (card) {
      const left = card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
      rail.scrollTo({ left, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="sectionTopline developmentsTopline">
        <div>
          <p className="sectionKicker">Selected developments</p>
          <span>Drag to explore</span>
        </div>
        <div className="railControls">
          <button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Previous development">&#8592;</button>
          <span><strong>{String(active + 1).padStart(2, "0")}</strong> / {String(projects.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} disabled={atEnd || active === projects.length - 1} aria-label="Next development">&#8594;</button>
        </div>
      </div>

      <div
        className={`projectRail${dragging || gliding ? " isDragging" : ""}`}
        aria-label="Ovid developments"
        ref={railRef}
        onScroll={updatePosition}
        onPointerDown={(event) => {
          const rail = railRef.current;
          if (!rail || event.button !== 0) return;
          stopMomentum();
          delete rail.dataset.suppressNavigation;
          pointer.current = {
            down: true,
            x: event.clientX,
            lastX: event.clientX,
            lastTime: performance.now(),
            velocity: 0,
            moved: false,
          };
        }}
        onPointerMove={(event) => {
          const rail = railRef.current;
          if (!rail || !pointer.current.down) return;
          if (event.pointerType === "touch") {
            if (Math.abs(event.clientX - pointer.current.x) > 9) {
              pointer.current.moved = true;
              rail.dataset.suppressNavigation = "true";
              setDragging(true);
            }
            return;
          }
          const now = performance.now();
          const delta = event.clientX - pointer.current.lastX;
          const elapsed = Math.max(8, now - pointer.current.lastTime);
          const instantVelocity = -delta / elapsed;
          pointer.current.velocity = pointer.current.velocity * 0.62 + instantVelocity * 0.38;
          pointer.current.lastX = event.clientX;
          pointer.current.lastTime = now;
          const totalDistance = Math.abs(event.clientX - pointer.current.x);
          if (!pointer.current.moved && totalDistance <= 9) {
            pointer.current.velocity = 0;
            return;
          }
          if (!pointer.current.moved) {
            pointer.current.moved = true;
            setDragging(true);
            rail.dataset.suppressNavigation = "true";
            rail.setPointerCapture(event.pointerId);
          }
          rail.scrollLeft -= delta;
        }}
        onPointerUp={(event) => {
          pointer.current.down = false;
          setDragging(false);
          const rail = railRef.current;
          if (rail?.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
          if (event.pointerType !== "touch") startMomentum();
          if (rail) window.setTimeout(() => delete rail.dataset.suppressNavigation, 80);
        }}
        onPointerCancel={() => {
          pointer.current.down = false;
          setDragging(false);
          stopMomentum();
          const rail = railRef.current;
          if (rail) window.setTimeout(() => delete rail.dataset.suppressNavigation, 80);
        }}
        onClickCapture={(event) => {
          if (pointer.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            pointer.current.moved = false;
          }
        }}
      >
        {projects.map((project, index) => (
          <Link className="projectCard" href={`/${project.slug}`} key={project.slug} draggable={false}>
            <figure>
              <img src={project.image} alt={`${project.name} architectural view`} draggable={false} />
              <span className="projectNumber">0{index + 1}</span>
              <span className="viewProject">View project <span aria-hidden="true">&#8594;</span></span>
            </figure>
            <div className="projectMeta">
              <h3>{project.name}</h3>
              <p>{project.location}</p>
              <p>{project.units} units</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
