import { MNIST_IMAGE_SIZE } from "@/app/lib/constants";
import type { Digit } from "@/app/types";

export function findDigitById(
  digits: Digit[],
  id: number | null
): Digit | undefined {
  if (id === null) return undefined;
  return digits.find((digit) => digit.id === id);
}

export function flattenPixels(pixels: number[]): number[] {
  return [...pixels];
}

export function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

export function pixelsToCanvasData(pixels: number[]): ImageData | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = MNIST_IMAGE_SIZE;
  canvas.height = MNIST_IMAGE_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const imageData = ctx.createImageData(MNIST_IMAGE_SIZE, MNIST_IMAGE_SIZE);
  for (let i = 0; i < pixels.length; i++) {
    const value = Math.round(pixels[i]);
    const offset = i * 4;
    imageData.data[offset] = value;
    imageData.data[offset + 1] = value;
    imageData.data[offset + 2] = value;
    imageData.data[offset + 3] = 255;
  }
  return imageData;
}
