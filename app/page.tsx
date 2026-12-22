import Image from "next/image";
import { Inscription } from "./Inscription";

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="phone">
      <Image src={src} alt={alt} width={786} height={1318} priority={priority} sizes="(max-width: 720px) 70vw, 320px" />
    </div>
  );
}

const POINTS = [
  {
    k: "Le verdict du matin",
    t: "Une phrase, un chiffre.",
    d: "« Récupération au vert. FC de repos 48. » Ta montre mesure, le cockpit conclut. Tu sais en trois secondes si tu fonces ou si tu lèves le pied.",
  },
  {
    k: "Des séances claires",
    t: "Tapis, route, home trainer.",
    d: "Chaque séance dit quoi régler : watts sur Zwift, vitesse et pente sur le tapis, allure dehors. Elle part toute seule sur ta montre.",
  },
  {
    k: "Tout est relié",
    t: "Récup, charge, assiette.",
    d: "Sommeil, VFC, FC de repos, charge d'entraînement et nutrition au même endroit. Tu écris ton repas en une phrase, les macros se calculent.",
  },
];

const FAQ = [
  {
    q: "Avec quelle montre ça marche ?",
    r: "Le cockpit lit tes données via intervals.icu (gratuit), qui se connecte à Garmin, Coros, Polar, Suunto, Wahoo et Zwift. Les séances repartent vers ta montre et ton home trainer par le même chemin.",
  },
  {
    q: "C'est pour qui ?",
    r: "Les triathlètes et coureurs amateurs qui s'entraînent sérieusement (sprint à Ironman, 10 km à marathon) et veulent savoir quoi faire chaque jour sans passer leur soirée dans les graphiques.",
  },
  {
    q: "Qu'est-ce qui change avec le coaching ?",
    r: "Un plan construit pour ton objectif et ton emploi du temps, réajusté chaque semaine selon ta forme réelle, avec un bilan honnête. Dix places seulement, pour garder un vrai suivi.",
  },
  {
    q: "Et mes données de santé ?",
    r: "Elles servent à ton entraînement, point. Pas de revente, pas de publicité. Un indicateur sans donnée affiche « — » : le cockpit n'invente jamais un chiffre.",
  },
  {
    q: "Quand est-ce que ça ouvre ?",
    r: "Les accès ouvrent par vagues. Les inscrits de la liste d'attente passent en premier et sont prévenus par e-mail. Aucun paiement avant.",
  },
];

export default function Home() {
  return (
    <>
      <header className="top">
        <a href="#" className="logo">
          <img src="/icon.svg" alt="" width={28} height={28} />
          Cockpit Triathlon
        </a>
        <a href="#inscription" className="btn sm">Liste d&apos;attente</a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-t">
            <p className="kicker">Triathlon · course à pied · Ironman</p>
            <h1>
              Ton entraînement, <span>en une phrase chaque matin.</span>
            </h1>
            <p className="lead">
              Cockpit Triathlon lit ta montre et te dit quoi faire aujourd&apos;hui : récupérer ou foncer. Sans jargon, sans chiffre inventé.
            </p>
            <div className="cta">
              <a href="#inscription" className="btn">Rejoindre la liste d&apos;attente</a>
              <a href="#offres" className="btn ghost">Voir les offres</a>
            </div>
            <p className="micro">Né de la préparation d&apos;un Ironman réel, utilisé chaque jour.</p>
          </div>
          <Phone src="/captures/auj.webp" alt="Écran Aujourd'hui : phrase-verdict, sommeil, FC de repos, VFC et volume de la semaine" priority />
        </section>

        <section className="points" aria-label="Ce que fait le cockpit">
          {POINTS.map((p) => (
            <article key={p.k} className="glass">
              <p className="kicker">{p.k}</p>
              <h2>{p.t}</h2>
              <p>{p.d}</p>
            </article>
          ))}
        </section>

        <section className="gallery" aria-label="Écrans du cockpit">
          <h2 className="sec">Tout ton entraînement, sur un écran de téléphone.</h2>
          <div className="row">
            <figure><Phone src="/captures/semaine.webp" alt="Écran Semaine" /><figcaption>La semaine, séance par séance</figcaption></figure>
            <figure><Phone src="/captures/seance.webp" alt="Détail d'une séance" /><figcaption>Chaque séance, étape par étape</figcaption></figure>
            <figure><Phone src="/captures/recup.webp" alt="Écran Récupération" /><figcaption>Sommeil, VFC, FC de repos</figcaption></figure>
            <figure><Phone src="/captures/objectifs.webp" alt="Écran Objectifs" /><figcaption>Le plan jusqu&apos;à la course</figcaption></figure>
          </div>
          <p className="micro center">Captures réalisées avec des données fictives.</p>
        </section>

        <section className="honnete glass">
          <h2>Un coach qui te dit la vérité.</h2>
          <ul>
            <li><b>Les allures suivent ton niveau mesuré</b>, jamais ton objectif. On progresse sans se blesser.</li>
            <li><b>Pas de chiffre sans donnée.</b> Si ta montre n&apos;a rien mesuré, tu vois « — ».</li>
            <li><b>Une séance manquée ne se rattrape pas en doublant.</b> Le plan s&apos;adapte, toi tu dors.</li>
          </ul>
        </section>

        <section id="offres" className="offres">
          <h2 className="sec">Deux façons de t&apos;y mettre.</h2>
          <div className="cards">
            <article className="glass offre">
              <p className="kicker">Cockpit</p>
              <p className="prix"><b>15 €</b> / mois</p>
              <ul>
                <li>Verdict du matin et récupération</li>
                <li>Semaine, séances détaillées, objectifs</li>
                <li>Nutrition en une phrase</li>
                <li>Connexion à ta montre via intervals.icu</li>
              </ul>
              <a href="#inscription" className="btn ghost">Je m&apos;inscris</a>
            </article>
            <article className="glass offre main">
              <p className="kicker">Coaching + cockpit · 10 places</p>
              <p className="prix"><b>79 €</b> / mois</p>
              <ul>
                <li>Tout le cockpit</li>
                <li>Plan sur mesure : sprint à Ironman, 10 km à marathon</li>
                <li>Ajusté chaque semaine selon ta forme réelle</li>
                <li>Séances envoyées sur ta montre et Zwift</li>
                <li>Bilan honnête après chaque test</li>
              </ul>
              <a href="#inscription" className="btn">Réserver ma place</a>
            </article>
          </div>
        </section>

        <section id="inscription" className="inscription glass">
          <h2>Rejoins la liste d&apos;attente.</h2>
          <p className="lead">Les premiers inscrits ouvrent le cockpit en premier.</p>
          <Inscription />
        </section>

        <section className="faq" aria-label="Questions fréquentes">
          <h2 className="sec">Questions fréquentes</h2>
          {FAQ.map((f) => (
            <details key={f.q} className="glass">
              <summary>{f.q}</summary>
              <p>{f.r}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Cockpit Triathlon</span>
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/confidentialite">Confidentialité</a>
        <span className="micro">Le cockpit ne remplace pas un avis médical.</span>
      </footer>
    </>
  );
}
