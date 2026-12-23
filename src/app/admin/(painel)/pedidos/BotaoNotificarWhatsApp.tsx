import { MessageCircle } from "lucide-react";
import { formatarTelefoneWhatsApp } from "@/lib/config";

const MENSAGENS: Record<string, (nome: string) => string> = {
  pendente: (nome) => `Olá ${nome}, recebemos o teu pedido na Martinrs Services e já estamos a tratar dele.`,
  confirmado: (nome) => `Olá ${nome}, o teu pedido foi confirmado. Obrigado pela preferência!`,
  entregue: (nome) => `Olá ${nome}, o teu pedido foi entregue. Esperamos que gostes! Qualquer questão, é só falares connosco.`,
  cancelado: (nome) => `Olá ${nome}, o teu pedido foi cancelado. Se tiveres dúvidas, responde a esta mensagem.`,
};

export default function BotaoNotificarWhatsApp({ telefone, nome, status }: { telefone: string; nome: string; status: string }) {
  const texto = (MENSAGENS[status] ?? MENSAGENS.pendente)(nome);
  const url = `https://wa.me/${formatarTelefoneWhatsApp(telefone)}?text=${encodeURIComponent(texto)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-md transition-colors"
    >
      <MessageCircle size={14} />
      Avisar cliente
    </a>
  );
}
