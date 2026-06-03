import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  if (pathname.startsWith("/admin")) {
    if (!session) {
      return NextResponse.redirect(new URL("/account/login", req.url));
    }
    if (session.user.role !== "ADMIN" && session.user.role !== "MANAGER") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (
      pathname.startsWith("/admin/settings") &&
      session.user.role !== "ADMIN"
    ) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
  }

  const isPublicAccount =
    pathname === "/account/login" ||
    pathname === "/account/register" ||
    pathname === "/account/favorites";

  if (pathname.startsWith("/account") && !isPublicAccount) {
    if (!session) {
      return NextResponse.redirect(new URL("/account/login", req.url));
    }
  }
});

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
