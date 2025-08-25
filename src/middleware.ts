import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { ADMIN_ID } from "./constants/roleList";

// ミドルウェアの適用範囲を指定
export const config = {
  matcher: ["/dashboard/:path*", "/login"], // 適用するルート
};

export const adminPaths = [
  "/dashboard/members",
  "/dashboard/privacy",
  "/dashboard/quality",
  "/dashboard/security",
  "/dashboard/recruitment",
  "/dashboard/business",
];

export async function middleware(request: NextRequest) {
  const url = request.nextUrl; // リクエストURLを取得
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  }); // JWTトークンを取得

  console.log("ミドルウェア実行中:", url.pathname, "トークン:", token);

  const isLoggedIn = Boolean(token);
  const userRole = token?.role;

  // 未ログインの場合、ダッシュボードへのアクセスをログインページへリダイレクト
  if (url.pathname.startsWith("/dashboard") && !isLoggedIn) {
    console.log("未ログイン。リダイレクト中: /login");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // ログイン済みの場合、ログインページへのアクセスをダッシュボードへリダイレクト
  if (url.pathname.startsWith("/login") && isLoggedIn) {
    console.log("ログイン済み。リダイレクト中: /dashboard");
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isLoggedIn && adminPaths.some((path) => url.pathname.startsWith(path))) {
    // 一般ユーザーの場合、ダッシュボードにリダイレクト
    if (userRole !== ADMIN_ID) {
      console.log("権限なし。リダイレクト中: /dashboard");
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // 通常のリクエストはそのまま続行
  return NextResponse.next();
}
