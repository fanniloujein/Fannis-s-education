import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const role = (req.nextauth.token as any)?.role;

    const roleForSection: Record<string, string> = {
      "/dashboard/parent": "PARENT",
      "/dashboard/teacher": "TEACHER",
      "/dashboard/admin": "ADMIN",
      "/dashboard/student": "STUDENT"
    };

    for (const [section, requiredRole] of Object.entries(roleForSection)) {
      if (pathname.startsWith(section) && role !== requiredRole) {
        return NextResponse.redirect(new URL("/dashboard/redirect", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    },
    pages: { signIn: "/login" }
  }
);

export const config = {
  matcher: ["/dashboard/:path*"]
};
