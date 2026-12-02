import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { LOCAL_DEMO_COOKIE, isLocalDemoAuthEnabled } from "./lib/localAuth";

const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhook(.*)",
  "/api/uploadthing(.*)",
  "/api/local-auth(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  if (
    isLocalDemoAuthEnabled() &&
    request.cookies.get(LOCAL_DEMO_COOKIE)?.value
  ) {
    return;
  }
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
