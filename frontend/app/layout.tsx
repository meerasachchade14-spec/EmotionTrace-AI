import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EmotionTrace AI — The Human Signal Lab",
  description:
    "Explore emotional signals through multimodal AI analysis of text, voice and visual expression.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}