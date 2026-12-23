"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, Loader2 } from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { formatarMoeda, NUMERO_WHATSAPP } from "@/lib/config";
import { criarClienteNavegador } from "@/lib/supabase/client";

type PropriedadesMenuCarrinho = {
  estaAberto: boolean;
  aoFechar: () => void;
  percentualSinal: number;
  promocoesAtivas: boolean;
};

export default function MenuCarrinho({ estaAberto, aoFechar, percentualSinal, promocoesAtivas }: PropriedadesMenuCarrinho) {
  const { itens, removerDoCarrinho, atualizarQuantidade, total, limparCarrinho } = usarCarrinho();

  const [nomeContato, setNomeContato] = useState("");
  const [telefoneContato, setTelefoneContato] = useState("");
  const [codigoCupom, setCodigoCupom] = useState("");
  const [desconto, setDesconto] = useState(0);
  const [mensagemCupom, setMensagemCupom] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [clienteId, setClienteId] = useState<string | null>(null);

  const valorComDesconto = Math.max(total - desconto, 0);
  const valorSinal = valorComDesconto * percentualSinal;

  useEffect(() => {
    const supabase = criarClienteNavegador();
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setClienteId(user.id);
      const { data: perfil } = await supabase.from("perfis").select("nome, telefone").eq("id", user.id).maybeSingle();
      if (perfil) {
        setNomeContato(perfil.nome ?? "");
        setTelefoneContato(perfil.telefone ?? "");
      }
    })();
  }, []);

  const aplicarCupom = async () => {
    setMensagemCupom(null);
    if (!codigoCupom.trim()) return;

    const supabase = criarClienteNavegador();
    const { data } = await supabase.from("cupons").select("*").eq("codigo", codigoCupom.trim().toUpperCase()).eq("ativo", true).maybeSingle();

    if (!data) {
      setMensagemCupom("Cupom inválido ou expirado.");
      setDesconto(0);
      return;
    }
    if (data.validade && new Date(data.validade) < new Date()) {
      setMensagemCupom("Cupom expirado.");
      setDesconto(0);
      return;
    }
    if (data.usos_maximos && data.usos_atuais >= data.usos_maximos) {
      setMensagemCupom("Cupom esgotado.");
      setDesconto(0);
      return;
    }

    const valorDesconto = data.tipo === "percentual" ? total * (Number(data.valor) / 100) : Number(data.valor);
    setDesconto(Math.min(valorDesconto, total));
    setMensagemCupom(`Cupom aplicado: -${formatarMoeda(Math.min(valorDesconto, total))}`);
  };

  const finalizarPedido = async () => {
    if (itens.length === 0) return;
    if (!nomeContato.trim() || !telefoneContato.trim()) {
      setErro("Preenche nome e telefone pra finalizar.");
      return;
    }
    setErro(null);
    setEnviando(true);

    try {
      const supabase = criarClienteNavegador();

      const { data: pedido, error: erroPedido } = await supabase
        .from("pedidos")
        .insert({
          cliente_id: clienteId,
          nome_contato: nomeContato.trim(),
          telefone_contato: telefoneContato.trim(),
          subtotal: total,
          desconto,
          valor_sinal: valorSinal,
          cupom_codigo: mensagemCupom?.startsWith("Cupom aplicado") ? codigoCupom.trim().toUpperCase() : null,
        })
        .select()
        .single();

      if (erroPedido || !pedido) {
        setErro("Não foi possível registrar o pedido. Tenta de novo.");
        setEnviando(false);
        return;
      }

      await supabase.from("itens_pedido").insert(
        itens.map((item) => ({ pedido_id: pedido.id, produto_id: item.id, nome: item.nome, preco: item.preco, quantidade: item.quantidade }))
      );

      let mensagem = "Olá, Martinrs Services! Gostaria de avançar com o seguinte pedido:\n\n";
      itens.forEach((item) => {
        mensagem += `- ${item.quantidade}x ${item.nome} (Total: ${formatarMoeda(item.preco * item.quantidade)})\n`;
      });
      mensagem += `\n*Resumo do Pedido:*\n`;
      mensagem += `Nome: ${nomeContato}\nTelefone: ${telefoneContato}\n`;
      if (desconto > 0) mensagem += `Desconto: -${formatarMoeda(desconto)}\n`;
      mensagem += `Valor Total: ${formatarMoeda(valorComDesconto)}\n`;
      mensagem += `Valor do Sinal: *${formatarMoeda(valorSinal)}*\n\n`;
      mensagem += "Aguardo a confirmação e os dados do M-Pesa/e-Mola para enviar o comprovativo.";

      window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank");
      limparCarrinho();
      setDesconto(0);
      setCodigoCupom("");
      setMensagemCupom(null);
      aoFechar();
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AnimatePresence>
      {estaAberto && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={aoFechar} className="fixed inset-0 bg-black/50 z-40" />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Seu Pedido</h2>
              <button onClick={aoFechar} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {itens.length === 0 ? (
                <p className="text-gray-500 text-center mt-10">A tua sacola está vazia.</p>
              ) : (
                itens.map((item) => (
                  <div key={item.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                    <div>
                      <p className="font-bold text-gray-800">{item.nome}</p>
                      <p className="text-sm text-gray-500">{formatarMoeda(item.preco)} un.</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)} className="p-1 bg-white border border-gray-200 rounded-md hover:bg-gray-100" aria-label="Diminuir quantidade">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">{item.quantidade}</span>
                        <button onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)} className="p-1 bg-white border border-gray-200 rounded-md hover:bg-gray-100" aria-label="Aumentar quantidade">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <button onClick={() => removerDoCarrinho(item.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg self-start" aria-label="Remover item">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {itens.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-3">
                <input placeholder="O teu nome" value={nomeContato} onChange={(e) => setNomeContato(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                <input placeholder="O teu telefone (WhatsApp)" value={telefoneContato} onChange={(e) => setTelefoneContato(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm" />

                {promocoesAtivas && (
                  <>
                    <div className="flex gap-2">
                      <input placeholder="Código de cupom" value={codigoCupom} onChange={(e) => setCodigoCupom(e.target.value)} className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                      <button onClick={aplicarCupom} className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-semibold">Aplicar</button>
                    </div>
                    {mensagemCupom && (
                      <p className={`text-xs ${mensagemCupom.startsWith("Cupom aplicado") ? "text-green-600" : "text-red-600"}`}>{mensagemCupom}</p>
                    )}
                  </>
                )}

                <div className="flex justify-between text-gray-600 pt-2">
                  <span>Subtotal</span>
                  <span>{formatarMoeda(total)}</span>
                </div>
                {desconto > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Desconto</span>
                    <span>-{formatarMoeda(desconto)}</span>
                  </div>
                )}
                <div className="flex justify-between text-blue-600 font-bold text-lg">
                  <span>Sinal Necessário</span>
                  <span>{formatarMoeda(valorSinal)}</span>
                </div>

                {erro && <p className="text-sm text-red-600">{erro}</p>}

                <button onClick={finalizarPedido} disabled={enviando} className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                  {enviando && <Loader2 size={18} className="animate-spin" />}
                  {enviando ? "Registrando..." : "Confirmar no WhatsApp"}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
