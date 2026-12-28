import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  GPC_COOKIE,
  REGION_COOKIE,
  REGION_OVERRIDE_COOKIE,
  REGION_QUERY_PARAM,
  allowsRegionOverride,
  parseRegionOverride,
  regionFromCountry,
  type PrivacyRegion,
} from "@/lib/privacy-region";

const REGION_COOKIE_MAX_AGE = 60 * 60 * 24;

function cookieBase(request: NextRequest) {
  return {
    path: "/",
    sameSite: "lax" as const,
    httpOnly: false,
    secure: request.nextUrl.protocol === "https:",
  };
}

function resolveRegion(request: NextRequest): {
  region: PrivacyRegion;
  override: PrivacyRegion | null;
} {
  const allowOverride = allowsRegionOverride(process.env.VERCEL_ENV);
  const queryOverride = allowOverride
    ? parseRegionOverride(request.nextUrl.searchParams.get(REGION_QUERY_PARAM))
    : null;
  const cookieOverride = allowOverride
    ? parseRegionOverride(request.cookies.get(REGION_OVERRIDE_COOKIE)?.value)
    : null;
  const override = queryOverride ?? cookieOverride;
  if (override) return { region: override, override };

  const country = request.headers.get("x-vercel-ip-country");
  return { region: regionFromCountry(country), override: null };
}

function applyPrivacyCookies(request: NextRequest, response: NextResponse) {
  const { region, override } = resolveRegion(request);
  const base = cookieBase(request);

  response.cookies.set(REGION_COOKIE, region, {
    ...base,
    maxAge: REGION_COOKIE_MAX_AGE,
  });
  response.headers.set("x-jgr-region", region);

  if (override) {
    response.cookies.set(REGION_OVERRIDE_COOKIE, override === "eu" ? "eu" : "us", {
      ...base,
      maxAge: REGION_COOKIE_MAX_AGE,
    });
  }

  if (request.headers.get("sec-gpc") === "1") {
    response.cookies.set(GPC_COOKIE, "1", {
      ...base,
      maxAge: REGION_COOKIE_MAX_AGE,
    });
  } else if (request.cookies.get(GPC_COOKIE)?.value === "1") {
    response.cookies.set(GPC_COOKIE, "", { ...base, maxAge: 0 });
  }

  return response;
}

// /contact?help=embedded used to open the removed Embedded offer.
// Next.js config redirects keep the original query, so this drops it.
export function proxy(request: NextRequest) {
  if (
    request.nextUrl.pathname === "/contact" &&
    request.nextUrl.searchParams.get("help") === "embedded"
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/book";
    url.search = "";
    return applyPrivacyCookies(request, NextResponse.redirect(url, 301));
  }

  return applyPrivacyCookies(request, NextResponse.next());
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|pdf|ico|txt|xml)$).*)",
  ],
};
