import Link from "next/link";
import { MapPin, MessageCircle, Store } from "lucide-react";
import { CATEGORIAS_DEMO } from "@/lib/catalogo-demo";
import { NUMERO_WHATSAPP } from "@/lib/config";

export default function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-[#04110b] text-white/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.8fr_0.9fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="Martinrs Services — início">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-300 text-[#07140e]">
                <Store size={19} strokeWidth={2.3} />
              </span>
              <span className="text-xl font-black tracking-tight text-white">
                Martinrs <span className="font-bold text-emerald-300">Services</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/50">
              A loja que reúne tudo num só lugar: casa, moda, tecnologia, construção, viaturas e muito mais,
              com encomendas simples pelo WhatsApp.
            </p>
            <p className="mt-3 max-w-sm text-[13px] leading-6 text-white/45">
              Os nossos produtos são importados da África do Sul para Moçambique. O levantamento é feito na
              Junta ou combinado contigo pelo WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["M-Pesa", "e-Mola", "Transferência", "Numerário"].map((meio) => (
                <span key={meio} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-bold text-white/65">
                  {meio}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-emerald-300">Departamentos</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
              {CATEGORIAS_DEMO.map((categoria) => (
                <li key={categoria.id}>
                  <Link href={`/categoria/${categoria.id}`} className="transition hover:text-white">
                    {categoria.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-emerald-300">Navegar</p>
            <ul className="mt-4 space-y-2 text-[13px]">
              <li><Link href="/" className="transition hover:text-white">Início</Link></li>
              <li><Link href="/catalogo" className="transition hover:text-white">Catálogo fotográfico</Link></li>
              <li><Link href="/busca" className="transition hover:text-white">Pesquisar produtos</Link></li>
              <li><Link href="/conta" className="transition hover:text-white">Minha conta</Link></li>
              <li><Link href="/conta/pedidos" className="transition hover:text-white">Meus pedidos</Link></li>
              <li><Link href="/conta/favoritos" className="transition hover:text-white">Favoritos</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-emerald-300">Contactos</p>
            <ul className="mt-4 space-y-3 text-[13px]">
              <li>
                <a
                  href={`https://wa.me/${NUMERO_WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle size={15} />
                  Falar no WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-amber-300" />
                Maputo · Moçambique
              </li>
              <li className="text-xs leading-5 text-white/40">Atendimento todos os dias, das 8h às 20h.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© {ano} Martinrs Services. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="/politica-privacidade" className="transition hover:text-white">Política de privacidade</Link>
            <Link href="/termos-de-uso" className="transition hover:text-white">Termos de uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
