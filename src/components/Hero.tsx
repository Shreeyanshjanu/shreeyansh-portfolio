"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AtSign, ArrowDown, Download } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui";

function SocialSquare({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const cls =
    "flex size-12 items-center justify-center bg-[#F9C80E] text-ink shadow-[0_4px_6px_rgba(0,0,0,0.25)] transition-all duration-300";
  if (!href)
    return (
      <span aria-label={`${label} (coming soon)`} title={`${label} — coming soon`} className={`${cls} cursor-not-allowed opacity-60`}>
        {children}
      </span>
    );
  return (
    <a href={href} aria-label={label} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"
      className={`${cls} hover:-translate-y-1 hover:bg-ink hover:text-white hover:shadow-[0_10px_18px_rgba(0,0,0,0.3)]`}>
      {children}
    </a>
  );
}

/** Profile photo, or a designed placeholder when profile.image is "". */
function Portrait() {
  const [flipped, setFlipped] = useState(false);
  if (profile.image) {
    return (
      <div className="relative mx-auto w-[86%]">
        {/* yellow offset outline */}
        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border-[3px] border-[#F9C80E]" />
        <div
          className="group/photo relative aspect-square overflow-hidden rounded-[28px] bg-neutral-200 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
          {...(profile.hoverImage ? { tabIndex: 0, onClick: () => setFlipped((v) => !v), "aria-label": "Photo — hover or tap to see coding profile card" } : {})}
        >
          <Image src={profile.image} alt={`Portrait of ${profile.firstName} ${profile.lastName}`} fill priority
            sizes="(min-width: 1024px) 36vw, 80vw"
            className={`object-cover object-top transition-all duration-500 ${profile.hoverImage ? `group-hover/photo:scale-105 group-hover/photo:opacity-0 group-focus/photo:opacity-0 ${flipped ? "opacity-0" : ""}` : ""}`} />
          {profile.hoverImage && (
            <Image src={profile.hoverImage} alt={`${profile.firstName}'s coding profile card`} fill
              sizes="(min-width: 1024px) 36vw, 80vw"
              className={`bg-white object-contain p-2 transition-all duration-500 group-hover/photo:opacity-100 group-focus/photo:opacity-100 ${flipped ? "opacity-100" : "opacity-0"}`} />
          )}
        </div>
      </div>
    );
  }
  return (
    <div role="img" aria-label={`${profile.firstName} ${profile.lastName} monogram`}
      className="dots relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] border border-white/10 bg-gradient-to-b from-neutral-800 to-neutral-950">
      {/* soft light from above */}
      <div className="absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12),transparent_70%)]" />
      {/* abstract bust silhouette */}
      <svg viewBox="0 0 400 500" className="absolute inset-x-0 bottom-0 w-full text-white/[0.06]" aria-hidden="true">
        <path d="M40 500c0-110 72-190 160-190s160 80 160 190Z" fill="currentColor" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-[clamp(5rem,11vw,9rem)] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]">
          {profile.initials}
        </span>
        <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.4em] text-white/40">Engineer · Builder</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const up = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease },
  });
  const mail = socials.email ? `mailto:${socials.email}` : "";

  return (
    <section id="top" aria-labelledby="hero-name" className="relative overflow-hidden bg-[#F9C80E] lg:min-h-[100svh]">
      {/* black diagonal panel (desktop) */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { x: "12%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease }}
        className="hero-split absolute inset-y-0 right-0 hidden w-[60%] bg-ink lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl px-6 lg:min-h-[100svh] lg:grid-cols-[1fr_1fr] lg:px-12">
        <div className="flex flex-col justify-center pb-14 pt-32 lg:py-32">
          <motion.p {...up(0.1)} className="font-display text-2xl font-bold sm:text-3xl">{profile.greeting}</motion.p>
          <motion.h1 {...up(0.2)} id="hero-name"
            className="mt-5 font-display text-[clamp(2.75rem,6.4vw,5.25rem)] font-bold leading-[0.95] tracking-tight">
            {profile.firstName}
            <br />
            {profile.lastName}
          </motion.h1>
          <motion.p {...up(0.3)} className="mt-5 font-display text-lg font-bold text-ink/60 sm:text-xl">{profile.headline}</motion.p>

          <motion.div {...up(0.4)} className="mt-12 flex flex-wrap items-center gap-5">
            <SocialSquare href={mail} label="Email"><AtSign className="size-6" strokeWidth={2.5} /></SocialSquare>
            <SocialSquare href={socials.github} label="GitHub"><GithubIcon className="size-6" /></SocialSquare>
            <SocialSquare href={socials.linkedin} label="LinkedIn"><LinkedinIcon className="size-5" /></SocialSquare>
          </motion.div>

          {profile.resumeUrl && (
            <motion.div {...up(0.5)} className="mt-8">
              <a href={profile.resumeUrl} {...(profile.resumeUrl.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(0,0,0,0.7)]">
                Download Resume
                <span className="flex size-8 items-center justify-center rounded-full bg-[#F9C80E] text-ink transition-transform duration-300 group-hover:translate-y-0.5">
                  <Download className="size-4" strokeWidth={2.5} />
                </span>
              </a>
            </motion.div>
          )}
        </div>

        {/* portrait: black block on mobile, sits on the diagonal panel on desktop */}
        <div className="relative -mx-6 flex items-center justify-center bg-ink px-6 py-14 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-28">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease }}
            className="w-full max-w-[400px] lg:max-w-[480px] lg:translate-x-[8%]"
          >
            <Portrait />
          </motion.div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About"
        className="absolute bottom-8 right-8 hidden size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-ink lg:flex">
        <ArrowDown className="size-5 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
