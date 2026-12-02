import type { ReelMode } from "@/components/reel/engine";
import { GRADES } from "@/content/site";

export type Screen = {
  src: string;
  alt: string;
  width: number;
  height: number;
  span?: "wide" | "narrow";
  paper?: boolean;
};

export type Install = {
  name: string;
  logo: string;
  registry: string;
  command: string;
  href: string;
  invert?: boolean;
  wide?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  why: string;
  features: { name: string; line: string }[];
  stack: string[];
  status: string;
  year: string;
  featured: boolean;
  mode: ReelMode;
  grade: string;
  frameLabel: string;
  cover?: string;
  screens?: Screen[];
  post?: string;
  github?: string;
  live?: string;
  site?: string;
  install?: Install[];
};

export const projects: Project[] = [
  {
    slug: "popsub",
    name: "PopSub",
    cover: "/images/blog/building-popsub/cover.svg",
    summary:
      "A self-hosted realtime server in Rust. When a user's connection drops, they get every message they missed, in order, once they're back.",
    why: "Hosted realtime services deliver a message to whoever is connected at that moment and keep no history, so a phone that loses signal loses the message. PopSub writes every message to its own disk before sending it, and a client that reconnects carries on from the last one it saw. It is one binary and a data directory, with client libraries for TypeScript, Python, Go and Rust and a JSON protocol anything else can speak.",
    features: [
      {
        name: "Users get what they missed",
        line: "Every message gets a number in its topic's log. A client that reconnects or restarts carries on from the last number it saw, with no gaps and no repeats.",
      },
      {
        name: "Stored before it's sent",
        line: "Each message is written to disk before any subscriber gets it, so a server crash never loses a message someone already saw.",
      },
      {
        name: "Delivery confirmed per user",
        line: "With QoS 1 each subscriber acknowledges each message and PopSub resends until it does. Messages that keep failing go to a dead-letter topic.",
      },
      {
        name: "Wildcards and worker groups",
        line: "Subscribe to orders/# to get every order topic, or share a topic across a group of workers so each message goes to one of them.",
      },
      {
        name: "Tokens from your backend",
        line: "Your app signs a short-lived token listing the topics a user may read and write. You don't create PopSub accounts for your users.",
      },
      {
        name: "Clients for four languages",
        line: "The TypeScript, Python, Go and Rust clients reconnect, resubscribe, renew tokens, acknowledge and drop duplicates for you. All four pass the same test suite.",
      },
    ],
    stack: ["Rust", "Tokio", "WebSocket", "TypeScript", "Python", "Go"],
    status: "Released, v0.4.0",
    year: "2026",
    featured: true,
    mode: "broker",
    grade: GRADES.sodium,
    frameLabel: "Trails converging on a broker and fanning out to subscribers",
    screens: [
      {
        src: "/images/projects/popsub/home.jpg",
        alt: "popsub.dev: the headline 'Publish once. Every user catches up.' above a terminal where a stopped subscriber restarts and prints the two messages it missed",
        width: 1512,
        height: 793,
        span: "wide",
      },
      {
        src: "/images/projects/popsub/quickstart.jpg",
        alt: "The quickstart on popsub.dev: numbered steps to start the server, create an account and subscribe from your language",
        width: 1512,
        height: 793,
        span: "wide",
      },
    ],
    post: "building-popsub",
    github: "https://github.com/soumyadepp/popsub",
    site: "https://popsub.dev",
    install: [
      {
        name: "Rust",
        logo: "/images/logos/rust.svg",
        invert: true,
        registry: "crates.io",
        command: "cargo add popsub_sdk",
        href: "https://crates.io/crates/popsub_sdk",
      },
      {
        name: "TypeScript",
        logo: "/images/logos/typescript.svg",
        registry: "npm",
        command: "npm install popsub",
        href: "https://www.npmjs.com/package/popsub",
      },
      {
        name: "Python",
        logo: "/images/logos/python.svg",
        registry: "PyPI",
        command: "pip install popsub",
        href: "https://pypi.org/project/popsub/",
      },
      {
        name: "Go",
        logo: "/images/logos/go.svg",
        registry: "Go modules",
        command: "go get github.com/soumyadepp/popsub/clients/go@latest",
        href: "https://pkg.go.dev/github.com/soumyadepp/popsub/clients/go",
      },
      {
        name: "Server",
        logo: "/images/logos/docker.svg",
        registry: "ghcr.io",
        command: "docker pull ghcr.io/soumyadepp/popsub:0.4",
        href: "https://github.com/soumyadepp/popsub/pkgs/container/popsub",
        wide: true,
      },
    ],
  },
  {
    slug: "neurosim",
    name: "neurosim",
    summary:
      "An interactive brain simulator showing how dementia spreads through a real map of the human brain.",
    why: "Disease progression is hard to picture from a paper. neurosim lets you watch a model of it move through the brain's own wiring, and checks that model against published patient data.",
    features: [
      {
        name: "A real connectome",
        line: "The simulation runs on a measured map of brain connections.",
      },
      {
        name: "Spread you can watch",
        line: "The model advances step by step across regions.",
      },
      {
        name: "Checked against evidence",
        line: "Results are compared with imaging from living patients.",
      },
      {
        name: "Works on a phone",
        line: "The story view is sized and tuned for small screens.",
      },
    ],
    stack: ["TypeScript", "Vite"],
    status: "Live",
    year: "2026",
    featured: true,
    mode: "spiral",
    grade: GRADES.daylight,
    frameLabel: "Trails spreading outward from a centre",
    screens: [
      {
        src: "/images/projects/neurosim/story.jpg",
        alt: "The simulator at age 77: a brain model above a chart of how treatment timing changes the outcome",
        width: 1512,
        height: 793,
        span: "wide",
      },
      {
        src: "/images/projects/neurosim/landing.jpg",
        alt: "The opening screen, with the headline that dementia begins years before anyone notices",
        width: 1512,
        height: 850,
        span: "wide",
      },
    ],
    github: "https://github.com/soumyadepp/neurosim",
    live: "https://soumyadepp.github.io/neurosim/",
  },
  {
    slug: "movewell",
    name: "MoveWell",
    summary:
      "Gentle, camera-guided exercise for older adults, in English and Hindi.",
    why: "Physiotherapy exercises are easy to do wrong at home. MoveWell watches through the camera and guides each movement, built first for older adults who may not be comfortable with apps.",
    features: [
      {
        name: "Camera guidance",
        line: "Pose tracking follows each movement as it happens.",
      },
      {
        name: "Hands-free sessions",
        line: "Spoken commands work even when they are misheard.",
      },
      {
        name: "A personal range",
        line: "Targets adjust to how far each person can move.",
      },
      { name: "Two languages", line: "English and Hindi throughout." },
    ],
    stack: ["Svelte", "MediaPipe", "TypeScript"],
    status: "Live",
    year: "2026",
    featured: true,
    mode: "contours",
    grade: GRADES.moss,
    frameLabel: "Contour lines slowly shifting like a map of terrain",
    screens: [
      {
        src: "/images/projects/movewell/today.jpg",
        alt: "The Today screen, greeting the user with the day's four-minute session",
        width: 1512,
        height: 793,
        span: "wide",
      },
      {
        src: "/images/projects/movewell/exercises.jpg",
        alt: "The six exercises in the plan, each with a photograph and its purpose",
        width: 1512,
        height: 793,
      },
      {
        src: "/images/projects/movewell/exercise.jpg",
        alt: "An exercise page with numbered steps, why it helps and a safety note",
        width: 1512,
        height: 793,
      },
      {
        src: "/images/projects/movewell/week.jpg",
        alt: "The weekly view with daily minutes and recent sessions",
        width: 1512,
        height: 793,
      },
      {
        src: "/images/projects/movewell/welcome.jpg",
        alt: "The welcome screen that sets the app up in three steps",
        width: 1512,
        height: 850,
      },
    ],
    github: "https://github.com/soumyadepp/movewell",
    live: "https://soumyadepp.github.io/movewell/",
  },
  {
    slug: "format-benchmark",
    name: "Format benchmark",
    cover: "/images/projects/format-benchmark/cover.svg",
    summary:
      "Measures how language models respond when given the same data in different formats.",
    why: "The format you hand a model changes what it costs and how well it answers. This toolkit measures the difference on the same data.",
    features: [
      {
        name: "Several formats",
        line: "The same data is sent as JSON, TOON and other encodings.",
      },
      {
        name: "Comparable results",
        line: "Responses are scored the same way for every format.",
      },
    ],
    stack: ["Python"],
    status: "Open source",
    year: "2026",
    featured: false,
    mode: "waves",
    grade: GRADES.paper,
    frameLabel: "Lines of light rising and falling like waves",
    github: "https://github.com/soumyadepp/benchmark-json-toon-vsc",
  },
  {
    slug: "photorecipe",
    name: "PhotoRecipe",
    summary:
      "Photograph your ingredients and get a complete, editable recipe in seconds.",
    why: "Deciding what to cook from what is already in the kitchen is a small daily problem. PhotoRecipe identifies the ingredients in a photo and writes a recipe around them.",
    features: [
      {
        name: "Ingredient recognition",
        line: "A vision model identifies what is in the photo.",
      },
      {
        name: "Recipe generation",
        line: "A name, ingredient list and steps, written on the spot.",
      },
      {
        name: "Editable and exportable",
        line: "Change anything, then save it as a PDF.",
      },
    ],
    stack: ["Next.js", "Gemini", "Genkit", "Firebase"],
    status: "Archived",
    year: "2025",
    featured: false,
    mode: "contours",
    grade: GRADES.sodium,
    frameLabel: "Contour lines slowly shifting like a map of terrain",
    screens: [
      {
        src: "/images/projects/photorecipe/home.jpg",
        alt: "The start screen: upload a photo or paste an image link to get a recipe",
        width: 1512,
        height: 850,
        span: "wide",
      },
    ],
    github: "https://github.com/soumyadepp/PhotoRecipe",
  },
];

/**
 * Finds a project by its URL slug.
 *
 * Args:
 *   slug: The slug from the route.
 *
 * Returns:
 *   The matching project, or undefined when there is none.
 */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
