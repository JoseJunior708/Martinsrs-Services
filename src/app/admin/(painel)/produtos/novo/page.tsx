import { buscarCategoriasDoBanco as buscarCategorias } from "@/lib/dados";
import FormularioProduto from "../FormularioProduto";
import { criarProduto } from "../acoes";

export default async function PaginaNovoProduto() {
  const categorias = await buscarCategorias();
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Novo produto</h1>
      <FormularioProduto categorias={categorias} acao={criarProduto} />
    </div>
  );
}
