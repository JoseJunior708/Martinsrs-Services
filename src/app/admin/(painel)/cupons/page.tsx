import { buscarTodosCupons } from "@/lib/dados";
import { criarCupom } from "./acoes";
import BotaoAlternar from "./BotaoAlternar";

export default async function PaginaCuponsAdmin() {
  const cupons = await buscarTodosCupons();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Cupons de desconto</h1>

      <form action={criarCupom} className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs font-medium text-gray-700 mb-1">Código</label>
          <input name="codigo" required placeholder="PROMO10" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Tipo</label>
          <select name="tipo" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option value="percentual">%</option>
            <option value="fixo">MT fixo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Valor</label>
          <input name="valor" type="number" step="0.01" required className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Validade</label>
          <input name="validade" type="date" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg text-sm">Criar</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr><th className="px-4 py-3">Código</th><th className="px-4 py-3">Valor</th><th className="px-4 py-3">Validade</th><th className="px-4 py-3">Usos</th><th className="px-4 py-3">Estado</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {cupons.map((c) => (
              <tr key={c.codigo}>
                <td className="px-4 py-3 font-bold">{c.codigo}</td>
                <td className="px-4 py-3">{c.tipo === "percentual" ? `${c.valor}%` : `${c.valor} MT`}</td>
                <td className="px-4 py-3">{c.validade ?? "—"}</td>
                <td className="px-4 py-3">{c.usosAtuais}{c.usosMaximos ? `/${c.usosMaximos}` : ""}</td>
                <td className="px-4 py-3"><BotaoAlternar codigo={c.codigo} ativo={c.ativo} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
