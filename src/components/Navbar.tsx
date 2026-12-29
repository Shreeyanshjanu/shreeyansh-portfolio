"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { href: "#about", label: "About me" },
  { href: "#skills", label: "Skills" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#achievements", label: "Achievements" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/95 py-3 shadow-lg backdrop-blur" : "bg-transparent py-6"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          aria-label={`${profile.firstName} ${profile.lastName} — home`}
          className={`flex size-11 items-center justify-center border-[3px] font-display text-lg font-extrabold tracking-tight transition-colors ${
            scrolled ? "border-white text-white" : "border-ink text-ink"
          }`}
        >
          {profile.initials}
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-sm font-semibold text-white">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-ink transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,255,255,0.18)]"
            >
              Contact me
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          className={`grid size-11 place-items-center lg:hidden ${scrolled ? "text-white" : "text-ink"}`}
        >
          <Menu className="size-7" />
        </button>
      </nav>

      {/* showModal puts this in the browser's top layer, outside the blurred header's bounds. */}
      <dialog ref={menu} id="mobile-menu" aria-label="Site menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-ink text-white open:flex open:flex-col backdrop:bg-ink">
        <div className="flex shrink-0 items-center justify-between px-6 py-5">
          <span className="grid size-11 place-items-center border-[3px] border-white font-display text-lg font-extrabold">
            {profile.initials}
          </span>
          <button type="button" onClick={() => menu.current?.close()} aria-label="Close menu"
            className="grid size-11 place-items-center">
            <X className="size-7" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6">
          <ul className="flex flex-col gap-[clamp(0.5rem,3dvh,1.75rem)] pt-[clamp(0.5rem,6dvh,4rem)] pb-10">
            {[...links, { href: "#contact", label: "Contact me" }].map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => menu.current?.close()}
                  className="flex min-h-11 items-center font-display text-[clamp(1.5rem,9vw,2.25rem)] leading-tight font-bold [overflow-wrap:anywhere]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
