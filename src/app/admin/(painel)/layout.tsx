import Link from "next/link";
import { sair } from "../acoes-auth";

export default function LayoutAdmin({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/admin" className="font-black tracking-tight">MARTINRS<span className="text-blue-400">.</span> Admin</Link>
          <nav className="flex items-center gap-4 text-sm text-gray-300">
            <Link href="/admin" className="hover:text-white">Produtos</Link>
            <Link href="/admin/categorias" className="hover:text-white">Categorias</Link>
            <Link href="/admin/pedidos" className="hover:text-white">Pedidos</Link>
            <Link href="/admin/cupons" className="hover:text-white">Cupons</Link>
            <Link href="/admin/estatisticas" className="hover:text-white">Estatísticas</Link>
            <Link href="/admin/configuracoes" className="hover:text-white">Configurações</Link>
          </nav>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-gray-300 hover:text-white">Ver site</Link>
            <form action={sair}><button className="text-gray-300 hover:text-white">Sair</button></form>
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </div>
  );
}
