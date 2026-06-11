# Setup Guide

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+

## One-time setup

```bash
# From the project root
cd ml-concepts-explorer

# Python environment
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Generate ML data artifacts (~2–5 minutes)
python data-pipeline/artifacts/generator.py

# Frontend dependencies
npm install
```

## Run locally

```bash
# Terminal 1 — activate venv only if regenerating data
source .venv/bin/activate

# Terminal 2 — start the Next.js dev server (from project root)
npm run dev
```

Open **http://localhost:3000**

## Other commands

```bash
npm run build        # Static export to out/
npm run type-check   # TypeScript check
npm run lint         # ESLint
npm run data:generate  # Re-run the data pipeline
```

## GitHub Pages build

```bash
GITHUB_PAGES=true npm run build
```

Output is in `out/`.
