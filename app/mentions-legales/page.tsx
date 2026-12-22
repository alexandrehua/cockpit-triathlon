import { editeur, manquant } from "@/lib/legal";

export const metadata = { title: "Mentions légales · Cockpit Triathlon" };
export const dynamic = "force-dynamic";

export default function Mentions() {
  return (
    <main className="legal">
      <a href="/" className="back">← Cockpit Triathlon</a>
      <h1>Mentions légales</h1>
      <h2>Éditeur du site</h2>
      <p>
        {editeur.nom || manquant}
        {editeur.statut && <><br />{editeur.statut}</>}
        {editeur.adresse && <><br />{editeur.adresse}</>}
        <br />Contact : {editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : manquant}
      </p>
      <h2>Hébergement</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. vercel.com</p>
      <p>Données de la liste d&apos;attente : Upstash Inc. (base Redis hébergée dans l&apos;Union européenne).</p>
      <h2>Avertissement</h2>
      <p>
        Les informations et séances proposées ne remplacent pas un avis médical. Consulte un médecin avant de reprendre ou d&apos;intensifier
        l&apos;entraînement, en particulier en cas d&apos;antécédent cardiaque.
      </p>
    </main>
  );
}
