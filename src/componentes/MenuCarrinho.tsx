"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag, Tag, ShieldCheck } from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { formatarMoeda, NUMERO_WHATSAPP } from "@/lib/config";
import { obterPerfilPedido, validarCupomAction, registrarPedido } from "@/app/loja/acoes";
import BotaoSegurar from "./BotaoSegurar";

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

  const valorComDesconto = Math.max(total - desconto, 0);
  const valorSinal = valorComDesconto * percentualSinal;

  useEffect(() => {
    if (!estaAberto) return;
    obterPerfilPedido().then((perfil) => {
      if (perfil) { setNomeContato(perfil.nome ?? ""); setTelefoneContato(perfil.telefone ?? ""); }
    }).catch(() => undefined);
  }, [estaAberto]);

  useEffect(() => {
    if (!estaAberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = anterior; };
  }, [estaAberto]);

  const aplicarCupom = async () => {
    setMensagemCupom(null);
    if (!codigoCupom.trim()) return;
    const resultado = await validarCupomAction(codigoCupom, total);
    setDesconto(resultado.ok ? resultado.desconto : 0);
    setMensagemCupom(resultado.mensagem);
  };

  const finalizarPedido = async () => {
    if (itens.length === 0 || enviando) return;
    if (!nomeContato.trim() || !telefoneContato.trim()) { setErro("Preenche nome e telefone para finalizar."); return; }
    setErro(null); setEnviando(true);
    try {
      const resultado = await registrarPedido({
        nome: nomeContato, telefone: telefoneContato,
        cupomCodigo: mensagemCupom?.startsWith("Cupom aplicado") ? codigoCupom : null,
        itens: itens.map((item) => ({ id: item.id, quantidade: item.quantidade })),
      });
      if (!resultado.ok) { setErro(resultado.mensagem); return; }
      let mensagem = "Olá, Martinrs Services! Gostaria de avançar com o seguinte pedido:\n\n";
      resultado.itens.forEach((item) => { mensagem += `- ${item.quantidade}x ${item.nome} (Total: ${formatarMoeda(item.preco * item.quantidade)})\n`; });
      mensagem += `\n*Resumo do pedido #${resultado.pedidoId}:*\nNome: ${nomeContato}\nTelefone: ${telefoneContato}\n`;
      if (resultado.desconto > 0) mensagem += `Desconto: -${formatarMoeda(resultado.desconto)}\n`;
      mensagem += `Valor total: ${formatarMoeda(resultado.total)}\nValor do sinal: *${formatarMoeda(resultado.valorSinal)}*\n\nOs produtos vêm da África do Sul; prefiro levantar na Junta ou combinar a entrega.\nAguardo a confirmação e os dados de M-Pesa/e-Mola para enviar o comprovativo.`;
      window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank");
      limparCarrinho(); setDesconto(0); setCodigoCupom(""); setMensagemCupom(null); aoFechar();
    } catch {
      setErro("Não foi possível registar o pedido. Verifica a ligação e tenta novamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AnimatePresence>
      {estaAberto && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={aoFechar} className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm" />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col bg-[#faf9f5] shadow-2xl sm:rounded-l-[2rem]"
            aria-label="O teu pedido"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-emerald-700">Martinrs Services</p>
                <h2 className="mt-1 flex items-center gap-2 text-xl font-black tracking-tight text-[#0b1f17]">
                  O teu pedido
                  {itens.length > 0 && (
                    <span className="rounded-full bg-[#07140e] px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      {itens.length} {itens.length === 1 ? "item" : "itens"}
                    </span>
                  )}
                </h2>
              </div>
              <motion.button
                type="button"
                onClick={aoFechar}
                whileTap={{ scale: 0.88 }}
                aria-label="Fechar pedido"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white text-[#0b1f17]/60 shadow-sm transition hover:text-[#0b1f17]"
              >
                <X size={18} />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {itens.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-[#ece9e0] text-[#0b1f17]/40"
                  >
                    <ShoppingBag size={30} />
                  </motion.div>
                  <h3 className="mt-5 text-lg font-black text-[#0b1f17]">Ainda está vazio</h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-6 text-[#0b1f17]/55">
                    Explora os departamentos e adiciona os teus produtos favoritos ao pedido.
                  </p>
                  <Link
                    href="/catalogo"
                    onClick={aoFechar}
                    className="mt-6 rounded-full bg-[#07140e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0e2b1f]"
                  >
                    Descobrir produtos
                  </Link>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <AnimatePresence initial={false}>
                    {itens.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="flex gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-sm"
                      >
                        <Link href={`/produto/${item.id}`} onClick={aoFechar} className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#ece9e0]">
                          {item.imagem ? (
                            <Image src={item.imagem} alt={item.nome} fill sizes="72px" className="object-cover" />
                          ) : (
                            <span className="grid h-full w-full place-items-center text-[#0b1f17]/30"><ShoppingBag size={22} /></span>
                          )}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="line-clamp-2 text-sm font-bold leading-snug text-[#0b1f17]">{item.nome}</p>
                            <button
                              type="button"
                              onClick={() => removerDoCarrinho(item.id)}
                              aria-label="Remover item"
                              className="shrink-0 cursor-pointer rounded-full p-1.5 text-rose-500 transition hover:bg-rose-50"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] font-medium text-[#0b1f17]/45">{formatarMoeda(item.preco)} / unidade</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full bg-[#f1efe8] p-1">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}
                                className="grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-white text-[#0b1f17] shadow-sm"
                                aria-label="Diminuir quantidade"
                              >
                                <Minus size={12} />
                              </motion.button>
                              <span className="w-6 text-center text-xs font-black text-[#0b1f17]">{item.quantidade}</span>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}
                                className="grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-white text-[#0b1f17] shadow-sm"
                                aria-label="Aumentar quantidade"
                              >
                                <Plus size={12} />
                              </motion.button>
                            </div>
                            <span className="text-sm font-black text-emerald-700">{formatarMoeda(item.preco * item.quantidade)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {itens.length > 0 && (
              <div className="space-y-3 border-t border-black/5 bg-white px-6 pb-6 pt-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="O teu nome"
                    value={nomeContato}
                    onChange={(evento) => setNomeContato(evento.target.value)}
                    className="w-full rounded-xl border border-black/5 bg-[#f6f5f1] px-3.5 py-2.5 text-sm font-medium text-[#0b1f17] outline-none transition placeholder:text-[#0b1f17]/35 focus:border-emerald-600/40 focus:bg-white"
                  />
                  <input
                    placeholder="Telefone / WhatsApp"
                    value={telefoneContato}
                    onChange={(evento) => setTelefoneContato(evento.target.value)}
                    className="w-full rounded-xl border border-black/5 bg-[#f6f5f1] px-3.5 py-2.5 text-sm font-medium text-[#0b1f17] outline-none transition placeholder:text-[#0b1f17]/35 focus:border-emerald-600/40 focus:bg-white"
                  />
                </div>

                {promocoesAtivas && (
                  <div>
                    <div className="flex gap-2">
                      <div className="flex flex-1 items-center gap-2 rounded-xl border border-black/5 bg-[#f6f5f1] px-3">
                        <Tag size={14} className="text-[#0b1f17]/40" />
                        <input
                          placeholder="Código de cupom"
                          value={codigoCupom}
                          onChange={(evento) => setCodigoCupom(evento.target.value)}
                          className="w-full bg-transparent py-2.5 text-sm font-medium text-[#0b1f17] outline-none placeholder:text-[#0b1f17]/35"
                        />
                      </div>
                      <button type="button" onClick={aplicarCupom} className="cursor-pointer rounded-xl bg-[#07140e] px-4 text-xs font-bold text-amber-300 transition hover:bg-[#0e2b1f]">
                        Aplicar
                      </button>
                    </div>
                    {mensagemCupom && (
                      <p className={`mt-1.5 text-xs font-medium ${mensagemCupom.startsWith("Cupom aplicado") ? "text-emerald-700" : "text-rose-600"}`}>{mensagemCupom}</p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5 rounded-2xl bg-[#f6f5f1] p-4 text-sm">
                  <div className="flex justify-between text-[#0b1f17]/65">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatarMoeda(total)}</span>
                  </div>
                  {desconto > 0 && (
                    <div className="flex justify-between font-semibold text-emerald-700">
                      <span>Desconto</span>
                      <span>-{formatarMoeda(desconto)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-black/5 pt-1.5 text-base font-black text-[#0b1f17]">
                    <span>Total</span>
                    <span>{formatarMoeda(valorComDesconto)}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-emerald-600/10 px-3 py-2 text-emerald-800">
                    <span className="flex items-center gap-1.5 text-xs font-bold">Sinal para reservar <ShieldCheck size={14} /></span>
                    <span className="font-black">{formatarMoeda(valorSinal)}</span>
                  </div>
                </div>

                <p className="rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-[#0b1f17]/65">
                  Produtos importados da África do Sul para Moçambique. Levantamento na Junta ou entrega combinada pelo WhatsApp.
                </p>

                {erro && <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">{erro}</p>}

                <BotaoSegurar
                  aoConfirmar={finalizarPedido}
                  disabled={enviando}
                  texto="Segura para confirmar no WhatsApp"
                  textoAguarde={enviando ? "A preparar o pedido…" : "Continua a segurar…"}
                  textoConcluido="Pedido pronto!"
                />
                <p className="text-center text-[11px] leading-relaxed text-[#0b1f17]/45">
                  Ao segurar, abrimos o WhatsApp com o resumo do teu pedido para confirmação.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
