import json

from config import PUBLIC_DATA_DIR
from datasets.mnist_loader import load_mnist
from datasets.preprocessing import flatten_images


def export():
    images, labels = load_mnist()
    features = flatten_images(images)

    records = []
    for idx in range(len(labels)):
        records.append(
            {
                "id": int(idx),
                "label": int(labels[idx]),
                "pixels": features[idx].tolist(),
            }
        )

    output_path = PUBLIC_DATA_DIR / "raw_pixels.json"
    with open(output_path, "w") as f:
        json.dump(records, f)

    print(f"Exported {len(records)} digits to {output_path}")


if __name__ == "__main__":
    export()
