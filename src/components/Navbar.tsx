"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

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
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className={`lg:hidden ${scrolled ? "text-white" : "text-ink"}`}
        >
          <Menu className="size-7" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink px-6 py-6 text-white lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center border-[3px] border-white font-display text-lg font-extrabold">
                {profile.initials}
              </span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="size-7" />
              </button>
            </div>
            <ul className="mt-16 flex flex-col gap-7">
              {[...links, { href: "#contact", label: "Contact me" }].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl font-bold">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
