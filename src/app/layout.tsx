import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FusionClaw — Context Fusion Beats Agent Chat",
  description:
    "Merge agent context windows instead of making them talk. 44% fewer tokens, 55% faster, 60% cheaper.",
  openGraph: {
    title: "FusionClaw — Context Fusion Beats Agent Chat",
    description:
      "Merge agent context windows instead of making them talk. 44% fewer tokens, 55% faster, 60% cheaper.",
    images: ["/cover.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "FusionClaw — Context Fusion Beats Agent Chat",
    description:
      "Merge agent context windows instead of making them talk. 44% fewer tokens, 55% faster, 60% cheaper.",
    images: ["/cover.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
