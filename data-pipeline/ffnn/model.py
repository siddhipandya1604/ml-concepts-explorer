import torch
import torch.nn as nn

from config import FFNN_HIDDEN1, FFNN_HIDDEN2, FFNN_OUTPUT, MNIST_PIXEL_COUNT


class DigitFFNN(nn.Module):
    """Feed-forward network: 784 -> 128 -> 64 -> 10."""

    def __init__(self):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(MNIST_PIXEL_COUNT, FFNN_HIDDEN1),
            nn.ReLU(),
            nn.Linear(FFNN_HIDDEN1, FFNN_HIDDEN2),
            nn.ReLU(),
            nn.Linear(FFNN_HIDDEN2, FFNN_OUTPUT),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.network(x)

    def hidden_activations(self, x: torch.Tensor) -> dict[str, torch.Tensor]:
        h1 = torch.relu(self.network[0](x))
        h2 = torch.relu(self.network[2](h1))
        output = self.network[4](h2)
        return {"hidden1": h1, "hidden2": h2, "output": output}

    def embedding(self, x: torch.Tensor) -> torch.Tensor:
        activations = self.hidden_activations(x)
        return activations["hidden2"]
