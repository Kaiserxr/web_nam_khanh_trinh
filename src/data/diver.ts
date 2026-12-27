// ===============================================================
//  Numbers and frames for /portfolio/diver-detection.
//  Scores come from docs/RESULTS.md in github.com/Kaiserxr/diver3d-sva:
//  AP3D@0.35 on the validation split, mean ± std over three seeds.
//  Update them here when the results log changes.
// ===============================================================

export type Pose = {
  id: "flat" | "tilted" | "upright";
  label: string;
  photoAlt: string;
  /** Points in the whole sonar frame, points inside the labelled box */
  points: number;
  onDiver: number;
  /** Distance from the sonar to the diver, in metres */
  range: number;
  /** Corners of the hand-labelled box, metres from its centre: away, left, up */
  corners: [number, number, number][];
};

// Files: /public/diver/<id>.jpg (camera) and <id>.bin (sonar).
// Each .bin point is four int16: away, left, up in mm, then echo
// strength 0-127, plus 128 if the point is inside the labelled box.
export const poses: Pose[] = [
  {
    id: "flat",
    label: "Swimming flat",
    photoAlt: "Diver swimming level to the right, silver tank on their back and light blue fins behind",
    points: 8670,
    onDiver: 2546,
    range: 1.8,
    corners: [[-0.14, 0.92, 0.41], [-0.43, -0.79, 0.47], [0.43, 0.82, 0.42], [0.13, -0.89, 0.48], [-0.13, 0.89, -0.48], [-0.43, -0.82, -0.42], [0.43, 0.79, -0.47], [0.14, -0.92, -0.41]],
  },
  {
    id: "tilted",
    label: "Tilted",
    photoAlt: "Diver leaning forward at about 45 degrees above a rocky floor, legs trailing down to the right",
    points: 6726,
    onDiver: 1361,
    range: 2.5,
    corners: [[-0.06, -1.07, -0.39], [0.53, 0.04, 1.01], [-0.87, -0.61, -0.42], [-0.28, 0.5, 0.99], [0.28, -0.5, -0.99], [0.87, 0.61, 0.42], [-0.53, -0.04, -1.01], [0.06, 1.07, 0.39]],
  },
  {
    id: "upright",
    label: "Upright",
    photoAlt: "Diver hanging upright just below the surface, seen from the side, one leg bent back",
    points: 6171,
    onDiver: 1145,
    range: 2.7,
    corners: [[0.17, -0.67, -0.62], [0.29, -0.25, 0.85], [-0.49, -0.49, -0.62], [-0.38, -0.07, 0.85], [0.38, 0.07, -0.85], [0.49, 0.49, 0.62], [-0.29, 0.25, -0.85], [-0.17, 0.67, 0.62]],
  },
];

export type ChartRow = {
  label: string;
  detail?: string;
  /** Hollow grey dot: the starting point or comparison */
  from?: number;
  /** Solid dot: the value the row is about */
  to: number;
  /** Standard deviation of `to`, drawn as a whisker */
  std?: number;
  /** Draws the solid dot in coral */
  highlight?: boolean;
};

export const progress: ChartRow[] = [
  { label: "Sparse convolution", detail: "Starting baseline", to: 0.315, std: 0.035 },
  { label: "Dense convolution", detail: "Best of the first pipeline", to: 0.349, std: 0.013 },
  { label: "Transformer from scratch", detail: "Utonia-small, my 3D head", to: 0.328, std: 0.005 },
  { label: "Same model, pretrained", detail: "Learned from other 3D data first", to: 0.434, std: 0.028 },
  { label: "With the new training recipe", detail: "Augmentation and weight averaging", to: 0.569, std: 0.011 },
  { label: "With full rotation and copy-paste", detail: "Best model so far", to: 0.65, std: 0.009, highlight: true },
];

export const encoders: ChartRow[] = [
  { label: "Utonia-tiny", detail: "9.3M parameters, 3.0 h per run", from: 0.418, to: 0.577, std: 0.044 },
  { label: "Sonata", detail: "108M parameters, 10.0 h per run", from: 0.417, to: 0.576, std: 0.014 },
  { label: "Utonia-small", detail: "37M parameters, 3.6 h per run", from: 0.434, to: 0.569, std: 0.011, highlight: true },
  { label: "PTv3", detail: "46M parameters, 3.9 h per run", from: 0.43, to: 0.544, std: 0.017 },
  { label: "LitePT-S", detail: "12.7M parameters, 2.7 h per run", from: 0.379, to: 0.519, std: 0.008 },
];

// scripts/check_train_frames.sh, seed 666, epoch 12: share of divers found in 3D
export const overfit: ChartRow[] = [
  { label: "Tilted divers", from: 0.99, to: 0.82 },
  { label: "Flat divers", from: 0.99, to: 0.65 },
  { label: "Upright divers", from: 0.97, to: 0.63, highlight: true },
];
