"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "../projects";

const primaryLinks = [
  ["Home", "/#home"],
  ["Projects", "/#projects"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
] as const;

export default function SiteMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 110);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("isMenuOpen", open);
    if (!open) return () => document.body.classList.remove("isMenuOpen");

    const focusable = Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    window.setTimeout(() => focusable[0]?.focus(), 420);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.classList.remove("isMenuOpen");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className={`menuToggle${visible || open ? " isVisible" : ""}${open ? " isOpen" : ""}`}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="full-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <div
        className={`fullMenu${open ? " isOpen" : ""}`}
        id="full-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <div className="menuHeader">
          <Link className="menuWordmark" href="/" onClick={close}>OVID <span>REAL ESTATE</span></Link>
          <p>Navigation / Addis Ababa</p>
        </div>

        <div className="menuBody">
          <nav className="menuPrimary" aria-label="Menu navigation">
            {primaryLinks.map(([label, href], index) => (
              <Link href={href} onClick={close} key={label}>
                <span>0{index + 1}</span>
                <strong>{label}</strong>
                <i aria-hidden="true">&#8594;</i>
              </Link>
            ))}
          </nav>

          <div className="menuProjects">
            <p>Selected developments</p>
            <div>
              {projects.map((project, index) => (
                <Link href={`/${project.slug}`} onClick={close} key={project.slug}>
                  <span>0{index + 1}</span>{project.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="menuFooter">
          <p>Djibouti Street, Addis Ababa</p>
          <a href="mailto:info@ovid-group.com">info@ovid-group.com</a>
          <a href="tel:9727">Hotline 9727</a>
        </div>
      </div>
    </>
  );
}
