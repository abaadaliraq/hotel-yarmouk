import { NextResponse, type NextRequest } from "next/server";
import { bookingPath } from "@/config/booking";
import { legalPages } from "@/config/legalPages";
import { legacyEventsPath, meetingsPath, navigation } from "@/config/navigation";
import { messages } from "@/i18n";
import { defaultLanguage, isLanguage, languageCookie, languages, localizedPath, type Language } from "@/i18n/routing";

const knownPaths = new Set<string>([bookingPath, ...[...navigation, ...legalPages].map(({ path }) => path)]);

function missingPage(language: Language) {
  // Respond before Next.js starts streaming a layout for an unknown route.
  return new NextResponse(messages[language].notFound, {
    status: 404,
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": languages[language].tag,
    },
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, prefix, section] = pathname.split("/");
  if (isLanguage(prefix)) {
    if (pathname === localizedPath(prefix, legacyEventsPath)) {
      const destination = request.nextUrl.clone();
      destination.pathname = localizedPath(prefix, meetingsPath);
      return NextResponse.redirect(destination, 308);
    }
    if (section && !knownPaths.has(`/${section}`)) {
      return missingPage(prefix);
    }
    return;
  }
  const preferred = request.cookies.get(languageCookie)?.value ?? "";
  const language = isLanguage(preferred) ? preferred : defaultLanguage;
  if (pathname !== legacyEventsPath && !knownPaths.has(pathname)) return missingPage(language);

  const destination = request.nextUrl.clone();
  destination.pathname = localizedPath(language, pathname === legacyEventsPath ? meetingsPath : pathname);
  const response = NextResponse.redirect(destination);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next|api/|images/|.*\\.).*)"],
};
