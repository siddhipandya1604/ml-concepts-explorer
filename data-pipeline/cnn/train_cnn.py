import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

from config import CNN_EPOCHS, CNN_MODEL_DIR, RANDOM_SEED
from cnn.model import DigitCNN
from datasets.mnist_loader import load_mnist

torch.manual_seed(RANDOM_SEED)


def train():
    images, labels = load_mnist()
    x = torch.tensor(images, dtype=torch.float32)
    y = torch.tensor(labels, dtype=torch.long)

    dataset = TensorDataset(x, y)
    loader = DataLoader(dataset, batch_size=64, shuffle=True)

    model = DigitCNN()
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
    criterion = nn.CrossEntropyLoss()

    model.train()
    for epoch in range(CNN_EPOCHS):
        total_loss = 0.0
        for batch_x, batch_y in loader:
            optimizer.zero_grad()
            logits = model(batch_x)
            loss = criterion(logits, batch_y)
            loss.backward()
            optimizer.step()
            total_loss += loss.item()
        print(f"CNN epoch {epoch + 1}/{CNN_EPOCHS} loss={total_loss / len(loader):.4f}")

    model_path = CNN_MODEL_DIR / "cnn.pt"
    torch.save(model.state_dict(), model_path)
    print(f"CNN model saved to {model_path}")


if __name__ == "__main__":
    train()
