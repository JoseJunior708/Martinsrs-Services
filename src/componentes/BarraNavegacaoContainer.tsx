// src/componentes/BarraNavegacaoContainer.tsx
import { buscarCategoriasPrincipais, buscarConfiguracoes } from "@/lib/dados";
import BarraNavegacao from "./BarraNavegacao";

export default async function BarraNavegacaoContainer() {
  const [categorias, configuracoes] = await Promise.all([buscarCategoriasPrincipais(), buscarConfiguracoes()]);
  return <BarraNavegacao categorias={categorias} percentualSinal={configuracoes.percentualSinal} promocoesAtivas={configuracoes.promocoesAtivas} />;
}
