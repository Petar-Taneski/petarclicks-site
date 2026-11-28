"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cvUrl, routes } from "@/content/site";
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const update = () =>
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${element.getBoundingClientRect().height}px`,
      );
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header ref={header} className="site-header">
      <Link href="/" className="wordmark" prefetch={false}>
        <span className="brand-mark" aria-hidden="true">
          <i>[</i>p<i>]</i>
        </span>
        <span>Petar Taneski</span>
      </Link>
      <div className="header-actions">
        <button
          ref={toggle}
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
      <nav
        ref={nav}
        id="main-nav"
        aria-label="Main navigation"
        className={open ? "main-nav is-open" : "main-nav"}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            prefetch={false}
            aria-current={
              (pathname.replace(/\/$/, "") || "/") ===
              (route.href.replace(/\/$/, "") || "/")
                ? "page"
                : undefined
            }
            onClick={() => setOpen(false)}
          >
            {route.label}
          </Link>
        ))}
        <a href={cvUrl} download="Petar-Taneski-CV.pdf">
          CV
        </a>
        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk
        </a>
      </nav>
    </header>
  );
}
