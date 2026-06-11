import { PixelGrid } from "@/app/components/digit/PixelGrid";
import type { Digit } from "@/app/types";

interface Props {
  digit: Digit;
}

export function DigitViewer({ digit }: Props) {
  return (
    <div className="glass-panel p-6">
      <h3 className="mb-4 font-heading text-lg font-semibold text-slate-200">Selected Digit</h3>

      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="w-48 shrink-0">
          <PixelGrid pixels={digit.pixels} />
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">True Label</p>
            <p className="mt-1 text-6xl font-heading font-extrabold text-transparent bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text leading-none">
              {digit.label}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Digit ID</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-300">#{digit.id}</p>
          </div>
          <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3 text-xs text-slate-400 leading-relaxed">
            This is a single sample from the MNIST dataset. Hover the pixel grid 
            on the right to inspect individual intensity values (0–255).
          </div>
        </div>
      </div>
    </div>
  );
}
