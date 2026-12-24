"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { consultarFavorito, alternarFavorito as alternarNoServidor } from "@/app/loja/acoes";
import { usarFavoritos } from "@/contexto/ContextoFavoritos";
import CoracaoLiquido from "./CoracaoLiquido";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function BotaoFavoritar({ produtoId }: { produtoId: string }) {
  const contexto = usarFavoritos();
  const router = useRouter();
  const ehDemo = !UUID_RE.test(produtoId);
  const [favoritoServidor, setFavoritoServidor] = useState(false);
  const [precisaEntrar, setPrecisaEntrar] = useState(false);
  const [aProcessar, setAProcessar] = useState(false);

  useEffect(() => {
    if (ehDemo) return;
    consultarFavorito(produtoId)
      .then((resultado) => {
        setPrecisaEntrar(!resultado.logado);
        setFavoritoServidor(resultado.favoritado);
      })
      .catch(() => setPrecisaEntrar(true));
  }, [ehDemo, produtoId]);

  const favorito = ehDemo ? contexto.estaFavorito(produtoId) : favoritoServidor;

  const aoClicar = async () => {
    if (ehDemo) {
      contexto.alternarFavorito(produtoId);
      return;
    }
    if (aProcessar) return;
    if (precisaEntrar) {
      router.push("/conta/entrar");
      return;
    }
    setAProcessar(true);
    try {
      const resultado = await alternarNoServidor(produtoId);
      if (resultado.ok) setFavoritoServidor(!!resultado.favoritado);
      else if (resultado.precisaEntrar) router.push("/conta/entrar");
    } catch {
      // mantém o estado atual
    } finally {
      setAProcessar(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <CoracaoLiquido
        ativo={favorito}
        aoClicar={aoClicar}
        tamanho={22}
        className="h-14 w-14 border border-black/5 bg-white text-[#0b1f17]/55 shadow-sm transition hover:border-rose-200 hover:text-rose-500"
      />
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#0b1f17]/45">
        {favorito ? "Guardado" : "Guardar"}
      </span>
    </div>
  );
}
