import { criarClienteServidor } from "@/lib/supabase/servidor";
import { buscarPedidosDoCliente } from "@/lib/dados";
import { formatarMoeda } from "@/lib/config";

const ROTULOS_STATUS: Record<string, string> = { pendente: "Pendente", confirmado: "Confirmado", entregue: "Entregue", cancelado: "Cancelado" };

export default async function PaginaMeusPedidos() {
  const supabase = await criarClienteServidor();
  const { data: { user } } = await supabase.auth.getUser();
  const pedidos = user ? await buscarPedidosDoCliente(user.id) : [];

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-4">Os meus pedidos</h1>
      {pedidos.length === 0 ? (
        <p className="text-gray-500">Ainda não fizeste nenhum pedido.</p>
      ) : (
        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div key={pedido.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-gray-400">{new Date(pedido.criadoEm).toLocaleDateString("pt-MZ")}</p>
                  <span className="text-xs font-bold px-2 py-1 rounded-md bg-blue-50 text-blue-700">{ROTULOS_STATUS[pedido.status]}</span>
                </div>
                <p className="font-bold text-gray-900">{formatarMoeda(pedido.subtotal - pedido.desconto)}</p>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                {pedido.itens?.map((item, i) => <li key={i}>{item.quantidade}x {item.nome}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
