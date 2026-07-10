import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "めんどリネーム | 一括ファイル名変更",
  description:
    "提出前のファイル名揃えを自動化。ブラウザ内だけでリネームしてZIPダウンロード。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
