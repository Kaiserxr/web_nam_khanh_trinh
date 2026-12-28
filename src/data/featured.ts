// ===============================================================
//  "Selected work" on the home page, directly under the first screen.
//  Newest or most important first. Copy an entry to add more.
// ===============================================================

export interface FeaturedWork {
  // Short date shown in the left column, e.g. "May 2025"
  date: string;
  // Where it happened (city, lab, journal...). Optional.
  place?: string;
  title: string;
  // One or two sentences: what you built and how.
  description: string;
  // The result: an award, a publication, or your current role.
  outcome: string;
  // What kind of outcome, which picks the small icon next to it.
  outcomeKind: "award" | "publication" | "current" | "project";
  // Hard numbers worth scanning for. Optional, keep to 1–2.
  metrics?: string[];
  // Tools used. Optional.
  tools?: string[];
  // Where a visitor can check the work (paper, repo, results page). Optional.
  link?: { href: string; label: string };
  // Photo from /public/moments. Optional.
  // `focus` is the part to keep when cropped, e.g. "50% 100%" for the bottom.
  // `wide` is for landscape photos, so people at the edges stay in.
  photo?: { src: string; alt: string; focus?: string; wide?: boolean };
}

export const featuredWork: FeaturedWork[] = [
  {
    date: "Oct 2026 – now",
    place: "ERA Lab",
    title: "Diver Detection in 3D Sonar",
    description:
      "Finding divers in sparse sonar point clouds. A pretrained transformer encoder, a custom 3D detection head and data augmentation raised the score from 0.349 to 0.650 AP3D@0.35 (validation, mean of 3 seeds).",
    outcome: "Undergraduate Research Assistant, ERA Lab, USF",
    outcomeKind: "current",
    tools: ["PyTorch", "OpenPCDet", "Point Clouds", "Transformers"],
    photo: { src: "/diver/sonar-tilted.png", alt: "3D sonar points with a diver leaning forward, picked out in orange", wide: true },
    link: { href: "/portfolio/diver-detection", label: "See the research" },
  },
  {
    date: "Dec 2026",
    title: "LeetCode Practice Tracker",
    description:
      "A Chrome extension that reads a full LeetCode history and ranks which topics to practice next, using a 0–100 mastery score from difficulty, tries and recency.",
    outcome: "Personal project, about 2,500 lines with no framework",
    outcomeKind: "project",
    tools: ["JavaScript", "GraphQL", "Chrome Extensions"],
    link: { href: "/portfolio#leetcode-tracker", label: "See the project" },
  },
  {
    date: "Oct – Nov 2026",
    title: "Flympics",
    description:
      "Olympic events played by a neural network wired from a real fruit-fly connectome. I built two of the events and trained the fly with an evolution strategy: archery rose from 41.4 to 55.0 out of 60 over 100 unseen wind conditions.",
    outcome: "Team project",
    outcomeKind: "project",
    tools: ["Python", "NumPy", "pytest"],
    photo: { src: "/portfolio/flympics-steeplechase.jpg", alt: "3D fruit flies racing on a red track, with the trained fly labelled", focus: "0% 50%", wide: true },
    link: { href: "/portfolio#flympics", label: "See the project" },
  },
  {
    date: "Nov – Dec 2026",
    title: "Vietnamese–English Language Tagger",
    description:
      "Labels each word in a mixed sentence as Vietnamese or English, using logistic regression on letter chunks and nearby words. I hand-labeled 381 public comments to train and test it.",
    outcome: "Personal project, with a live demo and open labels",
    outcomeKind: "project",
    metrics: ["99.3% word accuracy", "245 unseen comments"],
    tools: ["Python", "scikit-learn"],
    link: { href: "/portfolio#code-switching", label: "See the project" },
  },
  {
    date: "Sep 2025",
    place: "IJSRM",
    title: "Predicting Hotel Booking Cancellations",
    description:
      "Compared five machine-learning algorithms on 36,300 customer records with 13 booking features; Random Forest outperformed k-NN, Naive Bayes, SVM and Decision Tree.",
    outcome: "Published in IJSRM, September 2025",
    outcomeKind: "publication",
    metrics: ["91.0% accuracy", "36,300 records"],
    tools: ["Python", "scikit-learn", "Pandas"],
    link: { href: "https://ijsrm.net/index.php/ijsrm/article/view/6631", label: "Read the paper" },
  },
  {
    date: "Sep 2025",
    place: "Croatia",
    title: "ECO SMART RAIL TRANSIT",
    photo: { src: "/moments/inova-2025.jpg", alt: "INOVA Zagreb 2025 gold medal on a red and white checked ribbon", focus: "50% 100%" },
    link: { href: "/certificates/inova-2025-certificate.jpg", label: "View certificate" },
    description:
      "A computer-vision system for railway safety monitoring: an object-detection model trained to spot hazards on the tracks, from data preparation to evaluation.",
    outcome: "Gold Medal, INOVA 2025",
    outcomeKind: "award",
    tools: ["Python", "Ultralytics YOLO", "Object Detection"],
  },
  {
    date: "Jul 2025",
    place: "Korea",
    title: "AI-Activated Robotic Arm",
    photo: { src: "/moments/wico-2025.jpg", alt: "Khanh in front of the AI-Activated Robotic Arm poster at WICO 2025 in Seoul" },
    link: { href: "/certificates/wico-2025-certificate.jpg", label: "View certificate" },
    description:
      "A robotic arm for people with limited hand function, controlled by foot gestures and voice, built by a team of four. I trained the object-detection model and wrote the code that turns its detections into arm movements.",
    outcome: "Gold Medal, World Invention Creativity Olympic",
    outcomeKind: "award",
    tools: ["Ultralytics YOLO", "Computer Vision", "Robotics"],
  },
  {
    date: "May 2025",
    place: "Singapore",
    title: "Diabetic Retinopathy Detection",
    photo: { src: "/moments/aigc-2025.jpg", alt: "Award winners holding certificates on stage at AIGC Singapore 2025", wide: true },
    link: { href: "/certificates/aigc-2025-certificate.jpg", label: "View certificate" },
    description:
      "A machine-learning pipeline that detects diabetic retinopathy from retinal fundus images, covering preprocessing, training and evaluation.",
    outcome: "Gold Medal, Advanced Innovation Global Competition",
    outcomeKind: "award",
    tools: ["Python", "Computer Vision", "Machine Learning"],
  },
];
