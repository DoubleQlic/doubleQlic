# DoubleQlic v2 — « Le signal »

Landing de **DoubleQlic**, agence web & IA. Sites, applications, refonte et
visibilité, pour tous les métiers.

## Direction

- Gris clair `#FAFAFA` avec trame de points sur toute la page (fixée au viewport,
  header compris), encre, un seul accent **cobalt** (`#2B46FF`), plus un rouge
  fonctionnel (`#B42318`) réservé aux erreurs.
- Composition **centrée** : hero, en-têtes de section et closing.
- **Logo** : reprise exacte du favicon (`public/favicon.svg`) à côté du nom dans
  le header et le footer, via `Logo.astro` (24 px). En thème sombre la tuile
  s'inverse (claire, traits en encre foncée) pour rester lisible sur le fond.
- **Frise CMS** : directement sous les cartes de « Pour qui », sans filet ni
  titre propre (simple libellé lecteur d'écran) pour rester la fin de la
  section. Bandeau défilant de 8 plateformes en monochrome (`--ink-faint`) —
  WordPress, WooCommerce, Shopify, PrestaShop, Webflow, Squarespace, Wix,
  Framer. Glyphes Simple Icons (CC0) dans `src/data/cms-logos.ts` ; les deux
  logotypes horizontaux (WooCommerce, Wix) sont recadrés sur leur encre et
  affichés sans nom en double. Bouton Pause/Lecture discret sous le bandeau,
  arrêt au survol ; en mouvement réduit ou sans JS : mur statique centré qui
  se replie sur plusieurs lignes, sans animation ni bouton.
- **Mode sombre** : thème clair / sombre par `data-theme` sur `<html>`, **clair
  par défaut** (la préférence système n'est plus suivie), tokens dans
  `:root[data-theme='dark']` (mêmes rôles, valeurs inversées ; le cobalt reste
  le seul signal). Switch `role="switch"` dans le footer, colonne « Apparence »
  (cible 68 × 44 px) ; le choix de l'utilisateur est mémorisé dans
  `localStorage` (`dq-theme`). Le script inline du `<head>` pose le thème avant
  le premier rendu, et `theme-color` suit. Sans JS : switch masqué, thème clair.
- Cartes blanches arrondies, boutons pill, header flottant arrondi, pastilles rondes.
- Space Grotesk (display), Instrument Sans (texte), JetBrains Mono (micro-labels).
- Hero normal, **une hauteur d'écran, sans pin**. La trame de points du fond reste
  statique : plus de canvas ni de graphique animé.
- **Titre du hero** : « Un besoin ? » puis une ligne qui s'écrit toute seule
  (un site web, une app mobile, une automatisation, une refonte, plus de
  visibilité), curseur cobalt, même boucle que la carte de prompt mais plus
  lente. La carte démarre 2,5 s après le titre pour ne pas concurrencer la
  frappe. La ligne tapée est `aria-hidden` ; la version lecteur d'écran est la
  liste complète en `.visually-hidden`. En `prefers-reduced-motion` ou sans
  JavaScript : premier item statique, sans curseur.
- **Carte de prompt** au centre, inspirée de n8n : un exemple s'écrit tout seul,
  des pastilles remplissent le champ, la flèche reporte le brief dans le
  formulaire de contact.
- Le CTA « Parler de mon projet » (header, menu mobile, footer) mène au
  formulaire de contact (`#contact`) ; l'envoi du brief depuis la carte descend
  vers ce même formulaire, le lien de secours et le closing restent des `mailto:`.
  La carte de prompt garde son ancre `#projet`.
- Sections : Hero, Pour qui, Services, Offre de lancement, FAQ, Contact.

## Stack

- **Astro** en sortie statique, sans framework UI.
- **Aucun moteur scroll-craft, aucun pin, aucun canvas animé.** Le hero et les
  sections défilent normalement.
- La carte de prompt est un vrai textarea : les pastilles le remplissent, l'aperçu
  s'écrit quand le champ est vide, et le bouton reporte le brief dans le champ
  « Votre projet » du formulaire, présélectionne « Type de projet » d'après le
  texte (refonte, visibilité, application, IA, site) puis y amène le visiteur.
  Champ vide : erreur explicite, pas de saut. Pas de faux chat, pas de backend
  applicatif.
- Fonts via l'API Fonts d'Astro, auto-hébergées.
- Aucun cas client, chiffre ou témoignage inventé. Aucun faux dashboard.

## Commandes

```sh
npm install
npm run dev       # http://localhost:4321
npm run build
npm run preview
```

Serveur en arrière-plan : `astro dev --background`, puis `astro dev status`,
`astro dev logs`, `astro dev stop`.

## Formulaire de contact

Il vit dans la section Contact (`#contact`), sous la carte de prompt du hero.
Il utilise **Netlify Forms** : `data-netlify="true"`, honeypot `bot-field`,
succès sur `/merci/`.

- Sur Netlify : activer **Forms > Form detection**, puis ajouter une
  notification de soumission vers `hello@doubleqlic.com`.
- En local (`astro dev`), la soumission n'est pas traitée : l'aperçu de
  `/merci/` reste consultable.
- Déployé ailleurs que sur Netlify, le formulaire ne fonctionne pas ; le lien
  `mailto:` reste disponible sous la carte.

## Déploiement

Netlify, build `npm run build`, dossier `dist` (voir `netlify.toml`).
Un domaine personnalisé est possible dès le plan gratuit, HTTPS compris ;
le nom de domaine lui-même reste à acheter chez un registrar.

## Contenu

Tout est dans `src/data/site.ts` : nom, email, hero, carte de prompt, publics,
services, FAQ, closing, formulaire de contact et page de
confirmation. Les glyphes de la frise CMS vivent dans `src/data/cms-logos.ts`.
L'envoi de la carte et le lien de secours pointent vers
`hello@doubleqlic.com`.

## Vérification

- Build Astro et preview.
- Desktop 1440, tablette 1024/768, mobile 390 et 320.
- Menu mobile, FAQ.
- Thèmes : clair par défaut (même avec un OS en sombre), bascule clair/sombre
  depuis le footer, persistance après navigation (`/merci/`), contrastes du thème
  sombre ≥ 4,5:1 (texte, micro-labels, placeholder), footer à 4 colonnes sans
  débordement à 320 px.
- Frise CMS : défilement en boucle sans raccord visible, pause/lecture au
  clavier (`aria-pressed`), arrêt au survol, mur statique en mouvement réduit,
  aucun débordement horizontal à 320 px.
- Formulaire : champs requis, consentement, envoi `POST` vers `/merci/`, page de
  confirmation en `noindex`, liens du header et du footer valides depuis `/merci/`.
- Carte de prompt : exemple qui s'écrit, pastilles, envoi, reset, navigation #projet.
- Titre du hero : liste tapée en boucle, hauteur réservée stable pendant toute la
  frappe, aucun rognage de « une automatisation » à 320 px, nom accessible du `h1`
  = phrase complète, premier item statique sans curseur en reduced-motion.
- Carte de prompt → formulaire : brief reporté dans « Votre projet », type de
  projet présélectionné d'après le texte ou la pastille, scroll vers le
  formulaire, message d'erreur si le champ est vide, remplacement sans doublon
  quand on renvoie un brief modifié ; sans JS, le lien descend sur `#contact`.
- `prefers-reduced-motion` : exemple figé, révélations visibles.
- Sans JavaScript : le contenu reste visible, le placeholder de la carte reste, les
  pastilles sont masquées.
- Aucun débordement horizontal ; captures dans `lab/shots`.

Sur les petits écrans, le hero reste en hauteur automatique pour ne jamais rogner
la carte de prompt ou ses pastilles.

## À compléter

- Logo réel et OG image.
- Mentions légales et politique de confidentialité : obligatoires dès que le
  formulaire collecte nom et email (RGPD). Le consentement est déjà demandé.
- Vrais cas clients si tu en as un jour : deux maximum, pas une grille de logos.

L'ancienne version reste dans `../doubleQlic-agency-site/`.