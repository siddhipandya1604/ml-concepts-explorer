"use client";

import { useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import { DigitViewer } from "@/app/components/digit/DigitViewer";
import { PixelGrid } from "@/app/components/digit/PixelGrid";
import { Explainer } from "@/app/components/ui/Explainer";
import { useDigitStore } from "@/app/stores/digitStore";
import { getChapterById } from "@/app/lib/constants";

const chapter = getChapterById(1)!;

export default function Chapter1Page() {
  const selectedDigit = useDigitStore((s) => s.getSelectedDigit());
  const [hoveredPixel, setHoveredPixel] = useState<{
    index: number;
    value: number;
  } | null>(null);

  return (
    <ChapterLayout
      chapter={chapter.id}
      title={chapter.title}
      description={chapter.description}
    >
      <DigitJourneyHeader />

      <div className="grid gap-8 lg:grid-cols-2">
        {selectedDigit ? (
          <>
            <DigitViewer digit={selectedDigit} />
            <div className="space-y-4">
              <PixelGrid
                pixels={selectedDigit.pixels}
                showValues
                onCellHover={(index, value) =>
                  setHoveredPixel({ index, value })
                }
                onCellLeave={() => setHoveredPixel(null)}
              />
              {hoveredPixel && (
                <p className="text-sm text-slate-300">
                  Pixel [{Math.floor(hoveredPixel.index / 28)},{" "}
                  {hoveredPixel.index % 28}] ={" "}
                  <span className="font-mono text-blue-400">
                    {Math.round(hoveredPixel.value)}
                  </span>
                </p>
              )}
            </div>
          </>
        ) : (
          <p className="text-slate-400">
            Select a random digit to begin your journey.
          </p>
        )}
      </div>

      <div className="mt-8">
        <Explainer title="What is a pixel?">
          <p>{chapter.summary}</p>
          <p className="mt-3">
            Hover over the grid to inspect individual pixel intensities. Brighter
            cells mean higher values — the strokes of each handwritten digit.
          </p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
