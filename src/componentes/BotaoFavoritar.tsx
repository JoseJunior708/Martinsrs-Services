"use client";

import { useEffect, useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { criarClienteNavegador } from "@/lib/supabase/client";

export default function BotaoFavoritar({ produtoId }: { produtoId: string }) {
  const [favoritado, setFavoritado] = useState(false);
  const [logado, setLogado] = useState<boolean | null>(null);
  const [, iniciarTransicao] = useTransition();
  const router = useRouter();
  const supabase = criarClienteNavegador();

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setLogado(!!user);
      if (!user) return;
      const { data } = await supabase.from("favoritos").select("produto_id").eq("cliente_id", user.id).eq("produto_id", produtoId).maybeSingle();
      setFavoritado(!!data);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [produtoId]);

  const aoClicar = async () => {
    if (!logado) {
      router.push("/conta/entrar");
      return;
    }
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    iniciarTransicao(async () => {
      if (favoritado) {
        await supabase.from("favoritos").delete().eq("cliente_id", user.id).eq("produto_id", produtoId);
        setFavoritado(false);
      } else {
        await supabase.from("favoritos").insert({ cliente_id: user.id, produto_id: produtoId });
        setFavoritado(true);
      }
    });
  };

  return (
    <button onClick={aoClicar} className="p-3 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors" aria-label="Favoritar">
      <Heart size={20} className={favoritado ? "fill-red-500 text-red-500" : "text-gray-400"} />
    </button>
  );
}
