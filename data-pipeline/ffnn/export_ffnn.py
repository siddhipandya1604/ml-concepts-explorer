import json

import torch
from sklearn.decomposition import PCA

from config import FFNN_MODEL_DIR, PUBLIC_DATA_DIR, RANDOM_SEED
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images, normalize_for_training
from ffnn.model import DigitFFNN


def export():
    images, labels = load_mnist()
    features = normalize_for_training(flatten_images(images))

    model = DigitFFNN()
    model.load_state_dict(
        torch.load(FFNN_MODEL_DIR / "ffnn.pt", map_location="cpu", weights_only=True)
    )
    model.eval()

    x = torch.tensor(features, dtype=torch.float32)

    with torch.no_grad():
        activations_list = []
        embeddings_tensor = model.embedding(x)
        for idx in range(x.shape[0]):
            sample = x[idx : idx + 1]
            acts = model.hidden_activations(sample)
            activations_list.append(
                {
                    "id": int(idx),
                    "layers": {
                        "hidden1": [
                            round(float(v), 4)
                            for v in acts["hidden1"].squeeze().tolist()
                        ],
                        "hidden2": [
                            round(float(v), 4)
                            for v in acts["hidden2"].squeeze().tolist()
                        ],
                        "output": [
                            round(float(v), 4)
                            for v in acts["output"].squeeze().tolist()
                        ],
                    },
                }
            )

    embeddings_np = embeddings_tensor.numpy()
    pca = PCA(n_components=2, random_state=RANDOM_SEED)
    projected = pca.fit_transform(embeddings_np)

    embedding_records = []
    for idx in range(len(labels)):
        embedding_records.append(
            {
                "id": int(idx),
                "label": int(labels[idx]),
                "embedding": [
                    round(float(v), 4) for v in embeddings_np[idx].tolist()
                ],
                "x": float(projected[idx, 0]),
                "y": float(projected[idx, 1]),
            }
        )

    ffnn_dir = PUBLIC_DATA_DIR / "ffnn"
    ffnn_dir.mkdir(parents=True, exist_ok=True)

    with open(ffnn_dir / "embeddings.json", "w") as f:
        json.dump(embedding_records, f)

    with open(ffnn_dir / "activations.json", "w") as f:
        json.dump(activations_list, f)

    print(f"FFNN export complete ({len(embedding_records)} embeddings)")


if __name__ == "__main__":
    export()
