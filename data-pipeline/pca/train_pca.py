import pickle

from config import PCA_COMPONENTS, PCA_MODEL_DIR, RANDOM_SEED
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images
from sklearn.decomposition import PCA


def train():
    images, _ = load_mnist()
    features = flatten_images(images)

    pca = PCA(n_components=PCA_COMPONENTS, random_state=RANDOM_SEED)
    pca.fit(features)

    model_path = PCA_MODEL_DIR / "pca.pkl"
    with open(model_path, "wb") as f:
        pickle.dump(pca, f)

    print(f"PCA model saved to {model_path}")


if __name__ == "__main__":
    train()
