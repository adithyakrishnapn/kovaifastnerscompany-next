import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // This is a basic middleware - actual auth checking happens on the client side
  // For production, you might want to verify tokens server-side
  
  const adminRoutes = ["/admin", "/admin/products", "/admin/enquiries", "/admin/gallery"];
  const isAdminRoute = adminRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // Allow access to admin routes - actual auth is checked in the page components
  if (isAdminRoute) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
