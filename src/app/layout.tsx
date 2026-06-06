import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "斎藤誠之介 OFFICIAL SITE | お笑い芸人・表現者",
  description: "お笑い芸人・表現者『斎藤誠之介』のオフィシャルサイト。最新のライブ情報、プロフィール、出演スケジュール、動画コンテンツ、お仕事のオファーはこちらから。",
  keywords: "斎藤誠之介, お笑い, 芸人, コント, ライブ, お笑いライブ, 斎藤誠之介ホームページ",
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="ja">
        <body>
          <Header />
          <div style={{ paddingTop: "80px", display: "flex", flexDirection: "column", flex: 1 }}>
            {children}
          </div>
          <Footer />
        </body>
      </html>
    );
}

