/* ==========================================================================
   CONTENU DU SITE : c'est ici que l'on modifie presque tout.

   - Coordonnées, horaires, prestations, prix, équipe, photos, avis.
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

  // Pour un vrai client : mettre le numéro et l'e-mail du salon.
  telephone: "06 67 42 18 14",              // bouton « Appeler »
  mobileSms: "06 67 42 18 14",              // reçoit les demandes ; "" = pas de SMS
  email: "willemkraiem@gmail.com",     // reçoit les demandes ; "" = pas d'e-mail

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
        { nom: "Coupe homme",       duree: 30, prix: 15, description: "Ciseaux ou tondeuse, contours compris" },
        { nom: "Dégradé",           duree: 40, prix: 18, description: "Bas, moyen, haut ou à blanc" },
        { nom: "Coupe enfant",      duree: 30, prix: 12, description: "Jusqu’à 12 ans" },
        { nom: "Contours",          duree: 15, prix: 7,  description: "Pour tenir entre deux coupes" },
        { nom: "Tresses plaquées",  duree: 60, prix: 29, description: "Venez cheveux lavés et démêlés" },
        { nom: "Trait au rasoir",   duree: 10, prix: 3,  description: "En plus d’une coupe" },
      ],
    },
    {
      titre: "Barbe",
      liste: [
        { nom: "Coupe + barbe",       duree: 60, prix: 24, description: "Dégradé compris" },
        { nom: "Taille de barbe",     duree: 20, prix: 11, description: "Contours au rasoir, huile" },
        { nom: "Rasage à l’ancienne", duree: 30, prix: 15, description: "Serviette chaude et coupe-chou" },
      ],
    },
    {
      titre: "Soins",
      liste: [
        { nom: "Soin du visage",        duree: 30, prix: 18, description: "Gommage, vapeur, masque" },
        { nom: "Shampoing et massage",  duree: 15, prix: 6,  description: "Au bac, sans se presser" },
      ],
    },
  ],


  // ----------------------------------------------------------- Bon à savoir ---
  // Les questions que les clients posent vraiment. Ajouter ou retirer des lignes.
  bonASavoir: [
    "Le samedi après-midi, il y a du monde. Réservez, ou venez avant 11 h.",
    "On prend la carte, le sans contact et les espèces.",
    "Pour les petits, un parent peut rester à côté du fauteuil.",
    "En retard ? Envoyez un SMS, on s’arrange.",
  ],


  // -------------------------------------------------------------- L'équipe ---
  // photo : image à déposer dans images/equipe/ (paysage, 1000 × 667 px).
  // Ici, les mains au travail ; un portrait marche aussi.
  equipe: [
    { prenom: "Sofiane", photo: "mains-tondeuse.webp", alt: "Deux mains tatouées passent la tondeuse sur une nuque",
      specialite: "Dégradés et contours",
      texte: "Il a commencé à 16 ans, dans le garage de son oncle. Les dégradés, c’est lui. Les débats sur le match de la veille aussi." },
    { prenom: "Marvin", photo: "mains-ciseaux.webp", alt: "Des ciseaux coupent une mèche tenue entre deux doigts",
      specialite: "Ciseaux, cheveux longs et tresses",
      texte: "Si vous voulez garder de la longueur, demandez Marvin. Pour les tresses, prévenez-le la veille." },
    { prenom: "Enzo", photo: "mains-rasoir.webp", alt: "Rasage de la barbe au coupe-chou, mousse sur la joue",
      specialite: "Barbe et rasage",
      texte: "Serviette chaude, mousse, coupe-chou. Comptez une demi-heure, et coupez votre téléphone." },
  ],


  // -------------------------------------------------------------- Galerie ---
  // Pour mettre une vraie photo : la déposer dans images/galerie/ puis changer
  // le nom du fichier ici. format : "paysage" (1200 × 800) ou "portrait"
  // (800 × 1200). Moins de 200 Ko. Garder 8 photos, dans cet ordre de formats.
  // « alt » décrit l'image aux personnes aveugles et à Google.
  // Demander l'accord du client photographié, surtout si l'on voit son visage.
  galerie: [
    { fichier: "peigne.webp",     format: "paysage",  alt: "Tondeuse au peigne sur une coupe courte" },
    { fichier: "guitare.webp",    format: "portrait", alt: "Client qui joue de la guitare électrique dans le fauteuil" },
    { fichier: "trace.webp",      format: "portrait", alt: "Contour de l’oreille tracé au rasoir sur un dégradé" },
    { fichier: "nuque.webp",      format: "paysage",  alt: "Finition de la nuque à la tondeuse" },
    { fichier: "salon-noir.webp", format: "paysage",  alt: "Le salon de nuit, lampes noires et sol en mosaïque" },
    { fichier: "cape.webp",       format: "portrait", alt: "Client souriant sous une cape rayée rouge, blanche et bleue" },
    { fichier: "fauteuil.webp",   format: "portrait", alt: "Barbier au travail devant un grand miroir noir" },
    { fichier: "finition.webp",   format: "paysage",  alt: "Le barbier remet les côtés en place avec les mains" },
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
