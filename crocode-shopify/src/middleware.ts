import { NextResponse, type NextRequest } from "next/server";

// These are the current Polish project slugs and their canonical English
// counterparts. Most slugs are the same, but keeping the full mapping avoids
// redirecting a legacy URL to a non-existent English page when a slug changes.
const projectSlugRedirects: Record<string, string> = {
  allbuy: "allbuy",
  arcus: "arcus",
  bannerprinting: "bannerprinting",
  bearbricks: "bearbricks",
  christinasblomster: "christinasblomster",
  coffeeface: "coffeeface",
  "dansk-design-lagersalg": "dansk-design-lagersalg",
  "drink-tmrw": "drink-tmrw",
  hvisk: "hvisk",
  inwohn: "inwohn",
  kleanse: "kleanse",
  "laidback-london": "laidback-london",
  "lost-boys-archives": "lost-boys",
  newrock: "newrock",
  nnoor: "nnoor",
  parfumsdemarly: "parfumsdemarly",
  relaxe: "relaxe",
  "second-chancy": "second-chancy",
  sho: "sho",
  sienahome: "sienahome",
  "simply-nootropics": "simply-nootropics",
  spokex: "spokex-custom-shopify-store-for-premium-cycling-gear",
  ttswtrs: "ttswtrs",
  urbansignprint: "urbansignprint",
  valsenyc: "valsenyc",
  vitachipus: "vitachipus",
  zoofs: "zoofs",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sourceSlug = pathname
    .replace(/^\/(?:nasze-realizacje|our-work)\//, "")
    .replace(/\/$/, "")
    .toLowerCase();
  const destinationSlug = projectSlugRedirects[sourceSlug];

  const canonicalPath = destinationSlug ? `/our-work/${destinationSlug}` : null;
  if (!canonicalPath || pathname === canonicalPath) {
    return NextResponse.next();
  }

  const destination = new URL(canonicalPath, request.url);
  destination.search = request.nextUrl.search;
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/nasze-realizacje/:path+", "/our-work/:path+"],
};
