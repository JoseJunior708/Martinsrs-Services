import { ProvedorCarrinho } from "@/contexto/ContextoCarrinho";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Martinrs Services",
  description: "Tudo o que você precisa em um só lugar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body><ProvedorCarrinho>{children}</ProvedorCarrinho></body>
    </html>
  );
}
