import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const pathname = context.url.pathname;

  const protectedRoute =
    pathname === "/" || pathname.startsWith("/dashboard");

  const publicAuthRoute = pathname === "/login" || pathname === "/signup";

  const user = await context.session?.get("user");

  if (protectedRoute && !user) {
    return context.redirect("/login");
  }

  if (publicAuthRoute && user) {
    return context.redirect("/");
  }

  if (user) {
    context.locals.user = user;
  }

  return next();
});