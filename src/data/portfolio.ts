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
  | "swap" | "tutor" | "detect" | "phone-server" | "object-editor" | "wave" | "satellite" | "api";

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
    "I am a B.Tech Information Technology student passionate about Artificial Intelligence, Machine Learning, and building intelligent software solutions.",
    "I enjoy developing end-to-end AI applications, exploring NLP, LLMs, RAG pipelines, and agentic workflows, while also working with backend engineering, APIs, and mobile application development. I love turning complex ideas into practical, scalable, and impactful solutions.",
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
export const focusAreas: { title: string; icon: SkillIcon; text: string }[] = [
  {
    title: "Backend Engineering",
    icon: "server",
    text: "Designing REST APIs with FastAPI, modelling data in PostgreSQL and Supabase, and wiring up Firebase services.",
  },
  {
    title: "AI / ML & LLM Apps",
    icon: "brain",
    text: "Building RAG pipelines, agentic workflows with LangChain and LangGraph, and deep-learning models for vision tasks.",
  },
  {
    title: "Mobile Development",
    icon: "layout",
    text: "Shipping cross-platform Flutter apps, from state management to push notifications and app releases.",
  },
];

/**
 * SKILLS
 * - logo: path to an SVG/PNG logo in /public/skills (brand logos).
 * - icon: used when there is no brand logo. One of:
 *         "database" | "brain" | "network" | "layers" | "bot" | "sparkles" | "server" | "message"
 */
export type SkillGlyph = "database" | "brain" | "network" | "layers" | "bot" | "sparkles" | "server" | "message";
export type Skill = { name: string; logo?: string; icon?: SkillGlyph };

export const skillGroups: { title: string; icon: SkillIcon; items: Skill[] }[] = [
  {
    title: "Programming Languages",
    icon: "code",
    items: [
      { name: "C++", logo: "/skills/cplusplus.svg" },
      { name: "Python", logo: "/skills/python.svg" },
      { name: "Dart", logo: "/skills/dart.svg" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: "layout",
    items: [
      { name: "Flutter", logo: "/skills/flutter.svg" },
      { name: "Dart", logo: "/skills/dart.svg" },
      { name: "Supabase", logo: "/skills/supabase.svg" },
      { name: "Firebase", logo: "/skills/firebase.svg" },
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    items: [
      { name: "FastAPI", logo: "/skills/fastapi.svg" },
      { name: "REST APIs", icon: "network" },
      { name: "PostgreSQL", logo: "/skills/postgresql.svg" },
      { name: "Supabase", logo: "/skills/supabase.svg" },
      { name: "Firebase", logo: "/skills/firebase.svg" },
    ],
  },
  {
    title: "AI/ML & Generative AI",
    icon: "brain",
    items: [
      { name: "Machine Learning", icon: "brain" },
      { name: "Deep Learning", icon: "layers" },
      { name: "LangChain", logo: "/skills/langchain.svg" },
      { name: "LangGraph", logo: "/skills/langgraph.svg" },
      { name: "RAG", icon: "sparkles" },
      { name: "LLM Applications", icon: "message" },
      { name: "Agentic AI", icon: "bot" },
      { name: "OpenAI APIs", logo: "/skills/openai.svg" },
      { name: "Hugging Face", logo: "/skills/huggingface.svg" },
      { name: "ChromaDB", icon: "database" },
    ],
  },
  {
    title: "Developer Tools",
    icon: "wrench",
    items: [
      { name: "Git", logo: "/skills/git.svg" },
      { name: "GitHub", logo: "/skills/github.svg" },
      { name: "Postman", logo: "/skills/postman.svg" },
      { name: "Jupyter Notebook", logo: "/skills/jupyter.svg" },
      { name: "Google Colab", logo: "/skills/googlecolab.svg" },
      { name: "Android Studio", logo: "/skills/androidstudio.svg" },
      { name: "VS Code", logo: "/skills/visualstudiocode.svg" },
    ],
  },
];
/**
 * PROJECTS
 * - Cards appear in this order, including within category filters.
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
  previewLabel?: string; // Optional wordmark for the illustrated project preview.
  image: string;
  github: string;
  demo: string;
  status?: string;
}[] = [
  {
    name: "Smart Waste Detection",
    subtitle: "Computer vision for recycling",
    description:
      "Users sign in with their face, then take or upload a photo to classify a waste item. A dashboard tracks their recycling points and scan history.",
    tags: ["Python", "Streamlit", "FastAPI", "YOLO", "ONNX Runtime", "Supabase"],
    category: "AI / ML",
    art: "detect",
    previewLabel: "Smart Waste",
    image: "",
    github: "https://github.com/Shreeyanshjanu/waste-detection-live-app",
    demo: "https://shreeyansh-smart-waste.streamlit.app/",
  },
  {
    name: "Phone to Any Server",
    subtitle: "Local hosting on Android",
    description:
      "Run FastAPI apps, static websites and Python scripts directly on an Android phone. Each project gets its own SQLite database and can run offline.",
    tags: ["Android", "Kotlin", "Python 3.13", "FastAPI", "SQLite", "Chaquopy"],
    category: "Mobile",
    art: "phone-server",
    previewLabel: "Phone to Any Server",
    image: "",
    github: "https://github.com/Shreeyanshjanu/Phone_To_Any_Server",
    demo: "https://shreeyanshjanu.github.io/Phone_To_Any_Server/",
  },
  {
    name: "Orbit AI Tutor",
    subtitle: "Document Q&A and adaptive quizzes",
    description:
      "Students ask questions about their notes, check answers against cited pages and practice with quizzes that adapt to their recent answers.",
    tags: ["Python", "Streamlit", "FastAPI", "LangChain", "LangGraph", "Supabase"],
    category: "AI / ML",
    art: "tutor",
    previewLabel: "Orbit AI Tutor",
    image: "",
    github: "https://github.com/Shreeyanshjanu/ai_tutor_chatbot",
    demo: "https://orbit-ai-tutor-shreeyansh.streamlit.app/",
    status: "Invite only",
  },
  {
    name: "Selective Object Editor",
    subtitle: "Image segmentation and recoloring",
    description:
      "Click an object in a photo to recolor it while preserving its texture and shadows. Refine the selection with extra clicks and compare the result with the original.",
    tags: ["Python", "PyTorch", "SAM", "OpenCV", "NumPy", "Gradio"],
    category: "AI / ML",
    art: "object-editor",
    previewLabel: "Selective Object Editor",
    image: "",
    github: "https://github.com/Shreeyanshjanu/selective-object-editor",
    demo: "https://huggingface.co/spaces/shreeyanshJanu/selective-object-editor-2",
  },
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
