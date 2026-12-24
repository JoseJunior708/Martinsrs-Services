import { EsqueletoGrade } from "@/componentes/Esqueleto";

export default function CarregamentoProduto() {
  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <div className="h-[68px] bg-white/80" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="brilho mb-6 h-4 w-56 rounded-full bg-[#eae6dd]" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="brilho aspect-[4/5] w-full rounded-[2rem] bg-[#eae6dd]" />
          <div className="space-y-4">
            <div className="brilho h-7 w-36 rounded-full bg-[#eae6dd]" />
            <div className="brilho h-11 w-4/5 rounded-full bg-[#eae6dd]" />
            <div className="brilho h-4 w-full rounded-full bg-[#eae6dd]" />
            <div className="brilho h-4 w-2/3 rounded-full bg-[#eae6dd]" />
            <div className="brilho h-44 w-full rounded-[1.75rem] bg-[#eae6dd]" />
            <EsqueletoGrade quantidade={1} colunas="grid grid-cols-1 gap-3 sm:grid-cols-3" />
          </div>
        </div>
      </div>
    </main>
  );
}
