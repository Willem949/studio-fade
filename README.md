# Studio Fade, site vitrine de barber shop

Site de démonstration en HTML, CSS et JavaScript, sans installation ni serveur.
Pour le voir, double-cliquer sur `index.html`.

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Téléphone, e-mail, adresse, horaires, prestations, prix, équipe, photos, « bon à savoir », avis, lien Planity, Instagram | `js/contenu.js` |
| Titre, accroche, histoire du salon, titre et description Google | `index.html` (chercher `À MODIFIER`) |
| Société, SIREN, médiateur | `mentions-legales.html` (chercher `À MODIFIER`) |
| Couleurs et police | `css/style.css`, bloc `:root` en haut |
| Grande photo de l'accueil | `images/accueil.webp` (paysage, 1920 × 1280 px) |
| Image affichée quand on partage le lien | `images/partage.jpg` (1200 × 630 px) |
| Icône de l'onglet | `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` |

`js/site.js` fait fonctionner la page : il n'y a normalement rien à y changer.

## Adapter le site à un vrai client

1. Copier tout le dossier, sans le sous-dossier caché `.git`.
2. Remplacer « Studio Fade » partout (recherche globale de l'éditeur).
3. Remplir `js/contenu.js`, **et y mettre `demonstration: false`**. Tant que
   c'est `true`, Google n'affiche pas le site.
4. Remplacer `https://willem949.github.io/studio-fade/` par la nouvelle adresse,
   en haut de `index.html` (3 lignes).
5. Réécrire les passages `À MODIFIER` des deux pages HTML.
6. Remplacer **toutes** les photos par celles du salon : `images/accueil.webp`,
   `images/coupe-ciseaux.webp`, `images/salon/`, `images/equipe/` et
   `images/galerie/`. Viser moins de 200 Ko par photo. Puis supprimer les crédits
   photo dans `mentions-legales.html`. Une demi-heure de prises de vue au
   téléphone, près de la vitrine, suffit.
7. Coller le lien Planity dans `lienReservation`. S'il reste vide, le bouton
   « Réserver en ligne » disparaît et le formulaire suffit.
8. Recopier de vrais avis Google dans `avis`, mot pour mot. Jamais de faux avis.
9. Faire une demande d'essai depuis un iPhone, un Android et un ordinateur.
10. Vérifier les données Google sur <https://search.google.com/test/rich-results>.

À faire valider par le client : tarifs, mentions légales, médiateur, et accord
des personnes photographiées.

## Mettre à jour le site en ligne

```sh
git add .
git commit -m "Mise à jour des tarifs"
git push
```

La modification apparaît en une ou deux minutes.
