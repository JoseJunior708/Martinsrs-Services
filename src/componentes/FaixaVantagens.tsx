"use client";

import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Truck, Wallet } from "lucide-react";

const ITENS = [
  { icone: Truck, titulo: "Importados da África do Sul", texto: "Levantamento na Junta ou entrega combinada no WhatsApp." },
  { icone: Wallet, titulo: "Pagamento simples", texto: "M-Pesa, e-Mola ou transferência." },
  { icone: MessageCircle, titulo: "Encomenda pelo WhatsApp", texto: "Confirmamos tudo em poucos minutos." },
  { icone: ShieldCheck, titulo: "Compra acompanhada", texto: "Apoio direto até receberes o pedido." },
];

export default function FaixaVantagens() {
  return (
    <section className="relative z-10 mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-2 rounded-[2rem] border border-black/5 bg-white p-3 shadow-xl shadow-emerald-950/[0.04] sm:grid-cols-2 lg:grid-cols-4">
        {ITENS.map((item, indice) => {
          const Icone = item.icone;
          return (
            <motion.div
              key={item.titulo}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: indice * 0.07, ease: "easeOut" }}
              className="flex items-start gap-3 rounded-[1.4rem] p-3.5 transition-colors hover:bg-[#f6f5f1]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-600/10 text-emerald-700">
                <Icone size={19} />
              </span>
              <div>
                <p className="text-sm font-black text-[#0b1f17]">{item.titulo}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#0b1f17]/55">{item.texto}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
