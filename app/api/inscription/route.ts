import { NextResponse, type NextRequest } from "next/server";
import { validate } from "@/lib/validate.mjs";
import { listInscriptions, rateLimited, saveInscription, storeReady } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête illisible." }, { status: 400 });
  }
  const v = validate(body);
  if (!v.ok) return NextResponse.json({ ok: v.spam ?? false, error: v.spam ? undefined : v.error }, { status: v.spam ? 200 : 400 });
  if (!storeReady()) return NextResponse.json({ ok: false, error: "Les inscriptions ouvrent très bientôt. Reviens dans quelques jours." }, { status: 503 });
  try {
    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnue";
    if (await rateLimited(ip)) return NextResponse.json({ ok: false, error: "Trop d'essais. Réessaie dans une heure." }, { status: 429 });
    const nouveau = await saveInscription({ ...v.value!, le: new Date().toISOString() });
    return NextResponse.json({ ok: true, nouveau });
  } catch {
    return NextResponse.json({ ok: false, error: "L'inscription n'a pas pu être enregistrée. Réessaie dans un instant." }, { status: 502 });
  }
}

/** Export pour le propriétaire du site : Authorization: Bearer <ADMIN_TOKEN>. ?format=csv pour un tableur. */
export async function GET(req: NextRequest) {
  const token = process.env.ADMIN_TOKEN ?? "";
  const auth = req.headers.get("authorization") ?? "";
  if (token.length < 24 || auth !== `Bearer ${token}`) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!storeReady()) return NextResponse.json({ error: "Base non branchée." }, { status: 503 });
  const rows = await listInscriptions();
  if (req.nextUrl.searchParams.get("format") === "csv") {
    // Une cellule qui commence par = + - @ serait lue comme une formule par le tableur.
    const esc = (s: string) => `"${(/^[=+\-@\t\r]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`;
    const csv = ["email;offre;objectif;inscrit_le", ...rows.map((r) => [r.email, r.offre, r.objectif, r.le].map(esc).join(";"))].join("\n");
    return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="liste-attente.csv"' } });
  }
  return NextResponse.json({ total: rows.length, coaching: rows.filter((r) => r.offre === "coaching").length, inscriptions: rows });
}
