"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Brain, Braces, MonitorSmartphone, Server, ServerCog, BrainCircuit, ToolCase, Smartphone, Database, ExternalLink,
  Compass, type LucideIcon,
  GraduationCap, ArrowUp, Send, Mail, Briefcase, Trophy, Sparkles, Layers, Network, Bot, MessageSquareText,
} from "lucide-react";
import {
  profile, focusAreas, skillGroups, projects, experience, achievements, education, contact, socials,
  type SkillIcon, type SkillGlyph, type ProjectCategory,
} from "@/data/portfolio";
import { Reveal, SectionTitle, LinkButton, GithubIcon, LinkedinIcon, LeetcodeIcon } from "./ui";
import ProjectArt from "./ProjectArt";

const skillIcons: Record<SkillIcon, { Icon: LucideIcon; colors: string }> = {
  code: { Icon: Braces, colors: "bg-blue-50 text-blue-700" },
  layout: { Icon: MonitorSmartphone, colors: "bg-sky-50 text-sky-700" },
  server: { Icon: ServerCog, colors: "bg-teal-50 text-teal-700" },
  brain: { Icon: BrainCircuit, colors: "bg-violet-50 text-violet-700" },
  wrench: { Icon: ToolCase, colors: "bg-orange-50 text-orange-700" },
};

