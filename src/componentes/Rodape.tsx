import Link from "next/link";

export default function Rodape() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Martinrs Services</p>
        <div className="flex gap-6">
          <Link href="/politica-privacidade" className="hover:text-gray-900">Política de privacidade</Link>
          <Link href="/termos-de-uso" className="hover:text-gray-900">Termos de uso</Link>
        </div>
      </div>
    </footer>
  );
}
