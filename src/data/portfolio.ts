// ===============================================================
//  Projects on the /portfolio page, most important first.
//  Copy an entry to add more. If this list is empty, Portfolio
//  disappears from the menu and footer by itself.
//  Every number here should be traceable to the linked repo.
// ===============================================================

export interface PortfolioProject {
  // Used in links, e.g. /portfolio#diver-detection
  id: string;
  title: string;
  date: string;
  // Where or why you built it, and your part if it was a team project
  context: string;
  // One or two sentences: what it is
  summary: string;
  // What you did and what came of it
  points: string[];
  tools: string[];
  links: { href: string; label: string }[];
  // Optional pair of pictures, side by side. Put files in /public/portfolio.
  images?: {
    items: { src: string; alt: string; label: string }[];
    note?: string;
  };
  // Optional small results table. `best` marks the row to notice.
  results?: {
    caption: string;
    rows: { label: string; value: string; best?: boolean }[];
    note?: string;
  };
  // Optional tagged sentence (used by the language tagger)
  example?: {
    caption: string;
    words: { text: string; tag: string; highlight?: boolean }[];
  };
}

export const portfolio: PortfolioProject[] = [
  {
    id: "diver-detection",
    title: "Diver Detection in 3D Sonar",
    date: "Nov 2026 – now",
    context: "Research at ERA Lab, University of South Florida",
    summary:
      "Finding divers in sparse 3D sonar point clouds. I compare 3D encoders on the Diver3D dataset to learn which one works best and whether pretraining on other sensors helps.",
    points: [
      "Fine-tuning a pretrained transformer encoder, then adding data augmentation, weight averaging and a full-rotation head, raised validation AP3D@0.35 from 0.349 (the best earlier model) to 0.650.",
      "Compared more than 100 training runs. Five pretrained encoders got the same recipe and three seeds each, and a 37M-parameter model tied with a 108M one.",
      "Traced a failing idea to its cause and fixed it: a full-rotation box head found 99% of divers in training frames but only 66% in validation. Copy-paste training took it from 0.460 to 0.650.",
      "Next: fusing my sonar model with a teammate's camera model built on DINOv3.",
    ],
    tools: ["Python", "PyTorch", "OpenPCDet", "Point Clouds", "Transformers"],
    links: [
      { href: "/portfolio/diver-detection", label: "See the research" },
      { href: "https://github.com/Kaiserxr/diver3d-sva", label: "Code" },
      {
        href: "https://github.com/Kaiserxr/diver3d-sva/blob/main/docs/RESULTS.md",
        label: "Full results log",
      },
    ],
    images: {
      items: [
        { src: "/diver/tilted.jpg", alt: "Diver leaning forward above a rocky floor", label: "What the camera sees" },
        { src: "/portfolio/sonar-tilted.png", alt: "The same diver as a cloud of orange sonar points inside a box", label: "What the sonar sees" },
      ],
      note: "The same moment from both sensors. The model has to find the box.",
    },
    results: {
      caption: "Detection score (AP3D@0.35), higher is better",
      rows: [
        { label: "Sparse convolution baseline", value: "0.315 ± 0.035" },
        { label: "Dense convolution", value: "0.349 ± 0.013" },
        { label: "Pretrained encoder", value: "0.434 ± 0.028" },
        { label: "Same encoder, with augmentation and weight averaging", value: "0.569 ± 0.011" },
        { label: "Full-rotation head and copy-paste training", value: "0.650 ± 0.009", best: true },
      ],
      note: "Mean ± standard deviation over three seeds on the validation split. Not test-set results.",
    },
  },
  {
    id: "flympics",
    title: "Flympics",
    date: "Oct – Nov 2026",
    context: "Team project. I built two events and one experiment.",
    summary:
      "Virtual Olympic events played by a neural network wired from a real fruit-fly connectome: 135 neurons and 2,770 connections.",
    points: [
      "Built the Archery and Steeplechase events and trained the fly's inputs and outputs for both with an evolution strategy, leaving its wiring untouched.",
      "The trained steeplechase fly clears all 12 barriers in 141.0 seconds, though it splashes in all four water pits. The untrained one stops after about 3 of the 600 body lengths.",
      "Wrote the ablation experiment, which removes chosen neurons and compares the effect with 50 random removals.",
    ],
    tools: ["Python", "NumPy", "SciPy", "Evolution Strategies"],
    links: [
      { href: "https://flympics.vercel.app", label: "Run the fly" },
      { href: "https://github.com/bekhruzmd/flympics", label: "Team code" },
      { href: "https://github.com/bekhruzmd/flympics/blob/main/docs/evolution-training.md", label: "How the training works" },
    ],
    images: {
      items: [
        { src: "/portfolio/flympics-archery.jpg", alt: "A 3D fruit fly facing two archery targets. The trained fly's arrows sit near the center.", label: "Archery" },
        { src: "/portfolio/flympics-steeplechase.jpg", alt: "3D fruit flies racing on a red track, the trained fly in mid-air over a barrier", label: "Steeplechase" },
      ],
      note: "My two events on the team's website. The fly's body is a real micro-CT scan from NeuroMechFly.",
    },
    results: {
      caption: "Archery, average points out of 60",
      rows: [
        { label: "Untrained fly", value: "41.4" },
        { label: "Trained fly", value: "55.0", best: true },
        { label: "Hand-written rule that knows the physics", value: "59.9" },
      ],
      note: "Averaged over 100 wind conditions not used in training. A teammate later tuned the connections too, reaching 58.4.",
    },
  },
  {
    id: "code-switching",
    title: "Vietnamese–English Code-Switching Tagger",
    date: "Nov 2026",
    context: "Capstone project, CAI 1000",
    summary:
      "Vietnamese speakers often mix in English and skip the accent marks when they type. This model labels each word in a sentence as Vietnamese or English.",
    points: [
      "The first version dropped to 83.8% on accent-free text. Adding a feature for common English words brought it to 93.9%.",
      "It scores 94.8% on accented text from CanVEC, a sample of real family conversations (592 scored words), using 155 training sentences.",
      "On my own 20 accent-free chat sentences, accuracy went from 81.6% to 98.6%.",
    ],
    tools: ["Python", "scikit-learn", "Logistic Regression", "Jupyter"],
    links: [{ href: "https://github.com/Kaiserxr/Codeswitch-vn", label: "Code" }],
    example: {
      caption: "Example output, English words underlined",
      words: [
        { text: "hom", tag: "VI" },
        { text: "nay", tag: "VI" },
        { text: "minh", tag: "VI" },
        { text: "co", tag: "VI" },
        { text: "deadline", tag: "EN", highlight: true },
        { text: "nen", tag: "VI" },
        { text: "phai", tag: "VI" },
        { text: "rush", tag: "EN", highlight: true },
        { text: "lam", tag: "VI" },
      ],
    },
  },
];

