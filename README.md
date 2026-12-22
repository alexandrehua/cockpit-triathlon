# Cockpit Triathlon · site de présentation

Page de présentation avec liste d'attente (cockpit à 15 €/mois, coaching + cockpit à 79 €/mois, 10 places).
En ligne : https://cockpit-triathlon.vercel.app

Next.js 15, aucune dépendance en dehors de Next et React. Pas de cookie, pas de mesure d'audience.

## Mettre en ligne sur Vercel (10 minutes)

1. **Importer le dépôt** : vercel.com → *Add New… → Project* → choisir `cockpit-triathlon` → *Deploy*.
   Le site est en ligne, mais le formulaire répond « Les inscriptions ouvrent très bientôt » tant que la base n'est pas branchée.
2. **Brancher la base** : dans le projet Vercel → *Storage* → *Create Database* → **Upstash for Redis** (offre gratuite),
   région **Europe (Francfort ou Irlande)** → *Connect to project*. Vercel ajoute seul les variables `KV_REST_API_URL` et `KV_REST_API_TOKEN`.
3. **Remplir les variables** (*Settings → Environment Variables*) :
   - `EDITEUR_NOM` : ton nom ou celui de ta société (obligatoire, mentions légales)
   - `EDITEUR_STATUT` : ex. « Entrepreneur individuel, SIRET … » (facultatif tant que tu ne vends rien)
   - `EDITEUR_ADRESSE` : adresse postale (obligatoire pour un éditeur professionnel)
   - `CONTACT_EMAIL` : l'adresse où les inscrits peuvent te joindre
   - `ADMIN_TOKEN` : une longue phrase secrète d'au moins 24 caractères, pour lire la liste
4. **Redéployer** (*Deployments → … → Redeploy*) pour que les variables soient prises en compte.

Chaque `git push` sur `main` remet ensuite le site en ligne tout seul.

## Lire la liste d'attente

```bash
curl -H "Authorization: Bearer TON_ADMIN_TOKEN" https://cockpit-triathlon.vercel.app/api/inscription
```

Pour un fichier tableur : ajouter `?format=csv` à l'adresse. Le plus simple reste la console Upstash
(onglet *Data Browser*, clé `liste-attente`).

## Développer

```bash
npm install
npm test        # validation du formulaire
npm run dev
```

Les captures de `public/captures/` viennent du vrai cockpit, alimenté par des **données fictives** :
aucune donnée de santé réelle n'est publiée.
