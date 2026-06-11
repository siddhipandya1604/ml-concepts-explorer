import json

import numpy as np
import torch
from sklearn.decomposition import PCA

from config import CNN_MODEL_DIR, PUBLIC_DATA_DIR, RANDOM_SEED
from cnn.model import DigitCNN
from datasets.mnist_loader import load_mnist


MAX_MAP_CHANNELS = 4
MAP_OUTPUT_SIZE = 7


def _downsample(channel: np.ndarray, size: int) -> np.ndarray:
    """Average-pool a 2D channel to ``size x size``."""
    h, w = channel.shape
    if h == size and w == size:
        return channel
    bin_h = h // size
    bin_w = w // size
    trimmed = channel[: bin_h * size, : bin_w * size]
    reshaped = trimmed.reshape(size, bin_h, size, bin_w)
    return reshaped.mean(axis=(1, 3))


def _normalize_maps(maps: torch.Tensor) -> list:
    """Normalize and downsample feature maps for lightweight JSON export."""
    arr = maps.squeeze().detach().numpy()
    if arr.ndim == 2:
        arr = arr[np.newaxis, ...]

    normalized = []
    for channel in arr[:MAX_MAP_CHANNELS]:
        channel = channel.astype(np.float32)
        min_val = channel.min()
        max_val = channel.max()
        if max_val - min_val > 1e-8:
            channel = (channel - min_val) / (max_val - min_val)
        else:
            channel = np.zeros_like(channel)
        small = _downsample(channel, MAP_OUTPUT_SIZE)
        normalized.append(
            [[round(float(v), 3) for v in row] for row in small]
        )
    return normalized


def _normalize_filters(weights: torch.Tensor) -> list:
    """Normalize conv filter weights to [0, 1] for visualization."""
    arr = weights.detach().numpy()
    normalized = []
    for kernel in arr:
        kernel = kernel.squeeze().astype(np.float32)
        min_val = kernel.min()
        max_val = kernel.max()
        if max_val - min_val > 1e-8:
            kernel = (kernel - min_val) / (max_val - min_val)
        else:
            kernel = np.zeros_like(kernel)
        normalized.append(kernel.tolist())
    return normalized


def export():
    images, labels = load_mnist()
    x = torch.tensor(images, dtype=torch.float32)

    model = DigitCNN()
    model.load_state_dict(
        torch.load(CNN_MODEL_DIR / "cnn.pt", map_location="cpu", weights_only=True)
    )
    model.eval()

    with torch.no_grad():
        embeddings_tensor = model.encode(x)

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

    feature_map_records = []
    with torch.no_grad():
        for idx in range(x.shape[0]):
            sample = x[idx : idx + 1]
            maps = model.feature_maps(sample)
            feature_map_records.append(
                {
                    "id": int(idx),
                    "conv1": _normalize_maps(maps["conv1"]),
                    "conv2": _normalize_maps(maps["conv2"]),
                }
            )

    filter_data = {
        "conv1": _normalize_filters(model.conv1.weight.cpu()),
        "conv2": _normalize_filters(model.conv2.weight.cpu()),
    }

    cnn_dir = PUBLIC_DATA_DIR / "cnn"
    cnn_dir.mkdir(parents=True, exist_ok=True)

    with open(cnn_dir / "embeddings.json", "w") as f:
        json.dump(embedding_records, f)

    with open(cnn_dir / "feature_maps.json", "w") as f:
        json.dump(feature_map_records, f)

    with open(cnn_dir / "filters.json", "w") as f:
        json.dump(filter_data, f)

    print(f"CNN export complete ({len(embedding_records)} embeddings)")


if __name__ == "__main__":
    export()
