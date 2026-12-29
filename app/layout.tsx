import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import { Suspense } from "react";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { GoogleAnalytics } from "./GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "蓬莱 寿成 | Profile",
    template: "%s | 蓬莱 寿成",
  },
  description: "蓬莱 寿成のプロフィールサイト。ブログ記事、登壇・LT資料、読書記録をまとめています。",
  openGraph: {
    title: "蓬莱 寿成 | Profile",
    description: "蓬莱 寿成のプロフィールサイト。ブログ記事、登壇・LT資料、読書記録をまとめています。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <Header />
        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          {children}
        </main>
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Footer />
      </body>
    </html>
  );
}