// Shown as a compact list under the main projects, newest first.
export interface SmallProject {
  title: string;
  date: string;
  summary: string;
  tools: string[];
  links: { href: string; label: string }[];
}

export const smallProjects: SmallProject[] = [
  {
    title: "LeetCode theme and practice tracker",
    date: "Dec 2026",
    summary:
      "A Chrome extension that restyles LeetCode and scores your mastery of each topic by difficulty, clean solves and how recent they are, then ranks what to practice next.",
    tools: ["JavaScript", "CSS", "GraphQL"],
    links: [{ href: "https://github.com/Kaiserxr/leetcode-femme-soule-theme", label: "Code" }],
  },
  {
    title: "Cursor Switcher",
    date: "Dec 2026",
    summary:
      "A Windows tool that switches mouse cursor packs in one click. It reads the animated cursor format directly, so it can turn a moving pack into a still one.",
    tools: ["PowerShell", "WinForms"],
    links: [{ href: "https://github.com/Kaiserxr/cursor-switcher", label: "Code" }],
  },
  {
    title: "Idea Miner",
    date: "Dec 2026",
    summary:
      "Invents project ideas with a language model running on your own computer, searches the web, GitHub and the App Store for each one, and has the model judge whether it already exists.",
    tools: ["Python", "Ollama"],
    links: [{ href: "https://github.com/Kaiserxr/idea-miner", label: "Code" }],
  },
  {
    title: "Advent of Code 2026",
    date: "Dec 2026",
    summary:
      "My solutions to this year's 12 days of programming puzzles, including A* search over several robots at once on day 10.",
    tools: ["Python"],
    links: [{ href: "https://github.com/Kaiserxr/Advent-of-code", label: "Code" }],
  },
  {
    title: "Snake",
    date: "Nov 2026",
    summary:
      "The classic game with a clickable start menu, two difficulty levels and a saved high score.",
    tools: ["C++", "raylib"],
    links: [{ href: "https://github.com/Kaiserxr/snake", label: "Code" }],
  },
  {
    title: "Manchester United fan site",
    date: "Dec 2025 – now",
    summary:
      "News, kits and player profiles, built with no framework.",
    tools: ["HTML", "CSS"],
    links: [
      { href: "https://kaiserxr.github.io/ManU-website/", label: "Visit" },
      { href: "https://github.com/Kaiserxr/ManU-website", label: "Code" },
    ],
  },
];
