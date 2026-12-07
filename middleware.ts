import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { isPublicMode, isPublicModeBlocked } from "@/lib/site-mode";

export function middleware(request: NextRequest) {
  // Public-site-only deployment (Phase 1): no Supabase, app areas bounce to Home.
  if (isPublicMode()) {
    if (isPublicModeBlocked(request.nextUrl.pathname)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  // Everything except static assets, images and the cron route.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/cron|.*\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
