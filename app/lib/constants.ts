export const MNIST_IMAGE_SIZE = 28;
export const MNIST_PIXEL_COUNT = MNIST_IMAGE_SIZE * MNIST_IMAGE_SIZE;
export const TOTAL_CHAPTERS = 8;

/** Base path for GitHub Pages static export (empty in local dev). */
export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const DATA_PATHS = {
  pixels: `${BASE_PATH}/data/raw_pixels.json`,
  pcaCoordinates: `${BASE_PATH}/data/pca/coordinates.json`,
  pcaVariance: `${BASE_PATH}/data/pca/variance.json`,
  pcaComponents: `${BASE_PATH}/data/pca/components.json`,
  pcaMean: `${BASE_PATH}/data/pca/mean.json`,
  tsneCoordinates: `${BASE_PATH}/data/tsne/coordinates.json`,
  kmeansClusters: `${BASE_PATH}/data/kmeans/clusters.json`,
  kmeansCentroids: `${BASE_PATH}/data/kmeans/centroids.json`,
  ffnnEmbeddings: `${BASE_PATH}/data/ffnn/embeddings.json`,
  ffnnActivations: `${BASE_PATH}/data/ffnn/activations.json`,
  cnnEmbeddings: `${BASE_PATH}/data/cnn/embeddings.json`,
  cnnFeatureMaps: `${BASE_PATH}/data/cnn/feature_maps.json`,
  cnnFilters: `${BASE_PATH}/data/cnn/filters.json`,
  embeddingUniverse: `${BASE_PATH}/data/embeddings/embedding_universe.json`,
  clusterCenters: `${BASE_PATH}/data/embeddings/cluster_centers.json`,
} as const;

export interface ChapterMeta {
  id: number;
  slug: string;
  title: string;
  description: string;
  summary: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    slug: "chapter-1-pixels",
    title: "What Is A Pixel?",
    description:
      "See how a handwritten digit becomes a grid of numbers that computers can process.",
    summary:
      "A pixel is a single unit of an image. In MNIST, each digit is a 28×28 grayscale grid where every cell stores an intensity from 0 (black) to 255 (white). Computers do not see pictures — they see arrays of numbers.",
  },
  {
    id: 2,
    slug: "chapter-2-feature-vectors",
    title: "The Image As Numbers",
    description:
      "Flatten a 28×28 image into a 784-dimensional feature vector.",
    summary:
      "Machine learning models expect fixed-length numerical input. Flattening reshapes the 2D pixel grid into a 784-dimensional vector where each position is a feature representing one pixel's intensity.",
  },
  {
    id: 3,
    slug: "chapter-3-high-dimensional-space",
    title: "Living In 784 Dimensions",
    description:
      "Explore how every digit becomes a point in a space too large to visualize.",
    summary:
      "Each digit is a point in 784-dimensional space. Similar digits sit closer together measured by Euclidean distance. Humans can only visualize 2 or 3 dimensions, which is why we need dimensionality reduction.",
  },
  {
    id: 4,
    slug: "chapter-4-pca",
    title: "Compressing Information With PCA",
    description:
      "Watch PCA compress 784 dimensions down to 2 while preserving variance.",
    summary:
      "Principal Component Analysis finds directions of maximum variance. By projecting onto the top components, we reduce 784D → 2D while keeping the most informative structure of the data.",
  },
  {
    id: 5,
    slug: "chapter-5-kmeans",
    title: "Discovering Clusters With KMeans",
    description:
      "Find natural groupings in digit space without using labels.",
    summary:
      "KMeans is unsupervised learning: it partitions data into K clusters by minimizing distance to centroids. Digits that look alike tend to fall into the same cluster.",
  },
  {
    id: 6,
    slug: "chapter-6-ffnn",
    title: "Learning Features With A FFNN",
    description:
      "See how a feed-forward network transforms pixels into learned representations.",
    summary:
      "A feed-forward neural network (784 → 128 → 64 → 10) learns hierarchical features through hidden layers. Activations at each layer reveal what the network has learned to detect.",
  },
  {
    id: 7,
    slug: "chapter-7-cnn",
    title: "What CNNs Actually Learn",
    description:
      "Discover how convolutions extract spatial patterns from images.",
    summary:
      "Convolutional neural networks apply learned filters across the image to detect edges, strokes, and shapes. Feature maps show which spatial patterns each filter responds to.",
  },
  {
    id: 8,
    slug: "chapter-8-embedding-space",
    title: "Exploring Embedding Space",
    description:
      "Navigate a 3D universe of learned representations and semantic similarity.",
    summary:
      "Embeddings are dense vector representations where similar concepts are nearby. In embedding space, digit neighborhoods reveal semantic relationships learned by the model.",
  },
];

export function getChapterById(id: number): ChapterMeta | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

export function getChapterRoute(id: number): string {
  const chapter = getChapterById(id);
  return chapter ? `/chapters/${chapter.slug}` : "/";
}

/** Digit class labels 0–9 for consistent coloring. */
export const DIGIT_COLORS = [
  "#3b82f6",
  "#ef4444",
  "#22c55e",
  "#f59e0b",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
];
