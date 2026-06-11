from pathlib import Path

import numpy as np
from torchvision.datasets import MNIST
from torchvision.transforms import ToTensor

from config import SAMPLE_SIZE

MNIST_CACHE = Path(__file__).resolve().parent.parent / "mnist_cache"


def load_mnist(limit: int | None = SAMPLE_SIZE):
    """Load MNIST training set, optionally truncated to a subset."""
    dataset = MNIST(
        root=str(MNIST_CACHE),
        train=True,
        download=True,
        transform=ToTensor(),
    )

    images = []
    labels = []

    max_items = limit if limit is not None else len(dataset)

    for idx, (image, label) in enumerate(dataset):
        if idx >= max_items:
            break
        images.append(image.numpy())
        labels.append(label)

    return np.array(images), np.array(labels)
