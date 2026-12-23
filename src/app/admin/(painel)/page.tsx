import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil, Search } from "lucide-react";
import { buscarProdutosAdmin } from "@/lib/dados";
import { formatarMoeda } from "@/lib/config";
import BotaoApagarProduto from "./produtos/BotaoApagarProduto";
import Paginacao from "@/componentes/Paginacao";
import { Suspense } from "react";

export default async function PaginaAdmin({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; pagina?: string }>;
}) {
  const { q, pagina } = await searchParams;
  const resultado = await buscarProdutosAdmin(q, pagina ? Number(pagina) : 1);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
        <Link href="/admin/produtos/novo" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg transition-colors">
          <Plus size={18} /> Novo produto
        </Link>
      </div>

      <form className="mb-6 relative max-w-sm">
        <input name="q" defaultValue={q} placeholder="Buscar produto pelo nome..." className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm" />
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </form>

      {resultado.itens.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">Nenhum produto encontrado.</div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Foto</th>
                <th className="px-4 py-3 font-medium">Nome</th>
                <th className="px-4 py-3 font-medium">Preço</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Estoque</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {resultado.itens.map((produto) => (
                <tr key={produto.id}>
                  <td className="px-4 py-3">
                    {produto.imagemPrincipal ? (
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <Image src={produto.imagemPrincipal} alt={produto.nome} fill sizes="48px" className="object-cover" />
                      </div>
                    ) : <div className="w-12 h-12 rounded-lg bg-gray-100" />}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{produto.nome}</td>
                  <td className="px-4 py-3 text-gray-600">{formatarMoeda(produto.preco)}</td>
                  <td className="px-4 py-3 text-gray-600">{produto.categoriaId || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${produto.emEstoque ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                      {produto.emEstoque ? "Em estoque" : "Esgotado"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/produtos/${produto.id}/editar`} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500" aria-label="Editar"><Pencil size={16} /></Link>
                      <BotaoApagarProduto id={produto.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Suspense fallback={null}><Paginacao paginaAtual={resultado.pagina} totalPaginas={resultado.totalPaginas} /></Suspense>
    </div>
  );
}
