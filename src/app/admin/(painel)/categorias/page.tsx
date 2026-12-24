import { buscarCategoriasDoBanco as buscarCategorias } from "@/lib/dados";
import { criarCategoria } from "./acoes";
import BotaoApagarCategoria from "./BotaoApagarCategoria";

export default async function PaginaCategoriasAdmin() {
  const categorias = await buscarCategorias();
  const principais = categorias.filter((c) => !c.categoriaPaiId);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Categorias</h1>

      <form action={criarCategoria} className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Identificador</label>
          <input name="id" required placeholder="moda-meias" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Nome visível</label>
          <input name="titulo" required placeholder="Meias" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Descrição (opcional)</label>
          <input name="descricao" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Dentro de</label>
          <select name="categoriaPaiId" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option value="">Nenhuma (principal)</option>
            {principais.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
          </select>
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg text-sm">Criar</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        {principais.map((principal) => (
          <div key={principal.id} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900">{principal.titulo}</p>
                <p className="text-xs text-gray-400">{principal.id}</p>
              </div>
              <BotaoApagarCategoria id={principal.id} />
            </div>
            <div className="mt-2 ml-4 space-y-1">
              {categorias.filter((c) => c.categoriaPaiId === principal.id).map((sub) => (
                <div key={sub.id} className="flex items-center justify-between text-sm text-gray-600">
                  <span>{sub.titulo} <span className="text-xs text-gray-400">({sub.id})</span></span>
                  <BotaoApagarCategoria id={sub.id} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
