/* =====================================================================
 *  PORTFOLIO CONTENT — EDIT EVERYTHING HERE
 *  ---------------------------------------------------------------------
 *  Every piece of text, link and image on the website comes from this
 *  file. You never need to touch the components to update content.
 *
 *  - Links left as "" (empty string) are shown as disabled
 *    "Coming soon" buttons until you fill them in.
 *  - Values marked  // EDIT ME  are placeholders you should replace.
 * ===================================================================== */

export type SkillIcon =
  | "code" | "layout" | "server" | "brain" | "wrench";

export type ProjectCategory = "AI / ML" | "Mobile" | "Full-stack";

export type ProjectArt =
  | "swap" | "tutor" | "detect" | "wave" | "satellite" | "api";

export const site = {
  /** Used for <title>, Open Graph and the footer. */
  url: "", // EDIT ME: your deployed URL, e.g. "https://shreeyansh.dev"
  title: "Shreeyansh Janu — Software Engineer & AI/ML Developer",
  description:
    "Portfolio of Shreeyansh Janu, a B.Tech IT student at LPU building full-stack apps, AI/LLM systems and Flutter mobile apps.",
};

export const profile = {
  firstName: "Shreeyansh",
  lastName: "Janu",
  copyrightYear: "2026", // EDIT ME each year (footer)
  initials: "SJ", // shown in the logo and the photo placeholder
  greeting: "Hi, I am",
  headline: "Software Engineer | AI/ML Developer",
  location: "Punjab, India", // EDIT ME (optional) — set to "" to hide

  /**
   * PROFILE PICTURE
   * 1. Put your photo in the /public folder, e.g. /public/profile.jpg
   * 2. Set the path below to "/profile.jpg"
   * Best results: portrait photo, 4:5 ratio (e.g. 1200 x 1500 px).
   * A cut-out photo with a transparent background (.png) matches the
   * reference design best. Leave "" to show the designed placeholder.
   */
  image: "/profile-main.png",

  /** Resume PDF: put it in /public (e.g. /public/resume.pdf) and set "/resume.pdf" */
  /**
   * HOVER CARD: image shown when someone hovers over your photo
   * (e.g. your Codolio card). Put it in /public and set the path, or "" to disable.
   */
  hoverImage: "/codolio-card.png",

  resumeUrl: "https://drive.google.com/file/d/1l-N7hlRVEFO_8cZUdyKrwRQTbtSigwGf/view",

  intro: [
    "I am a B.Tech Information Technology student passionate about software engineering, artificial intelligence, and building practical technology solutions.",
    "I enjoy solving complex problems, developing full-stack applications, and exploring AI-powered systems. My interests include backend engineering, AI/ML, LLM applications, and mobile application development.",
  ],
};

/** Social / coding profile links. Leave "" until you have them. */
export const socials = {
  email: "arthurmorgan5984@gmail.com",
  github: "https://github.com/Shreeyanshjanu",
  linkedin: "https://www.linkedin.com/in/shreeyanshjanu/",
  leetcode: "https://leetcode.com/u/shreeyanshjanu/",
};

/** The three focus areas shown under "About me". */
export const focusAreas = [
  {
    title: "Backend Engineering",
    text: "Designing REST APIs with FastAPI, modelling data in PostgreSQL and Supabase, and wiring up Firebase services.",
  },
  {
    title: "AI / ML & LLM Apps",
    text: "Building RAG pipelines, agentic workflows with LangChain and LangGraph, and deep-learning models for vision tasks.",
  },
  {
    title: "Mobile Development",
    text: "Shipping cross-platform Flutter apps, from state management to push notifications and app releases.",
  },
];

