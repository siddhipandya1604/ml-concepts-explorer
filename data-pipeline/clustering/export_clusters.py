import json
import pickle

from config import KMEANS_MODEL_DIR, PUBLIC_DATA_DIR
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images
from sklearn.cluster import KMeans


def export():
    images, labels = load_mnist()
    features = flatten_images(images)

    model_path = KMEANS_MODEL_DIR / "kmeans.pkl"
    with open(model_path, "rb") as f:
        model: KMeans = pickle.load(f)

    clusters = model.predict(features)

    cluster_records = []
    for idx, cluster in enumerate(clusters):
        cluster_records.append(
            {
                "id": int(idx),
                "label": int(labels[idx]),
                "cluster": int(cluster),
            }
        )

    centroid_records = []
    for idx, center in enumerate(model.cluster_centers_):
        centroid_records.append(
            {
                "cluster": int(idx),
                "centroid": center.tolist(),
            }
        )

    kmeans_dir = PUBLIC_DATA_DIR / "kmeans"
    kmeans_dir.mkdir(parents=True, exist_ok=True)

    with open(kmeans_dir / "clusters.json", "w") as f:
        json.dump(cluster_records, f)

    with open(kmeans_dir / "centroids.json", "w") as f:
        json.dump(centroid_records, f)

    print(f"KMeans export complete ({len(cluster_records)} assignments)")


if __name__ == "__main__":
    export()
