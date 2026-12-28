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
      "Raised the 3D diver-detection score on sparse sonar point clouds from 0.349 to 0.650 AP3D@0.35 (validation, mean of 3 seeds) with a pretrained transformer encoder, a custom 3D detection head and data augmentation.",
      "Compared 5 pretrained 3D encoders over 3 seeds each and found a 9.3M-parameter model that ties with a 108M one while training in 3 hours instead of 10.",
      "Traced a failing rotation head to overfitting (99% of divers found in training frames, 66% in validation) and lifted its score from 0.460 to 0.650 with a copy-paste training recipe.",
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
        { label: "Same encoder, with full-rotation boxes and copy-paste training", value: "0.650 ± 0.009", best: true },
      ],
      note: "Mean ± standard deviation over three seeds on the validation split. Not test-set results.",
    },
  },
  {
    id: "leetcode-tracker",
    title: "LeetCode Practice Tracker",
    date: "Dec 2026",
    context: "Personal project",
    summary:
      "A Chrome extension that works out which topics to practice next. It also restyles LeetCode with a fan theme.",
    points: [
      "Built a Chrome extension (about 2,500 lines, no framework) that reads a full LeetCode history and ranks which topics to practice next.",
      "Designed a 0–100 mastery score from difficulty, tries and recency, weighted for interviews or contests.",
      "Replaced one-by-one page loads (about 4 seconds for 400 problems) with parallel requests and caching.",
      "Added keyboard access, screen-reader announcements and reduced-motion support.",
    ],
    tools: ["JavaScript", "GraphQL", "Chrome Extensions"],
    links: [{ href: "https://github.com/Kaiserxr/leetcode-femme-soule-theme", label: "Code" }],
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
      "Found that training on the score alone got stuck, so added a first stage that imitates a rule-based player.",
      "The trained steeplechase fly clears all 12 barriers in 141.0 seconds, though it splashes in all four water pits. The untrained one stops after about 3 of the 600 body lengths.",
      "Wrote the ablation experiment, which removes chosen neurons and compares the effect with 50 random removals.",
    ],
    tools: ["Python", "NumPy", "SciPy", "pytest", "Evolution Strategies"],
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
    id: "idea-miner",
    title: "Idea Miner",
    date: "Dec 2026",
    context: "Personal project",
    summary:
      "Invents app ideas with a language model running on your own computer, then checks whether each one already exists.",
    points: [
      "Built a pipeline that invents app ideas with a local LLM, searches the web, App Store, GitHub and Hacker News, and judges whether each idea already exists.",
      "Added guardrails: the model must describe a result before judging it, and a match needs proof in the text.",
      "Checked the judge on 12 cases with known answers (11 correct); ideas are marked unchecked when web search fails.",
    ],
    tools: ["Python", "Ollama (local LLM)"],
    links: [{ href: "https://github.com/Kaiserxr/idea-miner", label: "Code" }],
  },
  {
    id: "code-switching",
    title: "Vietnamese–English Code-Switching Tagger",
    date: "Nov – Dec 2026",
    context: "Personal project",
    summary:
      "Vietnamese speakers often mix in English and skip the accent marks when they type. This small model labels each word in a sentence as Vietnamese, English or other, and runs in your browser.",
    points: [
      "Hand-labeled every word in 381 real Facebook comments from UIT-VSMEC, a public dataset, and published the labels.",
      "On an earlier test of 116 comments, a simple word-list rule found more English than my model. 21 of the model's 44 misses were the word \"video\", which was labeled wrong in the training data.",
      "Fixed two training labels and added 136 of the hand-labeled comments. On 245 comments it had never seen, the share of English words found rose from 64.2% to 93.0%.",
      "Claude (generative AI) wrote most of the code and drafted the first training sentences. I labeled the real comments and approved the label corrections it suggested.",
    ],
    tools: ["Python", "scikit-learn", "Logistic Regression", "JavaScript"],
    links: [
      { href: "https://huggingface.co/spaces/Kaiserxr/codeswitch-tagger", label: "Try the demo" },
      { href: "https://github.com/Kaiserxr/Codeswitch-vn", label: "Code" },
      { href: "https://huggingface.co/datasets/Kaiserxr/vi-en-codeswitch-labels", label: "Labels" },
    ],
    results: {
      caption: "Words labeled correctly, 245 unseen comments",
      rows: [
        { label: "Always answering Vietnamese", value: "91.6%" },
        { label: "Revision 2", value: "96.6%" },
        { label: "Word-list rule, no training", value: "97.4%" },
        { label: "Revision 3", value: "99.3%", best: true },
      ],
      note: "Scored once. The demo runs Revision 4, which adds chat shorthand and has no unseen test yet. Training and test comments come from the same dataset, labeled by one person.",
    },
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
    title: "Cursor Switcher",
    date: "Dec 2026",
    summary:
      "A Windows tool that switches mouse cursor packs in one click. It reads the animated cursor format directly, so it can turn a moving pack into a still one.",
    tools: ["PowerShell", "WinForms"],
    links: [{ href: "https://github.com/Kaiserxr/cursor-switcher", label: "Code" }],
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