export const skillGroups: { title: string; icon: SkillIcon; items: string[] }[] = [
  { title: "Programming Languages", icon: "code", items: ["C++", "Python", "Dart", "SQL"] },
  {
    title: "Frontend & Mobile",
    icon: "layout",
    items: ["React", "Next.js", "Flutter", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend Development",
    icon: "server",
    items: ["FastAPI", "REST APIs", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    title: "AI/ML & Generative AI",
    icon: "brain",
    items: [
      "Machine Learning", "Deep Learning", "LangChain", "LangGraph", "RAG",
      "LLM Applications", "OpenAI APIs", "Hugging Face", "Qdrant", "ChromaDB",
    ],
  },
  {
    title: "Developer Tools",
    icon: "wrench",
    items: ["Git & GitHub", "Postman", "Jupyter Notebook", "Google Colab", "Android Studio", "VS Code"],
  },
];

/**
 * PROJECTS
 * - image: optional screenshot path in /public (e.g. "/projects/hostelswap.png").
 *          Leave "" to show the built-in illustrated preview (`art`).
 * - github / demo: leave "" until available.
 */
export const projects: {
  name: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  art: ProjectArt;
  image: string;
  github: string;
  demo: string;
  status?: string;
}[] = [
  {
    name: "HostelSwap",
    subtitle: "Hostel Room Swap Matchmaker",
    description:
      "A Flutter and FastAPI application designed to help students find suitable hostel room-swap matches.",
    tags: ["Flutter", "FastAPI", "Supabase", "Riverpod", "Firebase Cloud Messaging", "RAG"],
    category: "Full-stack",
    art: "swap",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "Adaptive AI Tutor",
    subtitle: "Agentic AI PDF-Based Learning Assistant",
    description:
      "An AI-powered learning assistant that uses document retrieval, contextual answers, page citations, quizzes, and learning progress tracking.",
    tags: ["Python", "LangChain", "OpenAI Embeddings", "Qdrant", "OpenRouter", "RAG"],
    category: "AI / ML",
    art: "tutor",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "Waste Detection System",
    subtitle: "Deep Learning-Based Waste Detection",
    description:
      "Waste detection using YOLOv6 with a FastAPI backend and Flutter frontend, including a facial recognition system.",
    tags: ["Python", "YOLOv6", "FastAPI", "Flutter", "Database Integration"],
    category: "AI / ML",
    art: "detect",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "Offline Multilingual Transceiver",
    subtitle: "Offline Multilingual Communication App",
    description:
      "A multilingual mobile application designed to support communication across Indian languages, with a focus on offline functionality.",
    tags: ["Flutter", "Android Development", "Speech Processing"],
    category: "Mobile",
    art: "wave",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "Satellite Super Resolution",
    subtitle: "Deep Learning Satellite Image Enhancement",
    description:
      "Enhancing medium-resolution satellite imagery using deep learning-based super-resolution techniques.",
    tags: ["Python", "Deep Learning", "Satellite Imagery", "FastAPI"],
    category: "AI / ML",
    art: "satellite",
    image: "",
    github: "",
    demo: "",
  },
  {
    name: "API Dash / AI Evaluation",
    subtitle: "Multimodal AI & Agent API Evaluation",
    description:
      "An ongoing exploration of multimodal AI and agent API evaluation, including integration and testing of different AI providers.",
    tags: ["Flutter", "Dart", "AI APIs", "Generative AI"],
    category: "Mobile",
    art: "api",
    image: "",
    github: "",
    demo: "",
    status: "Ongoing",
  },
];

/**
 * EXPERIENCE / CONTRIBUTIONS
 * Placeholder entries — replace with real roles, internships or
 * open-source contributions. Set to [] to hide the section.
 */
export const experience: { role: string; org: string; period: string; text: string; placeholder?: boolean }[] = [
  {
    role: "Your role or contribution", // EDIT ME
    org: "Organization / Open-source project", // EDIT ME
    period: "Month Year — Present", // EDIT ME
    text: "Describe what you built, the stack you used and the impact it had. This entry is a placeholder.", // EDIT ME
    placeholder: true,
  },
  {
    role: "Android App Developer",
    org: "Independent",
    period: "Dates — EDIT ME",
    text: "Developed and published Android applications. Add the app names and store links here.", // EDIT ME
  },
];

/** Achievement highlights. Do not add anything you can't verify. */
export const achievements = [
  { value: "450+", label: "LeetCode problems solved" },
  { value: "DSA", label: "Strong interest in Data Structures & Algorithms" },
  { value: "Android", label: "Developed and published Android applications" },
  { value: "Full-stack + AI", label: "Built full-stack and AI-powered projects" },
];

export const education = {
  degree: "B.Tech in Information Technology",
  school: "Lovely Professional University (LPU)",
  status: "Currently in 6th semester",
  graduation: "2028",
  cgpa: "", // EDIT ME: e.g. "8.5 / 10" — leave "" to hide
};

export const contact = {
  heading: "Let's build something together",
  text: "I'm open to internships, collaborations and interesting engineering problems. Send a message and I'll get back to you.",
};
