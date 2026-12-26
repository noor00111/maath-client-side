import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";
import type { Role } from "@/features/auth/auth.types";
import { dashboardHome, safeRedirect } from "@/features/auth/redirects";
import { isLang, LANG_COOKIE, type Lang } from "@/i18n/config";

function isRole(value: unknown): value is Role {
  return typeof value === "string" && value in dashboardHome;
}

async function readRole(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    return isRole(payload.role) ? payload.role : null;
  } catch {
    return null;
  }
}

function readLang(request: NextRequest): Lang {
  const saved = request.cookies.get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;
  return request.headers.get("accept-language")?.toLowerCase().startsWith("bn") ? "bn" : "en";
}

function showInLanguage(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${readLang(request)}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  if (!isAuthPage && !isDashboard) return showInLanguage(request);

  const role = await readRole(request);

  if (isAuthPage) {
    if (!role) return showInLanguage(request);
    const target = safeRedirect(searchParams.get("redirect")) ?? dashboardHome[role];
    return NextResponse.redirect(new URL(target, request.url));
  }

  if (!role) {
    const login = new URL("/login", request.url);
    login.searchParams.set("redirect", pathname + search);
    return NextResponse.redirect(login);
  }

  const home = dashboardHome[role];
  if (pathname !== home && !pathname.startsWith(`${home}/`)) {
    return NextResponse.redirect(new URL(home, request.url));
  }

  return showInLanguage(request);
}

export const config = {
  matcher: ["/((?!api/|_next/|images/|favicon.ico).*)"],
};
