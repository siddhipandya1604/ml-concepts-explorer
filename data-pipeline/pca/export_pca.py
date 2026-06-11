import json
import pickle

import numpy as np

from config import PCA_MODEL_DIR, PUBLIC_DATA_DIR, RANDOM_SEED
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images
from sklearn.decomposition import PCA


def export():
    images, labels = load_mnist()
    features = flatten_images(images)

    model_path = PCA_MODEL_DIR / "pca.pkl"
    with open(model_path, "rb") as f:
        pca: PCA = pickle.load(f)

    coords = pca.transform(features)

    projection = []
    for idx, point in enumerate(coords):
        projection.append(
            {
                "id": int(idx),
                "label": int(labels[idx]),
                "x": float(point[0]),
                "y": float(point[1]),
            }
        )

    variance_ratio = pca.explained_variance_ratio_.tolist()
    cumulative = np.cumsum(pca.explained_variance_ratio_).tolist()

    pca_dir = PUBLIC_DATA_DIR / "pca"
    pca_dir.mkdir(parents=True, exist_ok=True)

    with open(pca_dir / "coordinates.json", "w") as f:
        json.dump(projection, f)

    with open(pca_dir / "variance.json", "w") as f:
        json.dump(
            {
                "explained_variance_ratio": variance_ratio,
                "cumulative_variance_ratio": cumulative,
            },
            f,
        )

    # Save components and mean for reconstruction in the frontend
    with open(pca_dir / "components.json", "w") as f:
        json.dump(pca.components_.tolist(), f)

    with open(pca_dir / "mean.json", "w") as f:
        json.dump(pca.mean_.tolist(), f)

    print(f"PCA export complete ({len(projection)} points)")


if __name__ == "__main__":
    export()
