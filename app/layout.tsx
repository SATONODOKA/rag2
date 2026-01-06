import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "規約検索チャットボット",
  description: "PDF規約ファイルを検索して質問に答えるチャットボット",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

















