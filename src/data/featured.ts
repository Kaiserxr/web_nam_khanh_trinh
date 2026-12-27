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
  outcomeKind: "award" | "publication" | "current";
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
      "Comparing pretrained 3D encoders for finding divers in sparse sonar point clouds. Fine-tuning, data augmentation and a full-rotation head raised the validation score (AP3D@0.35) from 0.349 to 0.650.",
    outcome: "Undergraduate Research Assistant, ERA Lab, USF",
    outcomeKind: "current",
    tools: ["PyTorch", "OpenPCDet", "Point Clouds", "Transformers"],
    photo: { src: "/diver/sonar-tilted.png", alt: "3D sonar points with a diver leaning forward, picked out in orange", wide: true },
    link: { href: "/portfolio/diver-detection", label: "See the research" },
  },
  {
    date: "Sep 2025",
    place: "IJSRM",
    title: "Predicting Hotel Booking Cancellations",
    description:
      "Compared five machine-learning algorithms on 36,300 customer records with 13 booking features; Random Forest outperformed k-NN, Naive Bayes, SVM and Decision Tree.",
    outcome: "Published in IJSRM with six co-authors, September 2025",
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
