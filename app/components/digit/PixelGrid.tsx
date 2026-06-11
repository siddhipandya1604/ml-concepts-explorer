"use client";

import { MNIST_IMAGE_SIZE } from "@/app/lib/constants";

interface Props {
  pixels: number[];
  showValues?: boolean;
  onCellHover?: (index: number, value: number) => void;
  onCellLeave?: () => void;
  hoveredIndex?: number | null;
}

export function PixelGrid({
  pixels,
  showValues = false,
  onCellHover,
  onCellLeave,
  hoveredIndex = null,
}: Props) {
  return (
    <div>
      <div
        className="grid gap-[1px] rounded-lg border border-slate-800 bg-slate-950 p-1.5 shadow-inner"
        style={{
          gridTemplateColumns: `repeat(${MNIST_IMAGE_SIZE}, minmax(0, 1fr))`,
        }}
      >
        {pixels.map((pixel, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={index}
              className={`aspect-square transition-all duration-75 ${
                isHovered
                  ? "ring-2 ring-blue-500 scale-110 z-10 shadow-lg shadow-blue-500/20"
                  : ""
              }`}
              style={{
                backgroundColor: `rgb(${pixel},${pixel},${pixel})`,
              }}
              onMouseEnter={() => onCellHover?.(index, pixel)}
              onMouseLeave={() => onCellLeave?.()}
              title={showValues ? `Index ${index}: ${Math.round(pixel)}` : undefined}
            />
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{MNIST_IMAGE_SIZE}×{MNIST_IMAGE_SIZE} grayscale grid</span>
        {hoveredIndex !== null && (
          <span className="font-mono text-slate-400">
            Hovered Pixel: [{Math.floor(hoveredIndex / 28)}, {hoveredIndex % 28}] (Index {hoveredIndex})
          </span>
        )}
      </div>
    </div>
  );
}
