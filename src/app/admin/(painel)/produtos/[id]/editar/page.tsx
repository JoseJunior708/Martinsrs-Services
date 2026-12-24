import { notFound } from "next/navigation";
import { buscarCategoriasDoBanco as buscarCategorias, buscarProdutoPorId } from "@/lib/dados";
import FormularioProduto from "../../FormularioProduto";
import { atualizarProduto } from "../../acoes";

export default async function PaginaEditarProduto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [categorias, produto] = await Promise.all([buscarCategorias(), buscarProdutoPorId(id)]);
  if (!produto) notFound();

  const atualizarComId = atualizarProduto.bind(null, id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Editar produto</h1>
      <FormularioProduto categorias={categorias} produto={produto} acao={atualizarComId} />
    </div>
  );
}
