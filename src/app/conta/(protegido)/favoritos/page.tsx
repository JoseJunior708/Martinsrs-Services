import { criarClienteServidor } from "@/lib/supabase/servidor";
import { buscarFavoritosDoCliente, buscarConfiguracoes } from "@/lib/dados";
import CartaoProduto from "@/componentes/CartaoProduto";

export default async function PaginaFavoritos() {
  const supabase = await criarClienteServidor();
  const { data: { user } } = await supabase.auth.getUser();
  const [favoritos, configuracoes] = await Promise.all([
    user ? buscarFavoritosDoCliente(user.id) : Promise.resolve([]),
    buscarConfiguracoes(),
  ]);

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-4">Os meus favoritos</h1>
      {favoritos.length === 0 ? (
        <p className="text-gray-500">Ainda não favoritaste nenhum produto.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoritos.map((produto) => <CartaoProduto key={produto.id} produto={produto} percentualSinal={configuracoes.percentualSinal} />)}
        </div>
      )}
    </div>
  );
}
