import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// /contact?help=embedded used to open the removed Embedded offer.
// Next.js config redirects keep the original query, so this drops it.
export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.get("help") !== "embedded") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/book";
  url.search = "";
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: "/contact",
};
