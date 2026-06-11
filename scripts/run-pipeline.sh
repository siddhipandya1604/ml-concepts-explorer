#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Generating ML artifacts..."
python data-pipeline/artifacts/generator.py

echo "Done. Artifacts are in public/data/"
