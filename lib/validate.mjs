// Validation d'une inscription à la liste d'attente. Sans dépendance : testée avec node --test.
export const OFFRES = ["cockpit", "coaching"];
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,24}$/i;

/** @param {Record<string, unknown>} b */
export function validate(b) {
  const email = String(b.email ?? "").trim().toLowerCase();
  const offre = String(b.offre ?? "");
  const objectif = String(b.objectif ?? "").replace(/\s+/g, " ").trim().slice(0, 140);
  if (String(b.site ?? "").trim()) return { ok: false, spam: true, error: "Inscription refusée." };
  if (!email || email.length > 254 || !EMAIL.test(email)) return { ok: false, error: "Cette adresse e-mail n'est pas valide." };
  if (!OFFRES.includes(offre)) return { ok: false, error: "Choisis une offre." };
  if (b.consentement !== true && b.consentement !== "on") return { ok: false, error: "Coche la case de consentement pour t'inscrire." };
  return { ok: true, value: { email, offre, objectif } };
}
