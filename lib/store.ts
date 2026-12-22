import "server-only";

// Liste d'attente dans Upstash Redis, via son API REST (pas de dépendance).
// Vercel remplit KV_REST_API_* ou UPSTASH_REDIS_REST_* quand on branche la base.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const KEY = "liste-attente";

export const storeReady = () => Boolean(URL_ && TOKEN);

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const res = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const j = (await res.json()) as { result?: unknown; error?: string };
  if (j.error) throw new Error(j.error);
  return j.result;
}

export type Inscription = { email: string; offre: string; objectif: string; le: string };

/** Ajoute ou met à jour une inscription (une par e-mail). Garde la première date et l'objectif déjà donné. Renvoie true si elle est nouvelle. */
export async function saveInscription(i: Inscription): Promise<boolean> {
  const prev = (await redis(["HGET", KEY, i.email])) as string | null;
  const p = prev ? (JSON.parse(prev) as Inscription) : null;
  const row: Inscription = p ? { ...i, objectif: i.objectif || p.objectif, le: p.le } : i;
  await redis(["HSET", KEY, i.email, JSON.stringify(row)]);
  return !p;
}

export async function listInscriptions(): Promise<Inscription[]> {
  const r = (await redis(["HVALS", KEY])) as string[] | null;
  return (r ?? []).map((x) => JSON.parse(x) as Inscription).sort((a, b) => a.le.localeCompare(b.le));
}

/** Limite simple : 5 inscriptions par adresse IP et par heure. */
export async function rateLimited(ip: string): Promise<boolean> {
  const k = `rl:${ip}:${new Date().toISOString().slice(0, 13)}`;
  const n = Number(await redis(["INCR", k]));
  if (n === 1) await redis(["EXPIRE", k, 3600]);
  return n > 5;
}
