import { buscarConfiguracoes } from "@/lib/dados";
import { atualizarConfiguracoes } from "./acoes";

export default async function PaginaConfiguracoes() {
  const configuracoes = await buscarConfiguracoes();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Configurações</h1>
      <p className="text-sm text-gray-500 mb-6">Estas regras mandam no site inteiro. As mudanças aparecem para os clientes quase de imediato.</p>

      <form action={atualizarConfiguracoes} className="bg-white rounded-2xl border border-gray-100 p-6 max-w-md space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sinal exigido (%)</label>
          <input name="percentualSinal" type="number" min="1" max="100" step="1" defaultValue={Math.round(configuracoes.percentualSinal * 100)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2" />
          <p className="text-xs text-gray-400 mt-1">Use 50 para metade do valor, ou 100 para pagamento total.</p>
        </div>

        <label className="flex items-center gap-2">
          <input name="promocoesAtivas" type="checkbox" defaultChecked={configuracoes.promocoesAtivas} className="w-4 h-4" />
          <span className="text-sm font-medium text-gray-700">Permitir cupons de desconto no carrinho</span>
        </label>

        <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors">Guardar</button>
      </form>
    </div>
  );
}
