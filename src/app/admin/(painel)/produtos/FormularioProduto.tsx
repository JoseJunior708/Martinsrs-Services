"use client";
import { useState } from "react";
import Image from "next/image";
import { Categoria, Produto } from "@/tipos";

export default function FormularioProduto({
  categorias,
  produto,
  acao,
}: {
  categorias: Categoria[];
  produto?: Produto;
  acao: (formData: FormData) => void;
}) {
  const [previaImagem, setPreviaImagem] = useState<string | null>(produto?.imagemPrincipal ?? null);

  const principais = categorias.filter((c) => !c.categoriaPaiId);
  const comPai = (paiId: string) => categorias.filter((c) => c.categoriaPaiId === paiId);

  return (
    <form action={acao} className="bg-white rounded-2xl border border-gray-100 p-6 max-w-2xl space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nome do produto</label>
        <input name="nome" required defaultValue={produto?.nome} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preço (MT)</label>
          <input name="preco" type="number" step="0.01" min="0" required defaultValue={produto?.preco} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
          <select name="categoriaId" defaultValue={produto?.categoriaId ?? ""} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Sem categoria</option>
            {principais.map((principal) => (
              <optgroup key={principal.id} label={principal.titulo}>
                <option value={principal.id}>{principal.titulo} (geral)</option>
                {comPai(principal.id).map((sub) => <option key={sub.id} value={sub.id}>{sub.titulo}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
        <textarea name="descricao" rows={3} defaultValue={produto?.descricao} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Foto do produto {produto && "(deixa em branco para manter a atual)"}</label>
        <input name="imagem" type="file" accept="image/*" onChange={(e) => { const a = e.target.files?.[0]; if (a) setPreviaImagem(URL.createObjectURL(a)); }} className="w-full text-sm text-gray-600" />
        {previaImagem && (
          <div className="relative w-24 h-24 mt-3 rounded-lg overflow-hidden bg-gray-100">
            <Image src={previaImagem} alt="Pré-visualização" fill sizes="96px" className="object-cover" />
          </div>
        )}
      </div>

      <label className="flex items-center gap-2">
        <input name="emEstoque" type="checkbox" defaultChecked={produto?.emEstoque ?? true} className="w-4 h-4" />
        <span className="text-sm font-medium text-gray-700">Em estoque</span>
      </label>

      <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors">
        {produto ? "Guardar alterações" : "Cadastrar produto"}
      </button>
    </form>
  );
}
