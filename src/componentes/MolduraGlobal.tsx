"use client";

import { usePathname } from "next/navigation";
import ProgressoScroll from "./ProgressoScroll";
import MenuFlutuante from "./MenuFlutuante";

const ROTAS_SEM_MOLDURA = ["/admin", "/conta/entrar", "/conta/criar", "/conta/esqueci-senha", "/conta/redefinir-senha"];

export default function MolduraGlobal() {
  const caminho = usePathname();
  if (ROTAS_SEM_MOLDURA.some((rota) => caminho.startsWith(rota))) return null;

  return (
    <>
      <ProgressoScroll />
      <MenuFlutuante />
    </>
  );
}
