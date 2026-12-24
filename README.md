# MonTirSportif – QCM

https://qcm.montirsportif.com/ — les QCM du tir sportif.

**Site en français uniquement** : pas de version traduite (pas de dossiers /en/, /de/…, pas de liens hreflang ni de choix de langue).

Site statique construit sur le modèle du site Juge (lui-même issu de Pistolet et Handi), selon la
[page Chartes](https://guide.montirsportif.com/chartes.html) : même feuille de style (`css/site.css`),
feuille commune `https://pistol.montirsportif.com/css/mts-commun.css` chargée en dernier
(`data-mts-site="qcm"` sur `<html>`), pied de page commun, mêmes scripts (`js/nav.js`, `js/search.js`,
`js/share.js`, `js/listen.js`), application installable (`sw.js`, `manifest.webmanifest`).

- Pages : `index.html` (accueil : sommaire, et la révision du QCM de sécurité : pour chaque question, la page du manuel et un bouton pour l’afficher ; `qcm-fftir-revision.html` redirige vers cette partie),
  `qcm-fftir.html` (le nouveau QCM de sécurité de la FFTir, score seul, sans les bonnes réponses : questions dans `outils/qcm_fftir.py`, page fabriquée à partir de `outils/qcm-fftir.modele.html` par `python3 outils/qcm_fftir.py` ; correction et score par `js/qcm.js`),
  `a-propos.html` (avec le tableau de l’activité des sites, obligatoire dès la création), `404.html`, `offline.html`.
- Couleur du site : bleu ciel — identité #0284C7, textes et liens #0369A1, mode sombre #38BDF8 (définie dans `pistol/css/mts-commun.css`).
- Visuel à droite de chaque question de `qcm-fftir.html` : dessins, légendes et descriptions dans `outils/visuels_qcm.py`, qui fabrique `img/visuels-qcm.svg` (appelé par `outils/qcm_fftir.py`). Il montre la situation ou le vocabulaire, jamais la réponse. Après un changement de dessin, augmenter `?v=` dans `figure()` et dans `sw.js`.
- Feuille de style, scripts, polices, logo et pictos des autres sites : repris du site juge (scripts adaptés : `js/nav.js` liste `T` et sélecteur de site, `js/search.js` `SELF`, `js/share.js`).
- Images propres au site (picto, favicon, icônes d’application, image de partage) : `python3 outils/images.py .`
- Après l’ajout d’une page : l’ajouter au menu (`<nav id="nav">`), au fil d’Ariane (`js/nav.js`, liste `T`),
  à `sitemap.xml`, à `sw.js` (liste `PRECACHE`, et changer `VERSION`) et à l’index de recherche `js/search-index.js`.
- Animations de révision : bouton « Comprendre en animation » sous les questions listées dans `ANIM` (`outils/qcm_fftir.py`) ;
  situation, temps de réflexion, bon réflexe et pourquoi, gestes à mémoriser (sans donner la réponse du QCM) ; scènes dessinées en SVG et textes lus par la synthèse vocale du navigateur dans `js/anim-revision.js` (objet `ANIMS`). Les 20 questions (15 de sécurité, 5 de technique) en ont une.
- Pages ajoutées : `qcm-fftir-papier.html` (feuille vierge à imprimer), `encadrants.html` (faire passer le QCM au club, enregistrer la réussite),
  `statistiques.html` (page interne, non indexée : questions le plus souvent ratées).
- Statistiques anonymes : `js/qcm.js` envoie à Google Analytics, au premier calcul du score de chaque visite, un événement par
  question (`qcm_fftir_q04_faux`, `…_juste`, `…_vide`) et `qcm_fftir_reussi` / `qcm_fftir_echec`. Chaque nuit,
  `prep/.github/scripts/activite.py` les compte dans `prep/data/qcm.json`, lu par `js/statistiques.js`.
- `plan-du-site.html` : sommaire du site ; à compléter à chaque page ou partie ajoutée (menu ☰ et pied de page y mènent).
