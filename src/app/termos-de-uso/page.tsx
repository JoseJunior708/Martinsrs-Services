import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import Rodape from "@/componentes/Rodape";

export default function PaginaTermosDeUso() {
  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-black text-gray-900 mb-6">Termos de Uso</h1>
        <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
          <p>Ao usares o site da Martinrs Services, aceitas estes termos simples.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Como funciona o pedido</h2>
          <p>Os preços apresentados estão sujeitos a confirmação de stock. Depois de finalizares um pedido, entraremos em contacto via WhatsApp para confirmar os detalhes e combinar o pagamento do sinal.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Conta de cliente</h2>
          <p>Criar conta é opcional. Podes comprar como convidado, fornecendo apenas nome e telefone no momento do pedido.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Cupons e promoções</h2>
          <p>Os cupons de desconto têm validade e condições próprias, indicadas no momento em que forem anunciados. Reservamo-nos o direito de alterar ou encerrar promoções a qualquer momento.</p>

          <h2 className="font-bold text-lg text-gray-900 mt-6">Responsabilidade</h2>
          <p>Fazemos o possível para manter a informação de produtos e preços atualizada, mas podem ocorrer erros pontuais, que serão corrigidos assim que identificados.</p>

          <p className="text-xs text-gray-400 mt-8">Última atualização: outubro de 2026.</p>
        </div>
      </div>
      <Rodape />
    </main>
  );
}
