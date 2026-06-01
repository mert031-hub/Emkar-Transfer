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
    <html lang="tr" suppressHydrationWarning>
      <body className="antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}