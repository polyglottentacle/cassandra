// Verifica dei pagamenti di Cassandra con Stripe: funzione Supabase, NON ancora pubblicata.
// La pagina chiede «questo acquisto è pagato?» e riceve soltanto {ok:true} o {ok:false}.
// Segreti da salvare in Supabase (mai nel sito): STRIPE_CHIAVE (chiave limitata, sola lettura di Checkout Sessions), STRIPE_LINK (plink_...).
const SITO = "https://polyglottentacle.github.io";

export async function verifica(
  richiesta: Request,
  segreti: { chiave?: string; link?: string },
  chiama: typeof fetch = fetch,
): Promise<Response> {
  const testate = { "Access-Control-Allow-Origin": SITO, "Cache-Control": "no-store", "Content-Type": "application/json", "Vary": "Origin" };
  const rispondi = (ok: boolean, stato = 200) => new Response(JSON.stringify({ ok }), { status: stato, headers: testate });
  if (richiesta.method === "OPTIONS") return new Response(null, { status: 204, headers: testate });
  if (richiesta.method !== "GET") return rispondi(false, 405);
  const id = new URL(richiesta.url).searchParams.get("s") ?? "";
  // L'id finisce in un indirizzo: si accetta solo la forma di Stripe.
  if (!/^cs_(live|test)_[A-Za-z0-9]{10,180}$/.test(id)) return rispondi(false, 400);
  if (!segreti.chiave || !segreti.link) return rispondi(false, 503);
  try {
    const r = await chiama(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
      headers: { Authorization: `Bearer ${segreti.chiave}` },
      signal: AbortSignal.timeout(8000),
    });
    if (r.status === 404) return rispondi(false);
    if (!r.ok) return rispondi(false, 502);
    const c = await r.json();
    // «complete» non basta: alcuni metodi incassano dopo. Conta «paid», e solo dal nostro link.
    return rispondi(c.status === "complete" && c.payment_status === "paid" && c.payment_link === segreti.link);
  } catch {
    return rispondi(false, 502);
  }
}

const deno = (globalThis as any).Deno;
if (deno) deno.serve((r: Request) => verifica(r, { chiave: deno.env.get("STRIPE_CHIAVE"), link: deno.env.get("STRIPE_LINK") }));
