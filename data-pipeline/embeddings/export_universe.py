import json

import numpy as np
from sklearn.decomposition import PCA

from config import PUBLIC_DATA_DIR, RANDOM_SEED


def export():
    cnn_dir = PUBLIC_DATA_DIR / "cnn"
    kmeans_dir = PUBLIC_DATA_DIR / "kmeans"

    with open(cnn_dir / "embeddings.json") as f:
        cnn_embeddings = json.load(f)

    with open(kmeans_dir / "clusters.json") as f:
        clusters = json.load(f)

    cluster_by_id = {record["id"]: record["cluster"] for record in clusters}

    vectors = np.array([record["embedding"] for record in cnn_embeddings], dtype=np.float32)
    labels = [record["label"] for record in cnn_embeddings]
    ids = [record["id"] for record in cnn_embeddings]

    pca = PCA(n_components=3, random_state=RANDOM_SEED)
    coords_3d = pca.fit_transform(vectors)

    universe = []
    for idx, point_id in enumerate(ids):
        universe.append(
            {
                "id": int(point_id),
                "label": int(labels[idx]),
                "cluster": int(cluster_by_id.get(point_id, 0)),
                "x": float(coords_3d[idx, 0]),
                "y": float(coords_3d[idx, 1]),
                "z": float(coords_3d[idx, 2]),
            }
        )

    cluster_groups: dict[int, list] = {}
    for point in universe:
        cluster_groups.setdefault(point["cluster"], []).append(point)

    centers = []
    for cluster, points in sorted(cluster_groups.items()):
        centers.append(
            {
                "cluster": int(cluster),
                "x": float(np.mean([p["x"] for p in points])),
                "y": float(np.mean([p["y"] for p in points])),
                "z": float(np.mean([p["z"] for p in points])),
            }
        )

    embeddings_dir = PUBLIC_DATA_DIR / "embeddings"
    embeddings_dir.mkdir(parents=True, exist_ok=True)

    with open(embeddings_dir / "embedding_universe.json", "w") as f:
        json.dump(universe, f)

    with open(embeddings_dir / "cluster_centers.json", "w") as f:
        json.dump(centers, f)

    print(f"Embedding universe export complete ({len(universe)} points)")


if __name__ == "__main__":
    export()
