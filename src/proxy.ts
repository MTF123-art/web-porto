import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LANGS, type Lang } from "./data/portfolio";

const DEFAULT_LANG: Lang = "en";
const LANG_COOKIE = "muqtafi-lang";

function detectLang(request: NextRequest): Lang {
  const cookieLang = request.cookies.get(LANG_COOKIE)?.value;
  if (cookieLang && (LANGS as string[]).includes(cookieLang)) {
    return cookieLang as Lang;
  }
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  return /(^|[,;\s])id(\b|-|,|;)/i.test(acceptLanguage) ? "id" : DEFAULT_LANG;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LANGS.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) return NextResponse.next();

  const locale = detectLang(request);
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Only the root path needs locale detection/redirect. Locale-prefixed paths
  // (/en, /id) and everything else (assets, sitemap, unknown paths -> 404)
  // are handled by the router directly, without a redirect chain.
  matcher: ["/"],
};
