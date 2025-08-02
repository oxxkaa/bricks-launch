import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RainbowProvider } from "@/components/rainbow-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bricks Finance",
  description: "First Launch to Earn On Mainnet",
  openGraph: {
    title: "Bricks Finance",
    description: "First Launch to Earn On Mainnet",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Bricks Finance",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bricks Finance",
    description: "First Launch to Earn On Mainnet",
    images: ["/hero.png"],
  },
  icons: {
    icon: "/bricks-logo.png",
    shortcut: "/bricks-logo.png",
    apple: "/bricks-logo.png",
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
        <RainbowProvider>
          {children}
        </RainbowProvider>
      </body>
    </html>
  );
}
