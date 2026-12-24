import Link from "next/link";
import { Store } from "lucide-react";
import { sair } from "../acoes-auth";

const LINKS = [
  { href: "/admin", rotulo: "Produtos" },
  { href: "/admin/categorias", rotulo: "Categorias" },
  { href: "/admin/pedidos", rotulo: "Pedidos" },
  { href: "/admin/cupons", rotulo: "Cupons" },
  { href: "/admin/estatisticas", rotulo: "Estatísticas" },
  { href: "/admin/configuracoes", rotulo: "Configurações" },
];

export default function LayoutAdmin({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f6f5f1]">
      <header className="bg-[#04110b] text-white">
        <div className="mx-auto flex h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/admin" className="inline-flex items-center gap-2 font-black tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-300 text-[#07140e]">
              <Store size={17} />
            </span>
            <span>
              Martinrs <span className="text-emerald-300">Services</span>{" "}
              <span className="text-amber-300">Admin</span>
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-white/65">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">
                {link.rotulo}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-white/70 transition hover:text-white">
              Ver site
            </Link>
            <form action={sair}>
              <button type="submit" className="cursor-pointer rounded-full bg-white/10 px-3.5 py-1.5 font-bold text-white transition hover:bg-white/20">
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}
