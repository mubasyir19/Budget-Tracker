// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(request: NextRequest) {
//   const token = request.cookies.get("accessToken")?.value; // sesuaikan nama cookie JWT-mu

//   if (!token && request.nextUrl.pathname === "/") {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/"],
// };

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;

  // Jika tidak ada token dan bukan halaman login → redirect ke login
  if (!accessToken && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Jika token ada, verifikasi ke backend
  if (accessToken) {
    const verifyUrl = `${process.env.NEXT_PUBLIC_API_BUDGET}/auth/verify`;
    try {
      const response = await fetch(verifyUrl, {
        headers: {
          Cookie: `accessToken=${accessToken}`,
        },
      });

      if (!response.ok) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("expired", "true");
        return NextResponse.redirect(loginUrl);
      }

      const result = await response.json();
      if (result.code !== "SUCCESS") {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("expired", "true");
        return NextResponse.redirect(loginUrl);
      }
    } catch (error) {
      console.error("Middleware verify error:", error);
      const loginUrl = new URL("/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/transactions/:path*", "/profile"],
};
