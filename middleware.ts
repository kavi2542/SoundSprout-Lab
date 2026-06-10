import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token as any
    const pathname = req.nextUrl.pathname

    // Admin routes — ADMIN เท่านั้น
    if (pathname.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url))
    }

    // User routes — ต้อง APPROVED
    const userRoutes = ["/dashboard", "/research", "/community", "/profile"]
    const isUserRoute = userRoutes.some((r) => pathname.startsWith(r))

    if (isUserRoute && token?.status === "PENDING") {
      return NextResponse.redirect(new URL("/pending", req.url))
    }

    if (isUserRoute && token?.status === "REJECTED") {
      return NextResponse.redirect(new URL("/rejected", req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
)

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/research/:path*",
    "/community/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
}