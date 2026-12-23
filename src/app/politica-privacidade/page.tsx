import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import Rodape from "@/componentes/Rodape";

export default function PaginaPoliticaPrivacidade() {
  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-black text-gray-900 mb-6">Política de Privacidade</h1>
        <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
          <p>Esta página explica, de forma simples, que dados a Martinrs Services recolhe e como são usados.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Que dados recolhemos</h2>
          <p>Quando fazes um pedido, pedimos o teu nome e número de telefone para podermos entrar em contacto e confirmar a entrega. Se criares uma conta, guardamos também o teu email.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Como usamos esses dados</h2>
          <p>Usamos os teus dados apenas para processar o teu pedido, comunicar contigo sobre o estado da encomenda, e manter o teu histórico de compras caso tenhas conta.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Com quem partilhamos</h2>
          <p>Não vendemos nem partilhamos os teus dados com terceiros para fins de publicidade. Os dados ficam guardados de forma segura na nossa base de dados (Supabase), com acesso restrito.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Os teus direitos</h2>
          <p>Podes pedir a qualquer momento para ver, corrigir ou apagar os teus dados, entrando em contacto connosco pelo WhatsApp.</p>

          <p className="text-xs text-gray-400 mt-8">Última atualização: outubro de 2026.</p>
        </div>
      </div>
      <Rodape />
    </main>
  );
}
