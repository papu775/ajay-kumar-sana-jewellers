import { NextRequest } from "next/server";

import {
  redirectWithCookies,
  updateSession,
} from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    if (user) {
      return redirectWithCookies(request, response, "/admin/products");
    }

    return response;
  }

  if (!user) {
    return redirectWithCookies(request, response, "/admin/login");
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
