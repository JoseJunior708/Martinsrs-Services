import { ProvedorCarrinho } from "@/contexto/ContextoCarrinho";
import { ProvedorFavoritos } from "@/contexto/ContextoFavoritos";
import MolduraGlobal from "@/componentes/MolduraGlobal";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Martinrs Services — Tudo o que precisas num só lugar",
  description: "Casa, moda, telemóveis, laptops, tintas, viaturas e muito mais. Encomenda já pelo WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="bg-[#f6f5f1] text-[#0b1f17] antialiased">
        <ProvedorCarrinho>
          <ProvedorFavoritos>
            <MolduraGlobal />
            {children}
          </ProvedorFavoritos>
        </ProvedorCarrinho>
      </body>
    </html>
  );
}
