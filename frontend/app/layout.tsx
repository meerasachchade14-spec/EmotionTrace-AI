
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EmotionTrace AI — The Language of Human Signals",
  description:
    "A multimodal emotion and sentiment analysis experience exploring text, voice and facial expression."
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
