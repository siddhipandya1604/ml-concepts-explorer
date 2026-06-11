import pickle

import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

from config import FFNN_EPOCHS, FFNN_MODEL_DIR, RANDOM_SEED
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images, normalize_for_training
from ffnn.model import DigitFFNN

torch.manual_seed(RANDOM_SEED)


def train():
    images, labels = load_mnist()
    features = normalize_for_training(flatten_images(images))

    x = torch.tensor(features, dtype=torch.float32)
    y = torch.tensor(labels, dtype=torch.long)

    dataset = TensorDataset(x, y)
    loader = DataLoader(dataset, batch_size=128, shuffle=True)

    model = DigitFFNN()
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
    criterion = nn.CrossEntropyLoss()

    model.train()
    for epoch in range(FFNN_EPOCHS):
        total_loss = 0.0
        for batch_x, batch_y in loader:
            optimizer.zero_grad()
            logits = model(batch_x)
            loss = criterion(logits, batch_y)
            loss.backward()
            optimizer.step()
            total_loss += loss.item()
        print(f"FFNN epoch {epoch + 1}/{FFNN_EPOCHS} loss={total_loss / len(loader):.4f}")

    model_path = FFNN_MODEL_DIR / "ffnn.pt"
    torch.save(model.state_dict(), model_path)
    print(f"FFNN model saved to {model_path}")


if __name__ == "__main__":
    train()
