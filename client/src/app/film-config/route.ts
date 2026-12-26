export const dynamic = "force-dynamic";

export function GET() {
  const e = process.env;
  return Response.json({
    service_id: e.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
    template_id: e.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
    user_id: e.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
    to_email: e.NEXT_PUBLIC_EMAILJS_TO_EMAIL ?? "",
  }, { headers: { "Cache-Control": "no-store" } });
}
