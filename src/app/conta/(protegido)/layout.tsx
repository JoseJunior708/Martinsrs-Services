import Link from "next/link";
import BarraNavegacaoContainer from "@/componentes/BarraNavegacaoContainer";
import { sairCliente } from "../acoes";

export default function LayoutConta({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <BarraNavegacaoContainer />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-6 mb-6 border-b border-gray-200 pb-4">
          <Link href="/conta" className="font-bold text-gray-900">A minha conta</Link>
          <Link href="/conta/pedidos" className="text-gray-500 hover:text-gray-900">Os meus pedidos</Link>
          <Link href="/conta/favoritos" className="text-gray-500 hover:text-gray-900">Favoritos</Link>
          <form action={sairCliente} className="ml-auto">
            <button className="text-red-500 hover:text-red-700 text-sm">Sair</button>
          </form>
        </div>
        {children}
      </div>
    </div>
  );
}
