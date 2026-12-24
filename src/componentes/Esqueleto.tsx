export function EsqueletoProduto() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-sm">
      <div className="brilho aspect-[4/5] w-full bg-[#eae6dd]" />
      <div className="space-y-2.5 p-4">
        <div className="brilho h-3 w-20 rounded-full bg-[#eae6dd]" />
        <div className="brilho h-4 w-4/5 rounded-full bg-[#eae6dd]" />
        <div className="brilho h-5 w-28 rounded-full bg-[#eae6dd]" />
        <div className="brilho mt-3 h-11 w-full rounded-xl bg-[#eae6dd]" />
      </div>
    </div>
  );
}

export function EsqueletoGrade({ quantidade = 8, colunas = "" }: { quantidade?: number; colunas?: string }) {
  return (
    <div className={colunas || "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}>
      {Array.from({ length: quantidade }).map((_, indice) => (
        <EsqueletoProduto key={indice} />
      ))}
    </div>
  );
}

export function EsqueletoPaginaLista() {
  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <div className="h-[68px] bg-white/80" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="brilho mb-3 h-4 w-32 rounded-full bg-[#eae6dd]" />
        <div className="brilho mb-8 h-9 w-72 max-w-full rounded-full bg-[#eae6dd]" />
        <EsqueletoGrade quantidade={8} />
      </div>
    </main>
  );
}
