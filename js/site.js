/* ==========================================================================
   FONCTIONNEMENT DU SITE
   Lit js/contenu.js et remplit la page. En temps normal, rien à modifier ici.

   1. Petits outils             6. Avis Google
   2. Coordonnées et liens      7. Horaires et « ouvert / fermé »
   3. Grand titre               8. Formulaire de rendez-vous
   4. Prestations               9. Menu mobile et barre d'action
   5. Équipe et galerie        10. Données Schema.org pour Google
   ========================================================================== */
(() => {
  "use strict";

  const C = CONTENU;

  /* ------------------------------------------------------ 1. Petits outils */

  const $ = (selecteur) => document.querySelector(selecteur);
  const $$ = (selecteur) => [...document.querySelectorAll(selecteur)];

  /** Crée un élément HTML. Les textes sont insérés sans risque d'injection. */
  function creer(balise, attributs = {}, ...enfants) {
    const element = document.createElement(balise);
    for (const [cle, valeur] of Object.entries(attributs)) element.setAttribute(cle, valeur);
    element.append(...enfants.filter((enfant) => enfant !== null));
    return element;
  }

  /** 12.5 → « 12,50 € »   25 → « 25 € » */
  const formaterPrix = (prix) =>
    prix.toLocaleString("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
    });

  /** 40 → « 40 min »   60 → « 1 h »   90 → « 1 h 30 » */
  const formaterDuree = (minutes) => (minutes < 60 ? `${minutes} min` : formaterHeure(minutes));

  /** "06 12 34 56 78" → "+33612345678" */
  const numeroInternational = (numero) => numero.replace(/[^\d+]/g, "").replace(/^0/, "+33");

  /** "19:30" → 1170 (minutes depuis minuit) */
  const enMinutes = (heure) => {
    const [h, m] = heure.split(":").map(Number);
    return h * 60 + m;
  };

  /** 1170 → « 19 h 30 »   1140 → « 19 h » */
  const formaterHeure = (minutes) => {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return `${h} h${m ? ` ${String(m).padStart(2, "0")}` : ""}`;
  };

  /** Plages d'ouverture d'un jour (0 = lundi), en minutes. */
  const plagesDuJour = (indexJour) =>
    C.horaires[indexJour].plages.map(([ouverture, fermeture]) => ({
      debut: enMinutes(ouverture),
      fin: enMinutes(fermeture),
    }));

  /** "2026-01-31" → objet Date local (sans décalage de fuseau horaire) */
  const lireDate = (date) => {
    const [a, m, j] = date.split("-").map(Number);
    return new Date(a, m - 1, j);
  };

  /** "2026-01-31" → 0 pour lundi … 6 pour dimanche */
  const indexDuJour = (date) => (lireDate(date).getDay() + 6) % 7;

  /** Date et heure qu'il est au salon, où que se trouve le visiteur. */
  function maintenant() {
    const texte = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Paris" });
    const [date, heure] = texte.split(" "); // "2026-01-31", "19:30:00"
    return { date, minutes: enMinutes(heure), jour: indexDuJour(date) };
  }


  /* ----------------------------------------------- 2. Coordonnées et liens */

  const { rue, codePostal, ville } = C.adresse;
  const adresseComplete = `${rue}, ${codePostal} ${ville}`;

  const lienMaps =
    C.lienGoogleMaps ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      // En démonstration, le salon n'existe pas : on cherche la rue seule.
      C.demonstration ? adresseComplete : `${C.nom}, ${adresseComplete}`
    )}`;

  const lienInstagram = C.instagram
    ? `https://www.instagram.com/${C.instagram.replace(/^@/, "")}/`
    : "";

  // <a data-lien="telephone"> reçoit la bonne adresse de lien.
  // « attente » : explication montrée en démonstration si le lien est vide.
  const liens = {
    telephone: { url: `tel:${numeroInternational(C.telephone)}` },
    email: { url: C.email && `mailto:${C.email}` },
    maps: { url: lienMaps },
    instagram: { url: lienInstagram, attente: "Ce lien ouvrira le compte Instagram du salon." },
    reservation: { url: C.lienReservation, attente: "Ce bouton ouvrira la page de réservation du salon (Planity, Treatwell, Booksy…)." },
    donnerAvis: { url: C.avis.lienDonnerAvis, attente: "Ce bouton ouvrira la fiche Google du salon, prête à recevoir un avis." },
    ficheAvis: { url: C.avis.lienFiche, attente: "Ce lien ouvrira tous les avis de la fiche Google du salon." },
  };

  let minuterie;
  function expliquer(message) {
    const zone = $("#info-demo");
    zone.textContent = `Démonstration : ${message.charAt(0).toLowerCase()}${message.slice(1)}`;
    zone.classList.add("visible");
    clearTimeout(minuterie);
    minuterie = setTimeout(() => zone.classList.remove("visible"), 5000);
  }

  $$("[data-lien]").forEach((a) => {
    const { url, attente } = liens[a.dataset.lien];
    if (url) {
      a.href = url;
      if (url.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener";
      }
    } else if (C.demonstration && attente) {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        expliquer(attente);
      });
    } else {
      a.hidden = true; // vrai client, lien non renseigné : rien ne s'affiche
    }
  });
  if (!C.demonstration) {
    if (!lienInstagram) $$("[data-si-instagram]").forEach((el) => (el.hidden = true));
    if (!C.lienReservation) $$("[data-bloc=reservation]").forEach((el) => (el.hidden = true));
  }

  // <span data-texte="telephone"> reçoit le bon texte.
  const textes = {
    nom: C.nom,
    telephone: C.telephone.replaceAll(" ", " "),
    email: C.email,
    rue,
    ville: `${codePostal} ${ville}`,
    annee: String(new Date().getFullYear()),
  };
  $$("[data-texte]").forEach((el) => (el.textContent = textes[el.dataset.texte]));

  $("#acces")?.append(...C.acces.map((ligne) => creer("li", {}, ligne)));

  // Démonstration : mention visible et page retirée des résultats de Google.
  if (C.demonstration) {
    $$("[data-demonstration]").forEach((el) => (el.hidden = false));
    if (!$("meta[name=robots]")) {
      document.head.append(creer("meta", { name: "robots", content: "noindex" }));
    }
  }


  /* --------------------------------------------------------- 3. Grand titre
     Chaque ligne est agrandie pour occuper toute la largeur de la colonne. */

  const grandTitre = $("#grand-titre");
  if (grandTitre) {
    const lignes = [...grandTitre.children];
    lignes.forEach((ligne, i) => {
      if (C.grandTitre[i]) ligne.textContent = C.grandTitre[i];
      else ligne.hidden = true;
    });
    const ajuster = () =>
      lignes.filter((l) => !l.hidden).forEach((ligne) => {
        const taille = parseFloat(getComputedStyle(ligne).fontSize);
        const mesure = document.createRange();
        mesure.selectNodeContents(ligne);
        const largeurEnEm = mesure.getBoundingClientRect().width / taille;
        // 60 au maximum, pour qu'un nom très court ne remplisse pas tout l'écran
        if (largeurEnEm) ligne.style.setProperty("--taille", Math.min(60, 99 / largeurEnEm).toFixed(2));
      });
    document.fonts.ready.then(ajuster);
  }


  /* --------------------------------------------------------- 4. Prestations */

  const toutesPrestations = C.prestations.flatMap(({ liste }) => liste);

  // Chaque ligne mène au formulaire avec la prestation déjà choisie.
  const creerPrestation = ({ nom, duree, prix, description }) => {
    const lien = creer("a", { class: "prestation", href: "#rendez-vous" },
      creer("span", { class: "prestation-nom" }, nom),
      creer("span", { class: "prestation-detail" }, description),
      creer("span", { class: "prestation-duree" }, formaterDuree(duree)),
      creer("span", { class: "prestation-prix" }, formaterPrix(prix))
    );
    lien.addEventListener("click", () => {
      const champ = $("#prestation");
      champ.value = nom;
      champ.dispatchEvent(new Event("change"));
    });
    return creer("li", {}, lien);
  };

  $("#prestations-liste")?.append(
    ...C.prestations.map(({ titre, liste }) =>
      creer("section", { class: "categorie" },
        creer("h3", {}, titre),
        creer("ul", { role: "list" }, ...liste.map(creerPrestation))
      )
    )
  );


  /* ---------------------------------------------------- 5. Équipe et galerie */

  $("#equipe-liste")?.append(
    ...C.equipe.map(({ prenom, photo, specialite, texte }) =>
      creer("li", { class: "barbier" },
        creer("div", { class: "barbier-photo" },
          photo
            ? creer("img", { src: `images/equipe/${photo}`, alt: `Portrait de ${prenom}`, width: 800, height: 1000, loading: "lazy", decoding: "async" })
            : creer("span", { class: "fondu", "aria-hidden": "true" }, prenom.charAt(0))
        ),
        creer("div", { class: "barbier-texte" },
          creer("h3", {}, prenom),
          creer("p", { class: "barbier-specialite" }, specialite),
          creer("p", {}, texte)
        )
      )
    )
  );

  $("#galerie-liste")?.append(
    ...C.galerie.map(({ fichier, legende, alt }) =>
      creer("li", {},
        creer("figure", {},
          creer("div", { class: "galerie-cadre" },
            creer("img", { loading: "lazy", decoding: "async", src: `images/galerie/${fichier}`, alt, width: 800, height: 1000 })
          ),
          creer("figcaption", {}, legende)
        )
      )
    )
  );

  // Le dégradé des initiales se dessine quand elles arrivent à l'écran.
  const initiales = $$(".barbier-photo .fondu");
  if ("IntersectionObserver" in window && initiales.length) {
    const observateur = new IntersectionObserver((entrees) => {
      entrees.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.remove("en-attente");
        observateur.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    initiales.forEach((el) => {
      el.classList.add("en-attente");
      observateur.observe(el);
    });
  }


  /* --------------------------------------------------------- 6. Avis Google */

  const creerEtoiles = (note) =>
    creer("p", { class: "etoiles", role: "img", "aria-label": `${note} sur 5` },
      creer("span", { class: "etoiles-pleines" }, "★".repeat(note)),
      "★".repeat(5 - note)
    );

  if ($("#avis")) {
    const { note, nombre, liste, lienFiche, lienDonnerAvis } = C.avis;

    if (liste.length) {
      $("#avis-liste").append(
        ...liste.map(({ auteur, note, date, texte }) =>
          creer("li", { class: "avis" },
            creerEtoiles(note),
            creer("blockquote", {}, texte),
            creer("p", { class: "avis-auteur" }, `${auteur}, ${date}`)
          )
        )
      );
      $("#avis-resume").textContent = note && nombre
        ? `${note.toLocaleString("fr-FR")} sur 5, d’après ${nombre} avis publiés sur Google.`
        : "Avis recopiés depuis notre fiche Google.";
    } else if (C.demonstration) {
      // Emplacements vides, clairement présentés comme tels
      $("#avis-resume").textContent = "Les vrais avis Google du salon prendront place ici.";
      $("#avis-liste").append(
        ...[1, 2, 3].map((n) =>
          creer("li", { class: "avis avis-vide" },
            creer("p", { class: "etoiles", "aria-hidden": "true" }, "★★★★★"),
            creer("p", {}, `Emplacement de l’avis ${n}`)
          )
        )
      );
    } else if (lienFiche || lienDonnerAvis) {
      $("#avis-resume").textContent = "Vous sortez du fauteuil ? Dites-nous ce que vous en pensez.";
    } else {
      // Rien à montrer : la section et son lien de menu disparaissent.
      $("#avis").hidden = true;
      $$("a[href='#avis']").forEach((a) => (a.hidden = true));
    }
  }


  /* ---------------------------------- 7. Horaires et « ouvert / fermé » */

  const aujourdhui = maintenant();

  $("#horaires")?.append(
    ...C.horaires.map(({ jour }, index) => {
      const plages = plagesDuJour(index);
      const cellule = creer("td", {});
      if (plages.length === 0) cellule.append("Fermé");
      plages.forEach(({ debut, fin }) =>
        cellule.append(creer("span", {}, `${formaterHeure(debut)} – ${formaterHeure(fin)}`))
      );
      return creer("tr", index === aujourdhui.jour ? { class: "aujourdhui" } : {},
        creer("th", { scope: "row" }, jour),
        cellule
      );
    })
  );

  /** « Ouvert jusqu'à 19 h 30 » ou « Fermé, ouvre mardi à 10 h » */
  function statutOuverture() {
    const { jour, minutes } = maintenant();
    const enCours = plagesDuJour(jour).find((p) => minutes >= p.debut && minutes < p.fin);
    if (enCours) return { ouvert: true, texte: `Ouvert jusqu’à ${formaterHeure(enCours.fin)}` };

    // Sinon, prochaine ouverture dans les 7 jours
    for (let i = 0; i <= 7; i++) {
      const suivante = plagesDuJour((jour + i) % 7).find((p) => i > 0 || p.debut > minutes);
      if (!suivante) continue;
      const quand = ["", "demain "][i] ?? `${C.horaires[(jour + i) % 7].jour.toLowerCase()} `;
      return { ouvert: false, texte: `Fermé, ouvre ${quand}à ${formaterHeure(suivante.debut)}` };
    }
    return { ouvert: false, texte: "Fermé" };
  }

  function afficherStatut() {
    const { ouvert, texte } = statutOuverture();
    $$("[data-statut]").forEach((el) => {
      el.textContent = texte;
      el.classList.toggle("ouvert", ouvert);
    });
  }
  afficherStatut();
  setInterval(afficherStatut, 60_000);


  /* ------------------------------------------- 8. Formulaire de rendez-vous */

  const formulaire = $("#formulaire");
  if (formulaire) initialiserFormulaire();

  function initialiserFormulaire() {
    const { prestation, date, heure, barbier, nom, telephone, envoi } = formulaire.elements;
    const confirmation = $("#confirmation");
    const bouton = formulaire.querySelector("[type=submit]");

    // Ni SMS ni e-mail renseigné : pas de formulaire.
    const possible = { sms: Boolean(C.mobileSms), email: Boolean(C.email) };
    if (!possible.sms && !possible.email) {
      $(".rdv-carte").hidden = true;
      return;
    }

    // Nos propres messages d'erreur, en français, remplacent ceux du navigateur.
    formulaire.noValidate = true;
    date.min = aujourdhui.date;

    // --- Listes déroulantes
    prestation.append(
      new Option("Choisir", ""),
      ...C.prestations.map(({ titre, liste }) =>
        creer("optgroup", { label: titre },
          ...liste.map((p) => new Option(`${p.nom}, ${formaterPrix(p.prix)}`, p.nom))
        )
      )
    );
    barbier.append(
      new Option("Peu importe", ""),
      ...C.equipe.map(({ prenom }) => new Option(prenom, prenom))
    );

    // --- SMS ou e-mail : SMS par défaut sur téléphone, e-mail sur ordinateur
    const choix = [...envoi];
    const prefere = matchMedia("(pointer: coarse)").matches ? "sms" : "email";
    const parDefaut = possible[prefere] ? prefere : choix.find((c) => possible[c.value]).value;
    choix.forEach((c) => (c.checked = c.value === parDefaut));
    $("#choix-envoi").hidden = !(possible.sms && possible.email);

    const majEnvoi = () => {
      const parSms = envoi.value === "sms";
      bouton.textContent = parSms ? "Préparer le SMS" : "Préparer l’e-mail";
      $("#champ-telephone").hidden = parSms;
      telephone.required = !parSms;
    };
    choix.forEach((c) => c.addEventListener("change", majEnvoi));
    majEnvoi();

    // --- Heures proposées : selon le jour et la durée de la prestation
    function creneaux(dateChoisie) {
      const { date: ceJour, minutes } = maintenant();
      const duree = toutesPrestations.find((p) => p.nom === prestation.value)?.duree ?? C.intervalle;
      const liste = [];
      for (const { debut, fin } of plagesDuJour(indexDuJour(dateChoisie))) {
        for (let t = debut; t + duree <= fin; t += C.intervalle) {
          if (dateChoisie > ceJour || (dateChoisie === ceJour && t > minutes)) liste.push(t);
        }
      }
      return liste;
    }

    function majHeures() {
      const avant = heure.value;
      const liste = date.value ? creneaux(date.value) : [];
      heure.replaceChildren(
        new Option(date.value ? (liste.length ? "Choisir" : "Aucune heure") : "Choisir une date", ""),
        ...[
          ["Matin", liste.filter((t) => t < 12 * 60)],
          ["Après-midi", liste.filter((t) => t >= 12 * 60)],
        ]
          .filter(([, heures]) => heures.length)
          .map(([moment, heures]) =>
            creer("optgroup", { label: moment }, ...heures.map((t) => new Option(formaterHeure(t), t)))
          )
      );
      if (avant && liste.includes(Number(avant))) heure.value = avant;
      heure.disabled = liste.length === 0;
    }
    majHeures();

    // --- Vérification des champs, dans l'ordre de la page
    const verifications = [
      [prestation, () => (prestation.value ? "" : "Choisissez une prestation.")],
      [date, () => {
        if (!date.value) return "Choisissez une date.";
        if (date.value < maintenant().date) return "Cette date est déjà passée.";
        const jour = C.horaires[indexDuJour(date.value)];
        if (jour.plages.length === 0)
          return `Nous sommes fermés le ${jour.jour.toLowerCase()}. Choisissez un autre jour.`;
        if (creneaux(date.value).length === 0)
          return "Il est trop tard pour ce jour-là. Choisissez un autre jour.";
        return "";
      }],
      [heure, () => (heure.disabled || heure.value ? "" : "Choisissez une heure.")],
      [nom, () => (nom.value.trim() ? "" : "Indiquez votre nom.")],
      [telephone, () => {
        if (envoi.value === "sms") return "";
        const numero = telephone.value.replace(/[\s.\-()]/g, "");
        return /^(0[1-9]\d{8}|(\+|00)\d{8,15})$/.test(numero)
          ? ""
          : "Indiquez un numéro valide, par exemple 06 12 34 56 78.";
      }],
    ];

    function verifier([champ, regle]) {
      const message = regle();
      $(`#erreur-${champ.id}`).textContent = message;
      champ.setAttribute("aria-invalid", String(Boolean(message)));
      return !message;
    }

    // Une erreur affichée disparaît dès que le champ est corrigé.
    const reverifier = () =>
      verifications
        .filter(([champ]) => champ.getAttribute("aria-invalid") === "true")
        .forEach(verifier);

    prestation.addEventListener("change", () => { majHeures(); reverifier(); });
    date.addEventListener("change", () => {
      majHeures();
      if (date.value) verifier(verifications[1]);
    });
    formulaire.addEventListener("input", reverifier);

    // --- Envoi : ouvre le SMS ou l'e-mail déjà rédigé
    formulaire.addEventListener("submit", (evenement) => {
      evenement.preventDefault();
      majHeures(); // retire les heures passées si la page est restée ouverte
      const enErreur = verifications.filter((v) => !verifier(v));
      if (enErreur.length) return enErreur[0][0].focus();

      const parSms = envoi.value === "sms";
      const jour = lireDate(date.value).toLocaleDateString("fr-FR", {
        weekday: "long", day: "numeric", month: "long",
      });
      const message = [
        "Bonjour,",
        `Je souhaite prendre rendez-vous chez ${C.nom}.`,
        "",
        `Prestation : ${prestation.value}`,
        `Date : ${jour}`,
        `Heure : ${formaterHeure(Number(heure.value))}`,
        `Barbier : ${barbier.value || "peu importe"}`,
        `Nom : ${nom.value.trim()}`,
        ...(parSms ? [] : [`Téléphone : ${telephone.value.trim()}`]),
        "",
        "Merci de me confirmer le rendez-vous.",
      ].join("\n").replaceAll(" ", " ");

      const sujet = encodeURIComponent(`Rendez-vous ${jour}, ${prestation.value}`);
      const lien = parSms
        ? `sms:${numeroInternational(C.mobileSms)}?&body=${encodeURIComponent(message)}` // « ?& » : iPhone et Android
        : `mailto:${C.email}?subject=${sujet}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`;

      $("#confirmation-titre").textContent = parSms ? "Votre SMS est prêt" : "Votre e-mail est prêt";
      $("#confirmation-destinataire").textContent = parSms ? C.mobileSms : C.email;
      $("#confirmation-message").value = message;
      $("#copier").textContent = "Copier le message";
      confirmation.hidden = false;
      confirmation.focus();
      window.location.href = lien;
    });

    $("#copier").addEventListener("click", async () => {
      const zone = $("#confirmation-message");
      try {
        await navigator.clipboard.writeText(zone.value);
        $("#copier").textContent = "Message copié";
      } catch {
        zone.select(); // copie automatique refusée : le texte est sélectionné
        $("#copier").textContent = "Texte sélectionné, copiez-le";
      }
    });
  }


  /* ------------------------------------- 9. Menu mobile et barre d'action */

  const boutonMenu = $("#bouton-menu");
  const menu = $("#menu");
  if (boutonMenu && menu) {
    const basculer = (ouvert) => {
      boutonMenu.setAttribute("aria-expanded", String(ouvert));
      menu.classList.toggle("ouvert", ouvert);
    };
    boutonMenu.addEventListener("click", () =>
      basculer(boutonMenu.getAttribute("aria-expanded") !== "true")
    );
    menu.addEventListener("click", (e) => e.target.closest("a") && basculer(false));
    document.addEventListener("click", (e) => !e.target.closest(".entete") && basculer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("ouvert")) {
        basculer(false);
        boutonMenu.focus();
      }
    });
  }

  // Barre « Appeler / Rendez-vous » du téléphone : cachée tant que les boutons
  // de l'accueil ou le formulaire sont à l'écran.
  const barre = $("#barre-action");
  if (barre && "IntersectionObserver" in window) {
    const visibles = new Set();
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      barre.classList.toggle("cachee", visibles.size > 0);
    });
    [$("#accueil-boutons"), $("#rendez-vous"), $(".pied")].forEach((el) => observateur.observe(el));
  }


  /* ------------------------------------ 10. Données Schema.org pour Google
     Le type « BarberShop » n'existe pas dans Schema.org : le bon type est
     « HairSalon », précisé par la définition Wikidata de « barbershop ». */

  if ($("#prestations-liste")) {
    const joursAnglais = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const url = $("link[rel=canonical]").href;
    const prix = toutesPrestations.map((p) => p.prix);
    const donnees = {
      "@context": "https://schema.org",
      "@type": "HairSalon",
      additionalType: "https://www.wikidata.org/wiki/Q21980641",
      "@id": `${url}#salon`,
      name: C.nom,
      description: $("meta[name=description]").content,
      url,
      image: $("meta[property='og:image']").content,
      telephone: numeroInternational(C.telephone),
      email: C.email || undefined,
      priceRange: `${Math.min(...prix)}-${Math.max(...prix)} €`,
      currenciesAccepted: "EUR",
      hasMap: lienMaps,
      address: {
        "@type": "PostalAddress",
        streetAddress: rue,
        postalCode: codePostal,
        addressLocality: ville,
        addressRegion: "Île-de-France",
        addressCountry: "FR",
      },
      openingHoursSpecification: C.horaires.flatMap(({ plages }, i) =>
        plages.map(([opens, closes]) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${joursAnglais[i]}`,
          opens,
          closes,
        }))
      ),
      sameAs: lienInstagram ? [lienInstagram] : undefined,
      potentialAction: C.lienReservation
        ? { "@type": "ReserveAction", target: C.lienReservation }
        : undefined,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations et tarifs",
        itemListElement: toutesPrestations.map((p) => ({
          "@type": "Offer",
          price: p.prix.toFixed(2),
          priceCurrency: "EUR",
          itemOffered: { "@type": "Service", name: p.nom, description: p.description },
        })),
      },
      // Les avis Google ne sont pas déclarés ici : Google l'interdit pour les
      // avis qu'un commerce publie sur son propre site.
    };
    const script = creer("script", { type: "application/ld+json" });
    script.textContent = JSON.stringify(donnees);
    document.head.append(script);
  }
})();
