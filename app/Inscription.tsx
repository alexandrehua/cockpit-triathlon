"use client";
import { useState } from "react";

type Etat = { kind: "idle" | "envoi" | "ok" | "err"; msg?: string };

export function Inscription({ offreParDefaut = "cockpit" }: { offreParDefaut?: "cockpit" | "coaching" }) {
  const [etat, setEtat] = useState<Etat>({ kind: "idle" });
  const [offre, setOffre] = useState(offreParDefaut);

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setEtat({ kind: "envoi" });
    try {
      const r = await fetch("/api/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
          offre,
          objectif: fd.get("objectif"),
          consentement: fd.get("consentement") === "on",
          site: fd.get("site"),
        }),
      });
      const j = (await r.json()) as { ok: boolean; error?: string; nouveau?: boolean };
      if (j.ok) setEtat({ kind: "ok", msg: j.nouveau === false ? "Tu étais déjà inscrit : c'est noté, on te garde ta place." : "C'est noté. Tu fais partie des premiers servis." });
      else setEtat({ kind: "err", msg: j.error ?? "Inscription impossible." });
    } catch {
      setEtat({ kind: "err", msg: "Connexion impossible. Réessaie dans un instant." });
    }
  }

  if (etat.kind === "ok")
    return (
      <div className="form-ok" role="status">
        <b>Bienvenue à bord.</b>
        <span>{etat.msg}</span>
      </div>
    );

  return (
    <form className="form" onSubmit={envoyer} noValidate>
      <fieldset className="choix">
        <legend>Ce qui t&apos;intéresse</legend>
        <label className={offre === "cockpit" ? "on" : ""}>
          <input type="radio" name="offre" value="cockpit" checked={offre === "cockpit"} onChange={() => setOffre("cockpit")} />
          <b>Cockpit</b> <span>15 €/mois</span>
        </label>
        <label className={offre === "coaching" ? "on" : ""}>
          <input type="radio" name="offre" value="coaching" checked={offre === "coaching"} onChange={() => setOffre("coaching")} />
          <b>Coaching + cockpit</b> <span>79 €/mois</span>
        </label>
      </fieldset>
      <label className="champ">
        <span>Ton e-mail</span>
        <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="prenom@exemple.fr" />
      </label>
      <label className="champ">
        <span>Ton prochain objectif <i>(facultatif)</i></span>
        <input name="objectif" type="text" maxLength={140} placeholder="Ex. : Ironman de Nice, 70.3, premier marathon" />
      </label>
      <label className="hp" aria-hidden="true">
        Site <input name="site" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="consent">
        <input name="consentement" type="checkbox" required />
        <span>
          J&apos;accepte que mon e-mail soit utilisé pour me prévenir de l&apos;ouverture de Cockpit Triathlon. Désinscription en un clic à tout moment.{" "}
          <a href="/confidentialite">Confidentialité</a>
        </span>
      </label>
      <button className="btn" disabled={etat.kind === "envoi"}>{etat.kind === "envoi" ? "Envoi…" : "Rejoindre la liste d'attente"}</button>
      {etat.kind === "err" && <p className="form-err" role="alert">{etat.msg}</p>}
      <p className="form-note">Aucun paiement aujourd&apos;hui. On te prévient à l&apos;ouverture.</p>
    </form>
  );
}