function CategoryHeading({ icon, title }: { icon: SkillIcon; title: string }) {
  const { Icon, colors } = skillIcons[icon];
  return (
    <h3 className="flex items-center gap-3 font-sans text-sm font-bold uppercase leading-5 tracking-[0.12em]">
      <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-lg ${colors}`}>
        <Icon className="size-7 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110" strokeWidth={1.8} />
      </span>
      <span className="text-balance">{title}</span>
    </h3>
  );
}

const glyphs: Record<SkillGlyph, React.ElementType> = {
  database: Database, brain: Brain, network: Network, layers: Layers, bot: Bot, sparkles: Sparkles, server: Server, message: MessageSquareText,
};

/* ------------------------------- ABOUT ------------------------------- */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle id="about-title">About me</SectionTitle>
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl space-y-5 text-center text-[15px] leading-8 text-neutral-600 sm:text-base">
          {profile.intro.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <a href="#portfolio" className="group relative inline-flex items-center gap-3 border-y-2 border-ink px-6 py-2.5 text-sm font-bold uppercase tracking-[0.2em]">
            <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 group-hover:scale-x-100" />
            <span className="relative inline-flex items-center gap-2.5 transition-colors duration-500 group-hover:text-white">
              <Compass aria-hidden="true" className="size-5" /> Explore
            </span>
          </a>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 md:grid-cols-3">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={0.08 * i} className="group bg-white p-5 text-ink transition-colors duration-500 hover:bg-ink hover:text-white sm:p-7 md:max-lg:p-4 lg:px-6">
              <CategoryHeading icon={f.icon} title={f.title} />
              <p className="mt-5 text-sm leading-7 text-neutral-600 transition-colors duration-500 group-hover:text-neutral-300">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- SKILLS ------------------------------ */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="dots-dark bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle id="skills-title">
          <span className="flex items-center gap-3">
            <Layers aria-hidden="true" className="size-6 sm:size-7" /> Skills
          </span>
        </SectionTitle>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-7 text-neutral-500">
            The languages, frameworks and tools I use to take ideas from a notebook to production.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 md:max-lg:grid-flow-dense lg:grid-cols-6">
          {skillGroups.map((g, i) => {
            const span = i < 2 ? "lg:col-span-3" : i === 3 ? "md:col-span-2" : "lg:col-span-2";
            return (
              <Reveal key={g.title} delay={0.06 * i} className={span}>
                <article className="group h-full border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[8px_8px_0_#0b0b0b]">
                  <CategoryHeading icon={g.icon} title={g.title} />
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {g.items.map((s) => {
                      const Glyph = s.icon ? glyphs[s.icon] : null;
                      return (
                        <li key={s.name} className="group/skill flex items-center gap-2 border border-neutral-200 bg-white py-1.5 pl-2 pr-3 text-[13px] font-medium text-neutral-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:text-ink">
                          <span className="flex size-6 items-center justify-center">
                            {s.logo ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={s.logo} alt="" width={20} height={20} loading="lazy" className="size-5 object-contain" />
                            ) : Glyph ? (
                              <Glyph className="size-[18px] text-ink" strokeWidth={1.8} />
                            ) : null}
                          </span>
                          {s.name}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ PROJECTS ----------------------------- */
const filters: ("All" | ProjectCategory)[] = ["All", "AI / ML", "Full-stack", "Mobile"];

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle id="portfolio-title">Portfolio</SectionTitle>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {filters.map((f) => (
              <button key={f} role="tab" aria-selected={active === f} onClick={() => setActive(f)}
                className={`relative pb-2 text-xs font-bold uppercase tracking-[0.18em] transition-colors ${active === f ? "text-ink" : "text-ash hover:text-ink"}`}>
                {f}
                {active === f && <motion.span layoutId="filter-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-14 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article key={p.name} layout
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col border border-neutral-200 bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.35)]">
                <div className="dots relative aspect-[16/10] overflow-hidden bg-ink">
                  {p.image ? (
                    <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="absolute inset-0 p-6"><ProjectArt art={p.art} label={p.previewLabel} /></div>
                  )}
                  <span className="absolute left-4 top-4 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">{p.category}</span>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer"
                      aria-label={`Open ${p.name} live demo in a new tab`}
                      className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
                      <span className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-white/40 bg-ink/70 text-white transition-colors hover:bg-white hover:text-ink">
                        <ExternalLink aria-hidden="true" className="size-4" />
                      </span>
                    </a>
                  )}
                  {p.status && (
                    <span className="absolute right-4 top-4 flex items-center gap-1.5 border border-white/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                      <span className="size-1.5 rounded-full bg-white motion-safe:animate-pulse" /> {p.status}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ash">{p.subtitle}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{p.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.tags.map((t) => <li key={t} className="bg-mist px-2.5 py-1 text-[11px] font-semibold text-neutral-700">{t}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <LinkButton href={p.github} icon={<GithubIcon className="size-4" />}>GitHub</LinkButton>
                    <LinkButton href={p.demo} variant="outline" icon={<ExternalLink className="size-4" />}>Live demo</LinkButton>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <Reveal className="mt-14 text-center font-display text-lg font-semibold text-ash">And many more to come.</Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- EXPERIENCE ---------------------------- */
export function Experience() {
  if (!experience.length) return null;
  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle id="exp-title">Experience</SectionTitle>
        <ol className="relative mt-16 space-y-10 border-l-2 border-ink pl-8 sm:pl-12">
          {experience.map((e, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <li className="relative">
                <span className="absolute -left-[42px] top-1 flex size-5 items-center justify-center bg-ink sm:-left-[58px]">
                  <Briefcase className="size-3 text-white" />
                </span>
                <div className={`bg-white p-7 ${e.placeholder ? "border border-dashed border-neutral-400" : "border border-neutral-200"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{e.role}</h3>
                    {e.period && <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ash">{e.period}</span>}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-neutral-700">{e.org}</p>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{e.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------- ACHIEVEMENTS --------------------------- */
const profileLinks = [
  { label: "GitHub", href: socials.github, Icon: GithubIcon, note: "Code & projects" },
  { label: "LeetCode", href: socials.leetcode, Icon: LeetcodeIcon, note: "450+ problems solved" },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon, note: "Professional profile" },
  { label: "Email", href: socials.email ? `mailto:${socials.email}` : "", Icon: ({ className }: { className?: string }) => <Mail className={className} />, note: socials.email || "Get in touch" },
];
const achIcons = [Trophy, Sparkles, Smartphone, Layers];

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="ach-title" className="dots bg-ink py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle id="ach-title" dark>Achievements</SectionTitle>
        <div className="mt-16 grid grid-cols-2 gap-px bg-white/15 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = achIcons[i % achIcons.length];
            return (
              <Reveal key={a.label} delay={0.07 * i} className="bg-ink p-5 sm:p-8">
                <Icon className="size-6 text-white/50" strokeWidth={1.6} />
                <p className="mt-5 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">{a.value}</p>
                <p className="mt-2 text-sm leading-6 text-neutral-400">{a.label}</p>
              </Reveal>
            );
          })}
        </div>

        <h3 className="mt-20 text-center text-xs font-bold uppercase tracking-[0.22em] text-neutral-400">Coding profiles</h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profileLinks.map(({ label, href, Icon, note }, i) => {
            const inner = (
              <>
                <Icon className="size-6" />
                <div className="min-w-0">
                  <p className="font-bold">{label}</p>
                  <p className="truncate text-xs text-neutral-400 group-hover:text-neutral-600">{href ? note : "Link coming soon"}</p>
                </div>
                {href && <ExternalLink className="ml-auto size-4 opacity-0 transition-opacity group-hover:opacity-100" />}
              </>
            );
            const cls = "group flex items-center gap-4 border border-white/20 p-5 transition-all duration-300";
            return (
              <Reveal key={label} delay={0.06 * i}>
                {href ? (
                  <a href={href} target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" className={`${cls} hover:border-white hover:bg-white hover:text-ink`}>{inner}</a>
                ) : (
                  <div aria-disabled="true" className={`${cls} border-dashed opacity-60`}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ EDUCATION ---------------------------- */
export function Education() {
  const facts = [
    { k: "Status", v: education.status },
    { k: "Graduation", v: `Expected ${education.graduation}` },
    ...(education.cgpa ? [{ k: "CGPA", v: education.cgpa }] : []),
  ];
  return (
    <section id="education" aria-labelledby="edu-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle id="edu-title">Education</SectionTitle>
        <Reveal delay={0.1}>
          <article className="mt-16 grid border-[3px] border-ink md:grid-cols-[auto_1fr]">
            <div className="flex items-center justify-center bg-ink p-10 text-white">
              <GraduationCap className="size-14" strokeWidth={1.4} />
            </div>
            <div className="p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{education.degree}</h3>
              <p className="mt-2 font-semibold text-neutral-600">{education.school}</p>
              <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-ash">{f.k}</dt>
                    <dd className="mt-1 font-semibold">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- CONTACT ----------------------------- */
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const canSend = Boolean(socials.email);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
  };
  const field = "w-full border-0 border-b-2 border-white/30 bg-transparent px-1 py-3 text-white placeholder:text-neutral-500 transition-colors focus:border-white focus:outline-none";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-neutral-900 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionTitle id="contact-title" dark>Contact</SectionTitle>
        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="font-display text-2xl font-bold sm:text-3xl">{contact.heading}</p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-neutral-400">{contact.text}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <form onSubmit={submit} className="mt-12 space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input required className={field} placeholder="Enter your name*" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="block">
                <span className="sr-only">Your email</span>
                <input required type="email" className={field} placeholder="Enter your email*" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea required rows={4} className={`${field} resize-none`} placeholder="Your message*" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <div className="flex justify-center pt-2">
              <button type="submit" disabled={!canSend} title={canSend ? undefined : "Email address coming soon"}
                className="group inline-flex items-center gap-3 border-y-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white">
                Submit <Send className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- FOOTER ------------------------------ */
export function Footer() {
  const name = `${profile.firstName} ${profile.lastName}`;
  const icons = [
    { href: socials.github, label: "GitHub", el: <GithubIcon className="size-5" /> },
    { href: socials.linkedin, label: "LinkedIn", el: <LinkedinIcon className="size-5" /> },
    { href: socials.leetcode, label: "LeetCode", el: <LeetcodeIcon className="size-5" /> },
    { href: socials.email ? `mailto:${socials.email}` : "", label: "Email", el: <Mail className="size-5" /> },
  ].filter((i) => i.href);

  return (
    <footer className="bg-ink py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6">
        <a href="#top" aria-label="Back to top"
          className="flex size-12 items-center justify-center rounded-full border border-white/30 transition-all hover:-translate-y-1 hover:bg-white hover:text-ink">
          <ArrowUp className="size-5" />
        </a>
        <p className="text-xs font-bold uppercase tracking-[0.3em]">Back to top</p>
        {icons.length > 0 && (
          <ul className="flex gap-4">
            {icons.map((i) => (
              <li key={i.label}>
                <a href={i.href} aria-label={i.label} target="_blank" rel="noopener noreferrer"
                  className="flex size-11 items-center justify-center bg-white/10 transition-colors hover:bg-white hover:text-ink">{i.el}</a>
              </li>
            ))}
          </ul>
        )}
        <p className="text-center text-xs text-neutral-500">© {profile.copyrightYear} {name}. Designed &amp; built with Next.js.</p>
      </div>
    </footer>
  );
}
