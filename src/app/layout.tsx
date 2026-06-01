import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/context/LangContext";

export const metadata: Metadata = {
  title: "Emkar Transfer Alanya | VIP Airport Transfer",
  description: "Antalya Havalimanı'ndan Alanya'ya güvenli, konforlu ve profesyonel VIP transfer hizmeti. 7/24 hizmet.",
  keywords: "alanya transfer, antalya havalimanı transfer, vip transfer, alanya vip transfer, emkar transfer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
