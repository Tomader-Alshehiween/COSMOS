export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export async function GET(req: Request) {
  try {
    const u = new URL(req.url);
    const target = u.searchParams.get("url");
    if (!target) return new Response("Missing ?url", { status: 400 });

    const range = req.headers.get("range") || undefined;

    const upstream = await fetch(target, {
      method: "GET",
      cache: "no-store",
      redirect: "follow",
      headers: {
        ...(range ? { Range: range } : {}),
        Accept: "application/pdf",
        Referer: "https://pmc.ncbi.nlm.nih.gov/",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
      },
    });

    if (!upstream.ok && upstream.status !== 206) {
      const text = await upstream.text().catch(() => "");
      return new Response(`Upstream error: ${upstream.status}\n${text}`, { status: 502 });
    }

    const headers = new Headers(upstream.headers);
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", 'inline; filename="paper.pdf"');
    headers.delete("X-Frame-Options");
    headers.delete("Content-Length"); // مهم
    headers.delete("content-length");

    return new Response(upstream.body, {
      status: upstream.status,
      headers,
    });
  } catch (e: any) {
    return new Response("Proxy error: " + (e?.message || String(e)), { status: 500 });
  }
}