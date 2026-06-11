import json

from config import PUBLIC_DATA_DIR, RANDOM_SEED, TSNE_COMPONENTS, TSNE_PERPLEXITY
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images
from sklearn.manifold import TSNE


def train():
    images, labels = load_mnist()
    features = flatten_images(images)

    tsne = TSNE(
        n_components=TSNE_COMPONENTS,
        perplexity=TSNE_PERPLEXITY,
        random_state=RANDOM_SEED,
        init="pca",
        learning_rate="auto",
    )

    coordinates = tsne.fit_transform(features)

    result = []
    for idx, point in enumerate(coordinates):
        result.append(
            {
                "id": int(idx),
                "label": int(labels[idx]),
                "x": float(point[0]),
                "y": float(point[1]),
            }
        )

    tsne_dir = PUBLIC_DATA_DIR / "tsne"
    tsne_dir.mkdir(parents=True, exist_ok=True)

    with open(tsne_dir / "coordinates.json", "w") as f:
        json.dump(result, f)

    print(f"t-SNE export complete ({len(result)} points)")


if __name__ == "__main__":
    train()
