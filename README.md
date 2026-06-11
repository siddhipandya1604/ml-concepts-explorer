# Machine Learning Concepts Explorer

An educational visualization platform that teaches how machine learning systems transform MNIST digit images into mathematical representations — from pixels through PCA, t-SNE, KMeans, feed-forward networks, CNNs, and embedding space.

**This is not a digit classifier.** It is a visual storytelling engine that explains how ML "sees" data.

## Quick Start

```bash
# 1. Clone and enter the project
cd ml-concepts-explorer

# 2. Python setup
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# 3. Generate data artifacts (required, ~2–5 min)
python data-pipeline/artifacts/generator.py

# 4. Frontend setup
npm install

# 5. Run
npm run dev
```

Open **http://localhost:3000** → pick a chapter → click **Get Random Digit**

## Project Structure

```
ml-concepts-explorer/
├── app/                 # Next.js frontend (pages, components, stores)
├── public/data/         # Generated JSON artifacts (run pipeline first)
├── data-pipeline/       # Python ML artifact generation
├── docs/                # Documentation
└── scripts/             # Helper scripts
```

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js, TypeScript, TailwindCSS, Zustand, D3.js, Recharts, Framer Motion, React Three Fiber |
| Data Pipeline | Python, NumPy, Scikit-Learn, PyTorch |

No backend. No database. Everything runs from static JSON files.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build static site to `out/` |
| `npm run type-check` | Run TypeScript validation |
| `npm run data:generate` | Regenerate `public/data/` artifacts |
| `./scripts/run-pipeline.sh` | Same as data:generate |

## Chapters

1. **Pixels** — 28×28 grayscale grid
2. **Feature Vectors** — Flatten to 784D
3. **High-Dimensional Space** — Distance & t-SNE preview
4. **PCA** — Dimensionality reduction
5. **KMeans** — Unsupervised clustering
6. **FFNN** — Feed-forward neural network
7. **CNN** — Convolutional feature learning
8. **Embedding Space** — 3D representation universe

## Documentation

- [Architecture](docs/architecture.md)
- [Setup Guide](docs/setup.md)

## License

MIT
