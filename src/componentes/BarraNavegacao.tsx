"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import MenuCarrinho from "./MenuCarrinho";
import MenuMobile from "./MenuMobile";
import { criarClienteNavegador } from "@/lib/supabase/client";
import { Categoria } from "@/tipos";

export default function BarraNavegacao({
  categorias,
  percentualSinal,
  promocoesAtivas,
}: {
  categorias: Categoria[];
  percentualSinal: number;
  promocoesAtivas: boolean;
}) {
  const { quantidadeTotal } = usarCarrinho();
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);
  const [termoBusca, setTermoBusca] = useState("");
  const [logado, setLogado] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const supabase = criarClienteNavegador();
    supabase.auth.getUser().then(({ data }) => setLogado(!!data.user));
  }, []);

  const aoBuscar = (evento: FormEvent) => {
    evento.preventDefault();
    const termo = termoBusca.trim();
    if (!termo) return;
    router.push(`/busca?q=${encodeURIComponent(termo)}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-black text-gray-900 tracking-tighter">MARTINRS<span className="text-blue-600">.</span></Link>

            <form onSubmit={aoBuscar} className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input type="text" value={termoBusca} onChange={(e) => setTermoBusca(e.target.value)} placeholder="Buscar produtos, departamentos..." className="w-full bg-gray-100 border-transparent text-gray-900 rounded-lg pl-4 pr-10 py-2 focus:border-blue-500 focus:bg-white focus:ring-0 transition-colors" />
                <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3" aria-label="Buscar"><Search className="h-5 w-5 text-gray-400" /></button>
              </div>
            </form>

            <div className="flex items-center space-x-4">
              <button onClick={() => router.push("/busca")} className="text-gray-500 hover:text-gray-900 md:hidden" aria-label="Buscar"><Search className="h-6 w-6" /></button>

              <Link href={logado ? "/conta" : "/conta/entrar"} className="text-gray-500 hover:text-gray-900" aria-label="Minha conta">
                <User className="h-6 w-6" />
              </Link>

              <button onClick={() => setCarrinhoAberto(true)} className="text-gray-500 hover:text-gray-900 relative" aria-label="Abrir carrinho">
                <ShoppingBag className="h-6 w-6" />
                {quantidadeTotal > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{quantidadeTotal}</span>}
              </button>

              <button onClick={() => setMenuMobileAberto(true)} className="text-gray-500 hover:text-gray-900 md:hidden" aria-label="Abrir menu"><Menu className="h-6 w-6" /></button>
            </div>
          </div>
        </div>
      </header>

      <MenuCarrinho estaAberto={carrinhoAberto} aoFechar={() => setCarrinhoAberto(false)} percentualSinal={percentualSinal} promocoesAtivas={promocoesAtivas} />
      <MenuMobile estaAberto={menuMobileAberto} aoFechar={() => setMenuMobileAberto(false)} categorias={categorias} />
    </>
  );
}
