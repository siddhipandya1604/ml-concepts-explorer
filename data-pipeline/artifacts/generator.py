"""
Generate all static JSON artifacts for the ML Concepts Explorer frontend.

Usage (from repository root):
    python data-pipeline/artifacts/generator.py
"""

import sys
from pathlib import Path

# Ensure data-pipeline modules are importable
PIPELINE_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PIPELINE_ROOT))

from clustering.export_clusters import export as export_clusters  # noqa: E402
from clustering.train_kmeans import train as train_kmeans  # noqa: E402
from cnn.export_cnn import export as export_cnn  # noqa: E402
from cnn.train_cnn import train as train_cnn  # noqa: E402
from datasets.export_pixels import export as export_pixels  # noqa: E402
from embeddings.export_universe import export as export_universe  # noqa: E402
from ffnn.export_ffnn import export as export_ffnn  # noqa: E402
from ffnn.train_ffnn import train as train_ffnn  # noqa: E402
from pca.export_pca import export as export_pca  # noqa: E402
from pca.train_pca import train as train_pca  # noqa: E402
from tsne.train_tsne import train as train_tsne  # noqa: E402


def build():
    print("=" * 60)
    print("ML Concepts Explorer — Data Pipeline")
    print("=" * 60)

    print("\n[1/10] Exporting raw pixels...")
    export_pixels()

    print("\n[2/10] Training PCA...")
    train_pca()

    print("\n[3/10] Exporting PCA...")
    export_pca()

    print("\n[4/10] Generating t-SNE...")
    train_tsne()

    print("\n[5/10] Training KMeans...")
    train_kmeans()

    print("\n[6/10] Exporting KMeans clusters...")
    export_clusters()

    print("\n[7/10] Training FFNN...")
    train_ffnn()

    print("\n[8/10] Exporting FFNN embeddings & activations...")
    export_ffnn()

    print("\n[9/10] Training CNN...")
    train_cnn()

    print("\n[10/10] Exporting CNN artifacts & embedding universe...")
    export_cnn()
    export_universe()

    print("\n" + "=" * 60)
    print("All artifacts written to public/data/")
    print("=" * 60)


if __name__ == "__main__":
    build()
