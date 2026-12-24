"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Fade-up entrance used across sections. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** The reference's signature boxed section heading. */
export function SectionTitle({ children, dark = false, id }: { children: ReactNode; dark?: boolean; id?: string }) {
  return (
    <Reveal className="flex justify-center">
      <h2
        id={id}
        className={`relative border-[5px] px-8 py-3 font-sans text-xl font-bold uppercase tracking-[0.18em] sm:text-2xl ${
          dark ? "border-white text-white" : "border-ink text-ink"
        }`}
      >
        {children}
      </h2>
    </Reveal>
  );
}

/** Button/link that gracefully handles empty URLs. */
export function LinkButton({
  href, children, variant = "solid", icon, external = true, className = "",
}: {
  href: string; children: ReactNode; variant?: "solid" | "outline" | "light"; icon?: ReactNode; external?: boolean; className?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300";
  const styles = {
    solid: "bg-ink text-white hover:bg-neutral-700",
    outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
    light: "bg-white text-ink hover:bg-fog",
  }[variant];
  if (!href) {
    return (
      <span aria-disabled="true" title="Link coming soon" className={`${base} cursor-not-allowed border-2 border-dashed border-current opacity-40 ${className}`}>
        {icon}
        {children}
      </span>
    );
  }
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${base} ${styles} ${className}`}>
      {icon}
      <span>{children}</span>
    </a>
  );
}

/* Brand icons (Lucide no longer ships brand marks). */
export function GithubIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
export function LinkedinIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
export function LeetcodeIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.2l-2.68 2.87a5.3 5.3 0 0 0-1.27 2.04 5.6 5.6 0 0 0 .12 4c.27.67.67 1.3 1.2 1.83l4.32 4.37c2.1 2.12 5.6 2.15 7.73.06l2.6-2.53a1.38 1.38 0 1 0-1.92-1.98l-2.6 2.53a2.73 2.73 0 0 1-3.84-.03l-4.31-4.37a2.75 2.75 0 0 1-.06-3.8l4.81-5.14L14.5 2.32A1.38 1.38 0 0 0 13.48 0Zm-2.87 13.07a1.38 1.38 0 1 0 0 2.76h9.03a1.38 1.38 0 1 0 0-2.76h-9.03Z" />
    </svg>
  );
}
