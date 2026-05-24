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
  title: "NeuraLens — AI 智能眼镜",
  description: "NeuraLens 将人工智能、空间感知与可穿戴设计融为一体，打造出一款几乎感觉不到存在的智能眼镜。未来就在你的视野之中。",
  keywords: ["AI眼镜", "智能眼镜", "可穿戴AI", "增强现实", "NeuraLens"],
  openGraph: {
    title: "NeuraLens — AI 智能眼镜",
    description: "让 AI 成为你眼前的第二大脑。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
