import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesParaDefinir) {
          cookiesParaDefinir.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesParaDefinir.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const caminho = request.nextUrl.pathname;

  const ehRotaAdmin = caminho.startsWith("/admin");
  const ehLoginAdmin = caminho === "/admin/login";
  const ehRotaConta = caminho.startsWith("/conta");
  const ehAuthConta = caminho === "/conta/entrar" || caminho === "/conta/criar";

  if (ehRotaAdmin && !ehLoginAdmin && !user) {
    const url = request.nextUrl.clone(); url.pathname = "/admin/login"; return NextResponse.redirect(url);
  }
  if (ehLoginAdmin && user) {
    const url = request.nextUrl.clone(); url.pathname = "/admin"; return NextResponse.redirect(url);
  }
  if (ehRotaConta && !ehAuthConta && !user) {
    const url = request.nextUrl.clone(); url.pathname = "/conta/entrar"; return NextResponse.redirect(url);
  }
  if (ehAuthConta && user) {
    const url = request.nextUrl.clone(); url.pathname = "/conta"; return NextResponse.redirect(url);
  }

  return response;
}

export const config = { matcher: ["/admin/:path*", "/conta/:path*"] };
