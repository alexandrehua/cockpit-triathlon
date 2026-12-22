import { editeur, manquant } from "@/lib/legal";

export const metadata = { title: "Confidentialité · Cockpit Triathlon" };
export const dynamic = "force-dynamic";

export default function Confidentialite() {
  const contact = editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : manquant;
  return (
    <main className="legal">
      <a href="/" className="back">← Cockpit Triathlon</a>
      <h1>Confidentialité</h1>
      <p>Ce site ne dépose aucun cookie et n&apos;utilise aucun outil de mesure d&apos;audience ni de publicité.</p>
      <h2>Ce qui est collecté</h2>
      <p>Quand tu rejoins la liste d&apos;attente : ton e-mail, l&apos;offre qui t&apos;intéresse, ton objectif si tu l&apos;indiques, et la date d&apos;inscription. Aucune donnée de santé n&apos;est collectée sur ce site.</p>
      <h2>Pourquoi</h2>
      <p>Uniquement pour te prévenir de l&apos;ouverture de Cockpit Triathlon et de l&apos;offre de coaching. Base légale : ton consentement, que tu peux retirer à tout moment.</p>
      <h2>Combien de temps</h2>
      <p>Jusqu&apos;à ton inscription au service, ou au plus 12 mois après la fin de la liste d&apos;attente. Ensuite, les données sont supprimées.</p>
      <h2>Qui y a accès</h2>
      <p>Seulement l&apos;éditeur du site ({editeur.nom || manquant}). Les données sont stockées chez Upstash (Union européenne) et le site est hébergé par Vercel. Rien n&apos;est vendu ni cédé.</p>
      <h2>Tes droits</h2>
      <p>
        Accès, rectification, suppression, retrait du consentement : écris à {contact}. Réponse sous un mois. Tu peux aussi saisir la CNIL (cnil.fr).
      </p>
    </main>
  );
}
