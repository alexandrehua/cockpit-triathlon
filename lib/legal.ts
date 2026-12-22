// Informations de l'éditeur, renseignées dans les variables d'environnement Vercel.
const v = (k: string) => (process.env[k] ?? "").trim();
export const editeur = {
  nom: v("EDITEUR_NOM"),
  statut: v("EDITEUR_STATUT"),
  adresse: v("EDITEUR_ADRESSE"),
  email: v("CONTACT_EMAIL"),
};
export const manquant = "non renseigné";
