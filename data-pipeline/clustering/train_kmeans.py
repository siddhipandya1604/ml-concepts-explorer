import pickle

from config import KMEANS_CLUSTERS, KMEANS_MODEL_DIR, RANDOM_SEED
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images
from sklearn.cluster import KMeans


def train():
    images, _ = load_mnist()
    features = flatten_images(images)

    model = KMeans(
        n_clusters=KMEANS_CLUSTERS,
        random_state=RANDOM_SEED,
        n_init="auto",
    )
    model.fit(features)

    model_path = KMEANS_MODEL_DIR / "kmeans.pkl"
    with open(model_path, "wb") as f:
        pickle.dump(model, f)

    print(f"KMeans model saved to {model_path}")


if __name__ == "__main__":
    train()
