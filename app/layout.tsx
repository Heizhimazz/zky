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
  title: "郑凯义 - 演员 / 编导 / 创作者",
  description: "郑凯义，演员、编导、创作者。正在从演员，进化成产品创造者。探索短剧幕后、角色理解与创业想法。",
  keywords: ["郑凯义", "演员", "编导", "创作者", "短剧", "AI创作", "产品"],
  authors: [{ name: "郑凯义" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
