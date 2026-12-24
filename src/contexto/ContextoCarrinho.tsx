"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ItemCarrinho, Produto } from "@/tipos";

const CHAVE_ARMAZENAMENTO = "martinrs:carrinho";

type TipoContextoCarrinho = {
  itens: ItemCarrinho[];
  adicionarAoCarrinho: (produto: Produto) => void;
  removerDoCarrinho: (id: string) => void;
  atualizarQuantidade: (id: string, quantidade: number) => void;
  limparCarrinho: () => void;
  total: number;
  quantidadeTotal: number;
  carregado: boolean;
};

const ContextoCarrinho = createContext<TipoContextoCarrinho | undefined>(undefined);

export function ProvedorCarrinho({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(CHAVE_ARMAZENAMENTO);
      if (salvo) setItens(JSON.parse(salvo));
    } catch {
      // segue com carrinho vazio
    } finally {
      setCarregado(true);
    }
  }, []);

  useEffect(() => {
    if (!carregado) return;
    window.localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(itens));
  }, [itens, carregado]);

  const adicionarAoCarrinho = (produto: Produto) => {
    if (!produto.emEstoque) return;
    setItens((itensAnteriores) => {
      const itemExistente = itensAnteriores.find((item) => item.id === produto.id);
      if (itemExistente) {
        return itensAnteriores.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      return [...itensAnteriores, { id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1, imagem: produto.imagemPrincipal }];
    });
  };

  const removerDoCarrinho = (id: string) => {
    setItens((itensAnteriores) => itensAnteriores.filter((item) => item.id !== id));
  };

  const atualizarQuantidade = (id: string, quantidade: number) => {
    if (quantidade <= 0) {
      removerDoCarrinho(id);
      return;
    }
    setItens((itensAnteriores) => itensAnteriores.map((item) => (item.id === id ? { ...item, quantidade } : item)));
  };

  const limparCarrinho = () => setItens([]);

  const total = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
  const quantidadeTotal = itens.reduce((acc, item) => acc + item.quantidade, 0);

  return (
    <ContextoCarrinho.Provider
      value={{ itens, adicionarAoCarrinho, removerDoCarrinho, atualizarQuantidade, limparCarrinho, total, quantidadeTotal, carregado }}
    >
      {children}
    </ContextoCarrinho.Provider>
  );
}

export function usarCarrinho() {
  const contexto = useContext(ContextoCarrinho);
  if (!contexto) throw new Error("usarCarrinho deve ser usado dentro de um ProvedorCarrinho");
  return contexto;
}
