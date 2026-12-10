/* ==========================================================================
   CONTENU DU SITE : c'est ici que l'on modifie presque tout.

   - Coordonnées, horaires, prestations, prix, équipe, galerie, avis.
   - La page, le formulaire et les données pour Google se mettent à jour seuls.

   Règles à respecter :
   - garder les guillemets "…" autour des textes et les virgules en fin de ligne ;
   - écrire les prix avec un POINT et sans le signe € :  12.5  s'affiche  12,50 €
   ========================================================================== */

const CONTENU = {

  // true  = site de démonstration : mention en pied de page, Google ne
  //         l'affiche pas, et les liens encore vides montrent une explication.
  // false = vrai client. NE PAS OUBLIER de changer avant la mise en ligne !
  demonstration: true,


  // ---------------------------------------------------------- Coordonnées ---
  nom: "Studio Fade",

  // Le nom en très grand sur l'accueil, une ou deux lignes.
  // La taille s'adapte seule à la longueur des mots.
  grandTitre: ["Studio", "Fade"],

  // Numéro et e-mail fictifs : ils n'appartiennent à personne.
  telephone: "06 39 98 00 92",              // bouton « Appeler »
  mobileSms: "06 39 98 00 92",              // reçoit les demandes ; "" = pas de SMS
  email: "contact@studio-fade.example",     // reçoit les demandes ; "" = pas d'e-mail

  adresse: {
    rue: "Rue Saint-Denis",
    codePostal: "92700",
    ville: "Colombes",
  },

  // Laisser "" pour que le lien soit créé à partir de l'adresse,
  // ou coller le lien « Partager » de la fiche Google Maps du salon.
  lienGoogleMaps: "",

  acces: [
    "Gare de Colombes (Transilien J) à quelques minutes à pied",
    "En plein centre-ville, dans la rue commerçante",
  ],

  // Nom du compte, sans le @. Exemple : "studiofade"
  instagram: "",


  // --------------------------------------------- Réservation en ligne ---
  // Coller ici la page Planity, Treatwell, Booksy… du salon.
  // Exemple : "https://www.planity.com/nom-du-salon-92700-colombes"
  // Vide + vrai client : le bouton disparaît, le formulaire reste.
  lienReservation: "",


  // ------------------------------------------------------------- Horaires ---
  // Une plage = ["ouverture", "fermeture"]. Jour de fermeture = [].
  // Avec une pause le midi : [["10:00", "13:00"], ["14:00", "19:30"]]
  // Les heures proposées dans le formulaire viennent de ce tableau.
  horaires: [
    { jour: "Lundi",    plages: [] },
    { jour: "Mardi",    plages: [["10:00", "19:30"]] },
    { jour: "Mercredi", plages: [["10:00", "19:30"]] },
    { jour: "Jeudi",    plages: [["10:00", "19:30"]] },
    { jour: "Vendredi", plages: [["10:00", "20:30"]] },
    { jour: "Samedi",   plages: [["09:30", "19:30"]] },
    { jour: "Dimanche", plages: [["10:00", "14:00"]] },
  ],

  intervalle: 30,   // le formulaire propose une heure toutes les 30 minutes


  // --------------------------------------------------- Prestations et prix ---
  // duree : en minutes.   prix : en euros.
  prestations: [
    {
      titre: "Coupes",
      liste: [
        { nom: "Coupe homme",       duree: 30, prix: 22, description: "Ciseaux ou tondeuse, contours et coiffage" },
        { nom: "Dégradé",           duree: 40, prix: 25, description: "Bas, moyen, haut ou à blanc, fondu à la main" },
        { nom: "Coupe enfant",      duree: 30, prix: 17, description: "Jusqu’à 12 ans" },
        { nom: "Contours",          duree: 15, prix: 10, description: "Front, tempes et nuque entre deux coupes" },
        { nom: "Tresses plaquées",  duree: 60, prix: 40, description: "Sur cheveux lavés et démêlés" },
        { nom: "Trait au rasoir",   duree: 10, prix: 5,  description: "Un trait ou un motif simple, en plus d’une coupe" },
      ],
    },
    {
      titre: "Barbe",
      liste: [
        { nom: "Coupe + barbe",       duree: 60, prix: 35, description: "Dégradé compris, barbe taillée et contours au rasoir" },
        { nom: "Taille de barbe",     duree: 20, prix: 15, description: "Mise en forme, contours et huile" },
        { nom: "Rasage à l’ancienne", duree: 30, prix: 22, description: "Serviette chaude, mousse au blaireau, coupe-chou" },
      ],
    },
    {
      titre: "Soins",
      liste: [
        { nom: "Soin du visage",        duree: 30, prix: 25, description: "Gommage, vapeur et masque au charbon" },
        { nom: "Shampoing et massage",  duree: 15, prix: 8,  description: "Au bac, avec massage du cuir chevelu" },
      ],
    },
  ],


  // -------------------------------------------------------------- L'équipe ---
  // photo : déposer l'image dans images/equipe/ puis écrire son nom ici,
  //         ex. "sofiane.jpg". Idéal : portrait 800 × 1000 px, < 200 Ko.
  //         Laisser "" affiche l'initiale à la place.
  equipe: [
    { prenom: "Sofiane", photo: "", specialite: "Dégradés et contours",
      texte: "Du dégradé bas au dégradé à blanc, il prend le temps qu’il faut pour qu’aucune démarcation ne reste." },
    { prenom: "Marvin",  photo: "", specialite: "Boucles, waves et tresses",
      texte: "Cheveux bouclés, frisés ou crépus, il travaille la matière sans la casser." },
    { prenom: "Enzo",    photo: "", specialite: "Barbe et rasage à l’ancienne",
      texte: "Coupe-chou, serviette chaude et barbes bien dessinées, des plus courtes aux plus longues." },
  ],


  // -------------------------------------------------------------- Galerie ---
  // Pour mettre une vraie photo : la déposer dans images/galerie/ puis changer
  // le nom du fichier ici. Idéal : portrait 800 × 1000 px, moins de 200 Ko.
  // « alt » décrit l'image aux personnes aveugles et à Google.
  // Demander l'accord du client photographié, surtout si l'on voit son visage.
  galerie: [
    { fichier: "degrade-blanc.jpg", legende: "Dégradé haut à blanc", alt: "Nuque d’un homme, dégradé haut qui part de la peau nue" },
    { fichier: "boucles.jpg",       legende: "Boucles et nuque fondue", alt: "Cheveux bouclés volumineux avec un dégradé bas sur la nuque" },
    { fichier: "tresses.jpg",       legende: "Tresses plaquées",     alt: "Neuf tresses plaquées descendant vers la nuque" },
    { fichier: "degrade-bas.jpg",   legende: "Dégradé bas",          alt: "Cheveux châtains courts avec un dégradé bas" },
    { fichier: "waves.jpg",         legende: "Waves 360",            alt: "Cheveux courts ondulés en cercles autour de l’épi" },
    { fichier: "trait.jpg",         legende: "Trait au rasoir",      alt: "Deux traits dessinés au rasoir dans une coupe courte" },
  ],


  // ---------------------------------------------------------- Avis Google ---
  // ⚠️ Uniquement de VRAIS avis, recopiés mot pour mot depuis la fiche Google.
  //    Publier de faux avis est interdit (Code de la consommation, L121-4).
  //
  // Modèle à copier dans « liste » :
  //   { auteur: "Prénom N.", note: 5, date: "mars 2026", texte: "…" },
  avis: {
    lienFiche: "",       // page de tous les avis sur Google
    lienDonnerAvis: "",  // fiche Google > « Demander des avis » > copier le lien
    note: null,          // note moyenne, ex. 4.8
    nombre: null,        // nombre total d'avis, ex. 126
    liste: [],
  },
};
