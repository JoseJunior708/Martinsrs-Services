import { buscarTodosPedidos } from "@/lib/dados";
import { formatarMoeda } from "@/lib/config";
import SeletorStatus from "./SeletorStatus";
import BotaoNotificarWhatsApp from "./BotaoNotificarWhatsApp";

export default async function PaginaPedidosAdmin() {
  const pedidos = await buscarTodosPedidos();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Pedidos</h1>
      <p className="text-sm text-gray-500 mb-6">Depois de mudares o estado, usa "Avisar cliente" para abrir o WhatsApp com a mensagem já escrita.</p>

      {pedidos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">Ainda não há pedidos.</div>
      ) : (
        <div className="space-y-3">
          {pedidos.map((pedido) => (
            <div key={pedido.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-gray-900">{pedido.nomeContato}</p>
                  <p className="text-sm text-gray-500">{pedido.telefoneContato}</p>
                  <p className="text-xs text-gray-400">{new Date(pedido.criadoEm).toLocaleString("pt-MZ")}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{formatarMoeda(pedido.subtotal - pedido.desconto)}</p>
                  <p className="text-xs text-gray-500">Sinal: {formatarMoeda(pedido.valorSinal)}</p>
                </div>
              </div>
              <ul className="text-sm text-gray-600 mb-3 space-y-1">
                {pedido.itens?.map((item, i) => <li key={i}>{item.quantidade}x {item.nome}</li>)}
              </ul>
              <div className="flex items-center gap-3">
                <SeletorStatus id={pedido.id} statusAtual={pedido.status} />
                <BotaoNotificarWhatsApp telefone={pedido.telefoneContato} nome={pedido.nomeContato} status={pedido.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
