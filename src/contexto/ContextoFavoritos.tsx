"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";

const CHAVE_FAVORITOS = "martinrs:favoritos";

type TipoContextoFavoritos = {
  ids: string[];
  estaFavorito: (id: string) => boolean;
  alternarFavorito: (id: string) => boolean;
};

const ContextoFavoritos = createContext<TipoContextoFavoritos | undefined>(undefined);

export function ProvedorFavoritos({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(CHAVE_FAVORITOS);
      if (salvo) setIds(JSON.parse(salvo));
    } catch {
      // segue sem favoritos guardados
    } finally {
      setCarregado(true);
    }
  }, []);

  useEffect(() => {
    if (!carregado) return;
    window.localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(ids));
  }, [ids, carregado]);

  const estaFavorito = useCallback((id: string) => ids.includes(id), [ids]);

  const alternarFavorito = useCallback((id: string) => {
    let novoEstado = false;
    setIds((anteriores) => {
      const jaEsta = anteriores.includes(id);
      novoEstado = !jaEsta;
      return jaEsta ? anteriores.filter((atual) => atual !== id) : [...anteriores, id];
    });
    return novoEstado;
  }, []);

  return (
    <ContextoFavoritos.Provider value={{ ids, estaFavorito, alternarFavorito }}>
      {children}
    </ContextoFavoritos.Provider>
  );
}

export function usarFavoritos() {
  const contexto = useContext(ContextoFavoritos);
  if (!contexto) throw new Error("usarFavoritos deve ser usado dentro de um ProvedorFavoritos");
  return contexto;
}
