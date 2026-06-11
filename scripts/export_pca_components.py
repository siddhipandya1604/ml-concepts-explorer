"""
Standalone script to export PCA components and mean from existing raw_pixels.json.
Run from the project root after data pipeline has been run at least once.
"""

import json
import pickle
from pathlib import Path

import numpy as np
from sklearn.decomposition import PCA

ROOT_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DATA_DIR = ROOT_DIR / "public" / "data"
MODELS_DIR = ROOT_DIR / "data-pipeline" / "models"
PCA_MODEL_DIR = MODELS_DIR / "pca"
PCA_DIR = PUBLIC_DATA_DIR / "pca"


def export_pca_components():
    model_path = PCA_MODEL_DIR / "pca.pkl"

    if model_path.exists():
        print("Loading existing PCA model...")
        with open(model_path, "rb") as f:
            pca: PCA = pickle.load(f)
        print(f"Loaded PCA with {pca.n_components_} components")
    else:
        print("No PCA model found. Fitting from raw_pixels.json...")
        pixels_path = PUBLIC_DATA_DIR / "raw_pixels.json"
        with open(pixels_path) as f:
            digits = json.load(f)
        features = np.array([d["pixels"] for d in digits], dtype=np.float32)
        pca = PCA(n_components=50, random_state=42)
        pca.fit(features)
        print(f"Fitted PCA with {pca.n_components_} components")

    # Export mean vector
    mean_path = PCA_DIR / "mean.json"
    with open(mean_path, "w") as f:
        json.dump(pca.mean_.tolist(), f)
    print(f"Saved mean vector → {mean_path}")

    # Export component eigenvectors (shape: [n_components, 784])
    components_path = PCA_DIR / "components.json"
    with open(components_path, "w") as f:
        json.dump(pca.components_.tolist(), f)
    print(f"Saved {len(pca.components_)} components → {components_path}")


if __name__ == "__main__":
    export_pca_components()
