import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Machine Learning Concepts Explorer",
  description:
    "Interactive visualization platform for PCA, KMeans, FFNNs, CNNs and Embeddings."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}