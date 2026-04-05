import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FOR LIFE STUDIO | Yoga & Pilates - Beşiktaş, İstanbul",
  description:
    "Beşiktaş Dikilitaş'ta profesyonel yoga ve pilates dersleri. Bedeninizi ve zihninizi dönüştürün. FOR LIFE STUDIO ile yaşam boyu sağlık.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=b3ce8ffc-aae6-445a-9213-130323de3adf" defer></script>
      </body>
    </html>
  );
}
