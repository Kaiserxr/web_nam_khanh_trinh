export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string;
  techStack: string[];
  bulletPoints: string[];
  // Optional organization logo, a file in /public (e.g. "/logos/era-lab.png")
  logo?: string;
  // Optional link to check the work (paper, repo...), shown under the bullets
  link?: { href: string; label: string };
}

// Add one object per role, newest first. Copy an entry to add more.
export const experiences: Experience[] = [
  {
    date: "October 2026 - Present",
    title: "Undergraduate Research Assistant",
    company: "ERA Lab, University of South Florida",
    description:
      "",
    techStack: ["3D Sonar Detection", "Point Clouds", "Sparse Voxel Attention", "Fusion Architectures", "Deep Learning"],
    bulletPoints: [
      "Raised the 3D diver-detection score on sparse sonar point clouds from 0.349 to 0.650 AP3D@0.35 (validation, mean of 3 seeds) with a pretrained transformer encoder, a custom 3D detection head and data augmentation.",
      "Compared 5 pretrained 3D encoders over 3 seeds each and found a 9.3M-parameter model that ties with a 108M one while training in 3 hours instead of 10.",
      "Traced a failing rotation head to overfitting (99% of divers found in training frames, 66% in validation) and lifted its score from 0.460 to 0.650 with a copy-paste training recipe.",
    ],
    logo: "/logos/era-lab.png",
    link: { href: "/portfolio/diver-detection", label: "See the research" },
  },
  {
    date: "October 2026 - Present",
    title: "Technical Lead",
    company: "Society of Competitive Programmers (SCP), University of South Florida, Tampa, FL",
    description: "",
    techStack: ["C++", "Python", "Algorithms", "Data Structures"],
    bulletPoints: [
      "Design and lead technical workshops on algorithms, data structures, and competitive programming strategy.",
      "Author and review contest problems, test cases, and editorials for correctness and difficulty balance.",
      "Help host and run club coding contests, managing problem sets and contest logistics.",
      "Competed for the University of South Florida at the 2026 ICPC North America Southeast Regional and earned an Honorable Mention.",
    ],
    logo: "/moments/SCP.jpg",
    link: { href: "/certificates/icpc-2026-certificate.jpg", label: "ICPC certificate" },
  },
  {
    date: "September 2025",
    title: "Published Researcher",
    company: "IJSRM (International Journal of Scientific Research and Management)",
    logo: "/logos/ijsrm.png",
    link: { href: "https://ijsrm.net/index.php/ijsrm/article/view/6631", label: "Read the paper" },
    description:
      "Published research comparing five machine-learning algorithms for predicting hotel booking cancellations; Random Forest reached 91.0% accuracy.",
    techStack: ["Python", "scikit-learn", "Pandas", "Machine Learning"],
    bulletPoints: [
      "Evaluated Random Forest, k-Nearest Neighbors, Naive Bayes, SVM, and Decision Tree to predict hotel booking cancellations.",
      "Trained and tested models on 36,300 customer records (25,000 training, 11,300 testing) using 13 booking features.",
      "Random Forest achieved the highest accuracy at 91.0%, outperforming k-NN (82.5%), Naive Bayes (82.0%), SVM (80.0%), and Decision Tree (79.0%).",
    ],
  },
  {
    date: "2025",
    title: "AI & Robotics Projects",
    company: "Hanoi-Amsterdam High School for the Gifted",
    description:
      "Built computer-vision and machine-learning projects that won three international Gold Medals in Singapore, Korea, and Croatia.",
    techStack: ["Python", "Ultralytics YOLO", "Computer Vision", "Object Detection", "Arduino"],
    bulletPoints: [
      "Diabetic Retinopathy Detection: ML pipeline for retinal fundus images; Gold Medal, Advanced Innovation Global Competition, Singapore (May 2025).",
      "AI-Activated Robotic Arm (team of four): object detection driving an arm for people with limited hand function; Gold Medal, World Invention Creativity Olympic and Conference, Korea (July 2025).",
      "ECO SMART RAIL TRANSIT: AI railway safety monitoring with YOLO; Gold Medal, INOVA 2025, Croatia (September 2025).",
    ],
    logo: "/logos/hanoi-amsterdam.png",
    link: { href: "/moments#inova-2025", label: "Photos and certificates" },
  },
];
