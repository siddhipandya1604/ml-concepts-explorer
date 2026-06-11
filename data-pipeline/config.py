from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent

# Frontend static data directory
PUBLIC_DATA_DIR = ROOT_DIR / "public" / "data"

# Intermediate model artifacts (not served to frontend)
MODELS_DIR = ROOT_DIR / "data-pipeline" / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)

PCA_MODEL_DIR = MODELS_DIR / "pca"
KMEANS_MODEL_DIR = MODELS_DIR / "kmeans"
FFNN_MODEL_DIR = MODELS_DIR / "ffnn"
CNN_MODEL_DIR = MODELS_DIR / "cnn"

for directory in (
    PUBLIC_DATA_DIR,
    PCA_MODEL_DIR,
    KMEANS_MODEL_DIR,
    FFNN_MODEL_DIR,
    CNN_MODEL_DIR,
):
    directory.mkdir(parents=True, exist_ok=True)

RANDOM_SEED = 42

# Subset size keeps JSON artifacts reasonable for GitHub Pages
SAMPLE_SIZE = 5000

MNIST_IMAGE_SIZE = 28
MNIST_PIXEL_COUNT = MNIST_IMAGE_SIZE * MNIST_IMAGE_SIZE

PCA_COMPONENTS = 50
TSNE_COMPONENTS = 2
TSNE_PERPLEXITY = 30

KMEANS_CLUSTERS = 10

FFNN_HIDDEN1 = 128
FFNN_HIDDEN2 = 64
FFNN_OUTPUT = 10
FFNN_EPOCHS = 5

CNN_CONV1_FILTERS = 8
CNN_CONV2_FILTERS = 16
CNN_EMBEDDING_DIM = 32
CNN_EPOCHS = 3
