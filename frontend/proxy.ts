import { NextRequest, NextResponse } from "next/server";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

type CurrentUser = {
  role: "admin" | "user";
};

const cookieHeader = (accessToken?: string, refreshToken?: string) =>
  [
    accessToken ? `access_token=${accessToken}` : "",
    refreshToken ? `refresh_token=${refreshToken}` : "",
  ]
    .filter(Boolean)
    .join("; ");

const cookieValue = (setCookieHeaders: string[], name: string) => {
  const prefix = `${name}=`;
  const header = setCookieHeaders.find((item) => item.startsWith(prefix));
  return header?.split(";")[0]?.slice(prefix.length);
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isUserRoute = pathname.startsWith("/user");
  const isProtectedRoute = isAdminRoute || isUserRoute;
  const isAuthPage = pathname === "/auth/signin" || pathname === "/auth/signup";
  const isHomePage = pathname === "/";
  let accessToken = request.cookies.get("access_token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;
  let setCookieHeaders: string[] = [];

  const redirectToSignIn = () => {
    const redirect = NextResponse.redirect(new URL("/auth/signin", request.url));
    redirect.cookies.delete("access_token");
    redirect.cookies.delete("refresh_token");
    return redirect;
  };

  const withRefreshedCookies = (response: NextResponse) => {
    for (const setCookieHeader of setCookieHeaders) {
      response.headers.append("set-cookie", setCookieHeader);
    }
    return response;
  };

  if (!accessToken && !refreshToken) {
    return isProtectedRoute ? redirectToSignIn() : NextResponse.next();
  }

  if (!backendUrl) {
    console.error("NEXT_PUBLIC_BACKEND_URL no está configurada");
    return isProtectedRoute ? redirectToSignIn() : NextResponse.next();
  }

  let profileResponse: Response;
  try {
    profileResponse = accessToken
      ? await fetch(`${backendUrl}/auth/me`, {
          headers: { cookie: cookieHeader(accessToken, refreshToken) },
          cache: "no-store",
        })
      : new Response(null, { status: 401 });

    if (!profileResponse.ok && refreshToken) {
      const refreshResponse = await fetch(`${backendUrl}/auth/refresh`, {
        method: "POST",
        headers: { cookie: cookieHeader(undefined, refreshToken) },
        cache: "no-store",
      });

      if (!refreshResponse.ok) {
        return isProtectedRoute ? redirectToSignIn() : NextResponse.next();
      }

      setCookieHeaders = refreshResponse.headers.getSetCookie();
      accessToken = cookieValue(setCookieHeaders, "access_token");
      profileResponse = await fetch(`${backendUrl}/auth/me`, {
        headers: { cookie: cookieHeader(accessToken, refreshToken) },
        cache: "no-store",
      });
    }
  } catch (error) {
    console.error("No se pudo verificar la sesión con el backend", error);
    return isProtectedRoute ? redirectToSignIn() : NextResponse.next();
  }

  if (!profileResponse.ok) {
    if (isProtectedRoute) {
      return redirectToSignIn();
    }
    return NextResponse.next();
  }

  const user = (await profileResponse.json()) as CurrentUser;
  const dashboard = user.role === "admin" ? "/admin" : "/user";

  if (isHomePage || isAuthPage) {
    return withRefreshedCookies(
      NextResponse.redirect(new URL(dashboard, request.url)),
    );
  }

  if (isAdminRoute && user.role !== "admin") {
    return withRefreshedCookies(NextResponse.redirect(new URL("/user", request.url)));
  }

  if (isUserRoute && user.role !== "user") {
    return withRefreshedCookies(
      NextResponse.redirect(new URL("/admin", request.url)),
    );
  }

  return withRefreshedCookies(NextResponse.next());
}

export const config = {
  matcher: ["/", "/admin/:path*", "/user/:path*", "/auth/signin", "/auth/signup"],
};
