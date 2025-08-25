import "./globals.css";
import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Orbitron } from "next/font/google";

// フォントを `next/font` でインポート
const inter = Inter({ subsets: ["latin"] });
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Codist - テクノロジーで思いをカタチに",
  description: "Webアプリからシステム開発まで、精鋭チームがトータルサポート",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body
        className={`${inter.className} ${notoSansJP.className} ${orbitron.className}`}
      >
        {children}
      </body>
    </html>
  );
}
