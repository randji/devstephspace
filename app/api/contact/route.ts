import { contactConfiguration, createContactService } from "@/lib/contact/server.mjs";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
let service: ReturnType<typeof createContactService> | undefined;
export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  try {
    const config = contactConfiguration();
    if (config.mode === "disabled")
      return Response.json(
        { code: "disabled", message: "L’envoi en ligne n’est pas activé." },
        { status: 503, headers },
      );
    if (!request.headers.get("content-type")?.startsWith("application/json"))
      return Response.json({ message: "Format non pris en charge." }, { status: 415, headers });
    if (Number(request.headers.get("content-length")) > 16384)
      return Response.json({ message: "Demande trop volumineuse." }, { status: 413, headers });
    const reader = request.body?.getReader();
    let text = "",
      bytes = 0;
    if (reader) {
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > 16384) {
          await reader.cancel();
          return Response.json({ message: "Demande trop volumineuse." }, { status: 413, headers });
        }
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
    }
    let raw;
    try {
      raw = JSON.parse(text);
    } catch {
      return Response.json({ message: "Demande invalide." }, { status: 400, headers });
    }
    service ??= createContactService({ config });
    const ip =
      (process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") : request.headers.get("x-forwarded-for"))
        ?.split(",")[0]
        .trim() || "local";
    const result = await service({ raw, origin: request.headers.get("origin"), ip, bytes });
    return Response.json(result.body, {
      status: result.status,
      headers: { ...headers, ...(result.status === 429 ? { "Retry-After": "900" } : {}) },
    });
  } catch {
    return Response.json(
      { code: "configuration", message: "Service de contact indisponible. Utilisez la préparation du message." },
      { status: 503, headers },
    );
  }
}
