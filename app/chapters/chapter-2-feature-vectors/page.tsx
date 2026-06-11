"use client";

import { useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import { FeatureVector } from "@/app/components/digit/FeatureVector";
import { PixelGrid } from "@/app/components/digit/PixelGrid";
import { Explainer } from "@/app/components/ui/Explainer";
import { useDigitStore } from "@/app/stores/digitStore";
import { getChapterById, MNIST_IMAGE_SIZE } from "@/app/lib/constants";

const chapter = getChapterById(2)!;

export default function Chapter2Page() {
  const selectedDigit = useDigitStore((s) => s.getSelectedDigit());
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <ChapterLayout
      chapter={chapter.id}
      title={chapter.title}
      description={chapter.description}
    >
      <DigitJourneyHeader />

      {selectedDigit ? (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">2D Image (28×28)</h3>
            <PixelGrid
              pixels={selectedDigit.pixels}
              hoveredIndex={hoveredIndex}
              onCellHover={(index) => setHoveredIndex(index)}
              onCellLeave={() => setHoveredIndex(null)}
            />
          </div>
          <div>
            <FeatureVector
              vector={selectedDigit.pixels}
              hoveredIndex={hoveredIndex}
              onHover={setHoveredIndex}
            />
            <div className="mt-6 rounded-lg border border-white/5 bg-slate-900/30 p-4 text-xs leading-relaxed text-slate-400">
              <p>
                Flattening reads the 2D image row by row: pixel [0,0] → index 0, pixel [0,1]
                → index 1, … pixel [{MNIST_IMAGE_SIZE - 1},
                {MNIST_IMAGE_SIZE - 1}] → index 783.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-slate-400">Select a digit to see the flattening process.</p>
      )}

      <div className="mt-8">
        <Explainer title="Features and numerical representation">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
