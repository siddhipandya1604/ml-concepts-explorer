/** Core digit record from raw pixel data. */
export interface Digit {
  id: number;
  label: number;
  pixels: number[];
}

/** 2D scatter point (PCA, t-SNE, projected embeddings). */
export interface ScatterPoint {
  id: number;
  label: number;
  x: number;
  y: number;
}

/** PCA variance export. */
export interface PCAVariance {
  explained_variance_ratio: number[];
  cumulative_variance_ratio: number[];
}

/** KMeans cluster assignment per digit. */
export interface ClusterRecord {
  id: number;
  label: number;
  cluster: number;
}

/** KMeans centroid in original pixel space. */
export interface CentroidRecord {
  cluster: number;
  centroid: number[];
}

/** Cluster point projected to 2D (PCA space) with cluster assignment. */
export interface ClusterScatterPoint extends ScatterPoint {
  cluster: number;
}

/** FFNN / CNN embedding with raw vector and 2D projection. */
export interface EmbeddingRecord {
  id: number;
  label: number;
  embedding: number[];
  x: number;
  y: number;
}

/** Per-digit FFNN layer activations. */
export interface ActivationRecord {
  id: number;
  layers: {
    hidden1: number[];
    hidden2: number[];
    output: number[];
  };
}

/** CNN feature maps for a single digit. */
export interface FeatureMapRecord {
  id: number;
  conv1: number[][][];
  conv2: number[][][];
}

/** CNN learned filters. */
export interface FilterData {
  conv1: number[][][];
  conv2: number[][][];
}

/** 3D embedding universe point. */
export interface UniversePoint {
  id: number;
  label: number;
  cluster: number;
  x: number;
  y: number;
  z: number;
}

/** 3D cluster center in embedding universe. */
export interface ClusterCenter {
  cluster: number;
  x: number;
  y: number;
  z: number;
}

/** Generic scatter plot configuration. */
export interface ScatterColorAccessor<T> {
  (point: T): string | number;
}
