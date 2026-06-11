import numpy as np

from config import MNIST_PIXEL_COUNT


def flatten_images(images: np.ndarray) -> np.ndarray:
    """(N, 1, 28, 28) -> (N, 784) with pixel values scaled to 0–255."""
    flat = images.reshape(images.shape[0], -1)
    return (flat * 255.0).astype(np.float32)


def normalize_for_training(features: np.ndarray) -> np.ndarray:
    """Scale pixel features to [0, 1] for neural network training."""
    return (features / 255.0).astype(np.float32)


def reshape_for_cnn(images: np.ndarray) -> np.ndarray:
    """(N, 1, 28, 28) channel-first tensors for PyTorch."""
    return images.astype(np.float32)
