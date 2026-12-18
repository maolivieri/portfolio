"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { setUserLocale } from "@/services/locale";
import { locales, type Locale } from "@/i18n/config";
import { Icon } from "./icons";

export function Navigation({
  locale,
  links,
  labels,
}: {
  locale: Locale;
  links: { id: string; label: string }[];
  labels: { menu: string; resume: string; download: string; navigation: string };
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    const node = header.current!;
    const sections = links.map(({ id }) => document.getElementById(id)!);
    const anchors = node.querySelectorAll("nav a");
    function update() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const selected = atBottom
        ? sections.length - 1
        : sections.findLastIndex(
            (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35,
          );
      node.toggleAttribute("data-scrolled", window.scrollY > 20);
      anchors.forEach((anchor, index) => {
        if (index === selected) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);

  return (
    <header
      ref={header}
      className="masthead"
      data-open={open}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a
          className="monogram"
          href="#overview"
          aria-label="Matheus Olivieri"
          onClick={() => setOpen(false)}
        >
          <svg aria-hidden="true" viewBox="0 0 67 34" fill="currentColor">
            <path d="M0 32 6 2h7.4l5.8 17.6L31.8 2h7.8l-6 30h-7.3l3.5-17.3L18.5 30h-3L10.7 15 7.3 32z" />
            <path
              fillRule="evenodd"
              d="M53.7 1C63 1 68 7.8 66 17S56.4 33 47.6 33 33.5 26.2 35.4 17 44.7 1 53.7 1Zm-1 7.1c-4.8 0-8.9 3.9-10 8.9s1.4 8.9 6.1 8.9 8.9-3.9 9.9-8.9-1.4-8.9-6-8.9Z"
            />
          </svg>
        </a>
        <nav id="navigation" aria-label={labels.navigation}>
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="utilities">
          <div className="languages">
            {locales.map((code) => (
              <button
                type="button"
                lang={code}
                key={code}
                disabled={pending}
                aria-label={code === "pt" ? "Português" : "English"}
                aria-pressed={code === locale}
                onClick={() => {
                  if (code !== locale) startTransition(() => setUserLocale(code));
                }}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            className="resume"
            href="/Matheus_Olivieri_Resume.pdf"
            download
            aria-label={labels.download}
          >
            {labels.resume} <Icon name="download" />
          </a>
          <button
            type="button"
            className="menu"
            ref={toggle}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={labels.menu}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Demo({ play, close }: { play: string; close: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button
        type="button"
        className="action"
        onClick={() => {
          dialog.current?.showModal();
          void video.current?.play().catch(() => {});
        }}
      >
        {play} <Icon name="play" />
      </button>
      <dialog
        ref={dialog}
        aria-label={play}
        onClose={() => video.current?.pause()}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <button type="button" aria-label={close} onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        <video
          ref={video}
          src="/projects/gullie-master.mp4"
          playsInline
          controls
          muted
          preload="none"
          aria-label={play}
        />
      </dialog>
    </>
  );
}

export function CopyEmail({ email, label, copied }: { email: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className="round"
      aria-label={label}
      title={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setDone(false), 2000);
        } catch {
          window.prompt(label, email);
        }
      }}
    >
      <Icon name={done ? "check" : "copy"} />
      <span role="status" className="sr-only">
        {done && copied}
      </span>
    </button>
  );
}

// Browsers without CSS view timelines still get a one-time entrance on scroll.
export function RevealFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
      }
    });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
