// Frontend-only project — no database, no backend services.
// This route only exists for the Next.js compatibility shim used by
// the platform's type generation step. The shipped app is the Vite
// SPA in /src, which serves a static /api/health file from /public.

export const dynamic = "force-static";

export async function GET() {
  return Response.json({ status: "ok", service: "Maree", mode: "frontend-only" });
}
