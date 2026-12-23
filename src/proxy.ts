import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";
import type { Role } from "@/features/auth/auth.types";
import { dashboardHome, safeRedirect } from "@/features/auth/redirects";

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

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const role = await readRole(request);

  if (pathname === "/login" || pathname === "/register") {
    if (!role) return NextResponse.next();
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

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
