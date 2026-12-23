import { buscarTodosPedidos } from "@/lib/dados";
import { formatarMoeda } from "@/lib/config";

export default async function PaginaEstatisticas() {
  const pedidos = await buscarTodosPedidos();
  const validos = pedidos.filter((p) => p.status !== "cancelado");

  const totalVendido = validos.reduce((acc, p) => acc + (p.subtotal - p.desconto), 0);
  const numeroPedidos = validos.length;
  const ticketMedio = numeroPedidos > 0 ? totalVendido / numeroPedidos : 0;

  const contagem: Record<string, { nome: string; quantidade: number }> = {};
  validos.forEach((pedido) => {
    pedido.itens?.forEach((item) => {
      if (!contagem[item.nome]) contagem[item.nome] = { nome: item.nome, quantidade: 0 };
      contagem[item.nome].quantidade += item.quantidade;
    });
  });
  const maisVendidos = Object.values(contagem).sort((a, b) => b.quantidade - a.quantidade).slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Estatísticas</h1>
      <p className="text-sm text-gray-500 mb-6">Pedidos cancelados não entram nas contas.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-5"><p className="text-sm text-gray-500">Total vendido</p><p className="text-2xl font-black text-gray-900">{formatarMoeda(totalVendido)}</p></div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5"><p className="text-sm text-gray-500">Número de pedidos</p><p className="text-2xl font-black text-gray-900">{numeroPedidos}</p></div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5"><p className="text-sm text-gray-500">Ticket médio</p><p className="text-2xl font-black text-gray-900">{formatarMoeda(ticketMedio)}</p></div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 mb-4">Produtos mais vendidos</h2>
        {maisVendidos.length === 0 ? (
          <p className="text-gray-500 text-sm">Ainda sem dados.</p>
        ) : (
          <ol className="space-y-2">
            {maisVendidos.map((p, i) => (
              <li key={i} className="flex justify-between text-sm"><span>{i + 1}. {p.nome}</span><span className="font-bold">{p.quantidade} un.</span></li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
