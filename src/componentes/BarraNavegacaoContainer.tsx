// src/componentes/BarraNavegacaoContainer.tsx
import { buscarCategoriasPrincipais, buscarConfiguracoes, buscarProdutosParaSugestoes } from "@/lib/dados";
import BarraNavegacao from "./BarraNavegacao";

export default async function BarraNavegacaoContainer() {
  const [categorias, configuracoes, produtosSugestoes] = await Promise.all([
    buscarCategoriasPrincipais(),
    buscarConfiguracoes(),
    buscarProdutosParaSugestoes(),
  ]);
  return (
    <BarraNavegacao
      categorias={categorias}
      percentualSinal={configuracoes.percentualSinal}
      promocoesAtivas={configuracoes.promocoesAtivas}
      produtosSugestoes={produtosSugestoes}
    />
  );
}
