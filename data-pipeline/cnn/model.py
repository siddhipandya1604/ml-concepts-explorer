import torch
import torch.nn as nn

from config import CNN_CONV1_FILTERS, CNN_CONV2_FILTERS, CNN_EMBEDDING_DIM


class DigitCNN(nn.Module):
    """Convolutional network with embedding layer before classification."""

    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(1, CNN_CONV1_FILTERS, kernel_size=3, padding=1)
        self.conv2 = nn.Conv2d(CNN_CONV1_FILTERS, CNN_CONV2_FILTERS, kernel_size=3, padding=1)
        self.pool = nn.MaxPool2d(2, 2)
        self.relu = nn.ReLU()
        self.flatten = nn.Flatten()
        self.fc_embed = nn.Linear(CNN_CONV2_FILTERS * 7 * 7, CNN_EMBEDDING_DIM)
        self.fc_out = nn.Linear(CNN_EMBEDDING_DIM, 10)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        embedding = self.encode(x)
        return self.fc_out(embedding)

    def encode(self, x: torch.Tensor) -> torch.Tensor:
        x = self.pool(self.relu(self.conv1(x)))
        x = self.pool(self.relu(self.conv2(x)))
        x = self.flatten(x)
        return self.relu(self.fc_embed(x))

    def feature_maps(self, x: torch.Tensor) -> dict[str, torch.Tensor]:
        conv1 = self.relu(self.conv1(x))
        pooled1 = self.pool(conv1)
        conv2 = self.relu(self.conv2(pooled1))
        pooled2 = self.pool(conv2)
        return {"conv1": conv1, "conv2": conv2}
