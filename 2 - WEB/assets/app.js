// ==============================================================================
// Application Bataille Navale - Frontend
// ==============================================================================

// ==============================================================================
// Données
// ==============================================================================

/**
	* Taille de grille par défaut.
*/
const TAILLE_GRILLE_DEFAUT = 10;
/**
	* Taille minimale autorisée.
*/
const TAILLE_GRILLE_MIN = 1;
/**
	* Taille maximale autorisée.
*/
const TAILLE_GRILLE_MAX = 63;
/**
	* Longueur minimale d’un bateau hors cas unique.
*/
const TAILLE_MIN_BATEAU = 2;
// ------------------------------------------------------------------------------
// Occupation de la grille, durée du tour et cases non touchées
// ------------------------------------------------------------------------------

/**
	* Part de la surface réservée aux bateaux.
*/
const RATIO_OCCUPATION = 0.17;
/**
	* Durée totale cible du tour de l'IA, calcul compris, en millisecondes.
*/
const DUREE_TOUR_IA = 100;
/**
	* Case jamais visée.
*/
const ETAT_VIDE = -1;
/**
	* Tir manqué.
*/
const ETAT_EAU = 0;
// ------------------------------------------------------------------------------
// États des impacts et modes de ciblage
// ------------------------------------------------------------------------------

/**
	* Tir réussi sur un bateau.
*/
const ETAT_TOUCHE = 1;
/**
	* Case d’un bateau coulé.
*/
const ETAT_COULE = 2;
/**
	* Mode de recherche de l’IA.
*/
const MODE_RECHERCHE = 0;
/**
	* Mode de poursuite d’un bateau touché.
*/
const MODE_PONCAGE = 1;
// ------------------------------------------------------------------------------
// Ordre des directions et identifiants des grilles
// ------------------------------------------------------------------------------

/**
	* Ordre initial des directions explorées par l’IA.
*/
const DIRECTIONS_RECHERCHE = [4, 2, 3, 1];
/**
	* Valeur partagée : grille-joueur.
*/
const ID_GRILLE_JOUEUR = "grille-joueur";
/**
	* Valeur partagée : grille-adversaire.
*/
const ID_GRILLE_ADVERSE = "grille-adversaire";
/**
	* Classe signalant une grille disponible pour les interactions.
*/
const CLASSE_GRILLE_INTERACTIVE = "grille--interactive";
// ------------------------------------------------------------------------------
// Identifiants des contrôles de configuration et du placement
// ------------------------------------------------------------------------------

/**
	* Valeur partagée : panneau-bateaux-restants.
*/
const ID_PANNEAU_RESTANTS = "panneau-bateaux-restants";
/**
	* Valeur partagée : switch-placement-auto.
*/
const ID_SWITCH_PLACEMENT = "switch-placement-auto";
/**
	* Valeur partagée : input-taille.
*/
const ID_INPUT_TAILLE = "input-taille";
/**
	* Valeur partagée : menu-config.
*/
const ID_MENU_CONFIG = "menu-config";
// ------------------------------------------------------------------------------
// Zones de jeu et correspondance des états visuels
// ------------------------------------------------------------------------------

/**
	* Valeur partagée : zone-jeu.
*/
const ID_ZONE_JEU = "zone-jeu";
/**
	* Valeur partagée : zone-controles.
*/
const ID_ZONE_CONTROLES = "zone-controles";
/**
	* Valeur partagée : case--coule.
*/
const CLASSE_COULE = "case--coule";
/**
	* État d’une case occupée par un bateau intact.
*/
const ETAT_BATEAU = "B";
/**
	* Classes visuelles des états de jeu.
*/
const CLASSES_ETAT = new Map([
	[ETAT_EAU, "case--eau"], [ETAT_TOUCHE, "case--touche"],
	[ETAT_COULE, CLASSE_COULE], [ETAT_BATEAU, "case--bateau"]
]);
/**
	* Valeur partagée : case--preview.
*/
const CLASSE_PREVIEW = "case--preview";
// ------------------------------------------------------------------------------
// Aperçu invalide, modale et clé de préférences
// ------------------------------------------------------------------------------

/**
	* Valeur partagée : case--preview-invalide.
*/
const CLASSE_PREVIEW_INVALIDE = "case--preview-invalide";
/**
	* Valeur partagée : .modale-overlay.
*/
const SELECTEUR_MODALE = ".modale-overlay";
/**
	* Valeur partagée : bataille_navale.
*/
const CLE_PREFERENCES = "bataille_navale";
// ------------------------------------------------------------------------------
// Messages de tir et configuration courante
// ------------------------------------------------------------------------------

/**
	* Messages de résultat du joueur.
*/
const MESSAGES_TIR_JOUEUR = new Map([[ETAT_EAU, "Dans l eau !"], [ETAT_TOUCHE, "Touche !"], [ETAT_COULE, "Coule !"]]);
/**
	* Messages de résultat de l’IA.
*/
const MESSAGES_TIR_IA = new Map([[ETAT_EAU, "IA: Rate"], [ETAT_TOUCHE, "IA: Touche !"], [ETAT_COULE, "IA: Coule !"]]);
/**
	* Taille active de la grille.
*/
let tailleGrille = TAILLE_GRILLE_DEFAUT;
/**
	* Mode de placement actif.
*/
let placementAutomatique = true;
// ------------------------------------------------------------------------------
// Matrices de jeu et flottes des deux camps
// ------------------------------------------------------------------------------

/**
	* États de la grille du joueur.
*/
let grilleJoueur = [];
/**
	* États de la grille adverse.
*/
let grilleAdversaire = [];
/**
	* Flotte du joueur.
*/
let bateauxJoueur = [];
/**
	* Flotte adverse.
*/
let bateauxAdversaire = [];
// ------------------------------------------------------------------------------
// Phases de partie et liste des bateaux à placer
// ------------------------------------------------------------------------------

/**
	* Partie active.
*/
let partieEnCours = false;
/**
	* Phase de placement active.
*/
let phasePlacement = false;
/**
	* Case de départ du placement.
*/
let placementCaseDepart = null;
/**
	* Longueurs de bateaux à placer.
*/
let bateauxAplacer = [];
// ------------------------------------------------------------------------------
// Bateau courant, orientation et dimensions des cellules
// ------------------------------------------------------------------------------

/**
	* Index du bateau en cours de placement.
*/
let indexBateauActuel = 0;
/**
	* Orientation du bateau en placement.
*/
let orientationHorizontale = true;
/**
	* Taille courante d’une cellule en pixels.
*/
let tailleCase = 40;
/**
	* Ligne du dernier survol.
*/
let derniereSurvolLigne = -1;
// ------------------------------------------------------------------------------
// Coordonnée de survol et mode de ciblage IA
// ------------------------------------------------------------------------------

/**
	* Colonne du dernier survol.
*/
let derniereSurvolColonne = -1;
/**
	* Mode de décision courant de l’IA.
*/
let iaMode = MODE_RECHERCHE;
// ------------------------------------------------------------------------------
// Mémoire des impacts, curseurs de recherche et minuterie IA
// ------------------------------------------------------------------------------

/**
	* Impacts mémorisés dans le mode ponçage.
*/
let iaCasesTouchees = [];
/**
	* Premier index encore à examiner en recherche sur le damier.
*/
let iaIndexDiagonale = 0;
/**
	* Premier index encore à examiner en recherche séquentielle.
*/
let iaIndexSequentiel = 0;
/**
	* Minuterie de présentation du tir de l'IA, ou null hors attente.
*/
let minuterieTourIA = null;
/**
	* Affichage des bateaux adverses en mode débogage.
*/
let modeTriche = false;

// ==============================================================================
// Fonctions utilitaires
// ==============================================================================

// ------------------------------------------------------------------------------
// DOM et journaux
// ------------------------------------------------------------------------------

/**
	* Affiche un message de log avec prefixe [APP].
	*
	* @param {string} message Message a afficher
*/
function log(message) {
	console.log(`[APP] ${message}`);
}

/**
	* Recupere un element du DOM par son identifiant.
	*
	* @param {string} identifiant Identifiant de l element
	* @return {HTMLElement|null} Element trouve ou null
*/
function obtenirElement(identifiant) {
	const element = document.getElementById(identifiant);
	if (!element) {
		log(`ERREUR: Element non trouve: ${identifiant}`);
	}
	return element;
}

/**
	* Cree un element HTML avec une classe CSS.
	*
	* @param {string} balise Nom de la balise HTML
	* @param {string} classeCSS Classe CSS a appliquer
	* @return {HTMLElement} Element cree
*/
function creerElement(balise, classeCSS) {
	const element = document.createElement(balise);
	element.className = classeCSS;
	return element;
}

// ------------------------------------------------------------------------------
// Message d'état, écouteurs et journal des préférences
// ------------------------------------------------------------------------------

/**
	* Affiche un message de statut a l utilisateur.
	*
	* @param {string} texte Texte du message
*/
function afficherMessage(texte) {
	log(`Message: ${texte}`);
	const elementMessage = obtenirElement("message-statut");
	if (elementMessage) {
		elementMessage.textContent = texte;
	}
}

/**
	* Enregistre un écouteur sur un élément s'il existe.
	* @param {string} identifiant Identifiant DOM
	* @param {string} evenement Type d'événement
	* @param {Function} gestionnaire Fonction de traitement
*/
function ajouterEcouteurElement(identifiant, evenement, gestionnaire) {
	const element = obtenirElement(identifiant);
	if (element) {
		element.addEventListener(evenement, gestionnaire);
		log(`Ecouteur ${identifiant} OK`);
	}
}

/**
	* Journalise la sauvegarde ou le chargement des préférences.
	* @param {string} action Action effectuée
	* @param {Object} preferences Préférences utilisées
*/
function logPreferences(action, preferences) {
	const placement = preferences.placementAutomatique;
	const taille = preferences.tailleGrille;
	log(`Preferences ${action} - placement auto: ${placement}, taille: ${taille}`);
}

// ------------------------------------------------------------------------------
// Grille et coordonnées
// ------------------------------------------------------------------------------

/**
	* Cree une grille vide avec toutes les cases a ETAT_VIDE.
	*
	* @return {Array} Grille 2D initialisee
*/
function initialiserGrilleVide() {
	log(`Init grille ${tailleGrille}x${tailleGrille}`);
	const grille = [];
	for (let ligne = 0; ligne < tailleGrille; ligne++) {
		grille[ligne] = [];
		for (let colonne = 0; colonne < tailleGrille; colonne++) {
			grille[ligne][colonne] = ETAT_VIDE;
		}
	}
	return grille;
}

/**
	* Verifie si des coordonnees sont dans les limites de la grille.
	*
	* @param {number} ligne Numero de ligne
	* @param {number} colonne Numero de colonne
	* @return {boolean} True si coordonnees valides
*/
function coordonneesValides(ligne, colonne) {
	const ligneOk = ligne >= 0 && ligne < tailleGrille;
	const colonneOk = colonne >= 0 && colonne < tailleGrille;
	return ligneOk && colonneOk;
}

// ------------------------------------------------------------------------------
// Dimension des cellules et choix de la classe visuelle
// ------------------------------------------------------------------------------

/**
	* Calcule la taille optimale des cases selon la largeur de l ecran.
*/
function calculerTailleCase() {
	const largeurEcran = window.innerWidth;
	const margeSecurite = 40;
	const gapZoneJeu = 32;
	const paddingSection = 48;
	const paddingGrille = 16;
	const gapCases = 4;
	const espaceFixeParGrille = paddingSection + paddingGrille + (gapCases * (tailleGrille - 1));
	const largeurDisponible = largeurEcran - margeSecurite - gapZoneJeu - (espaceFixeParGrille * 2);
	const largeurParGrille = largeurDisponible / 2;
	tailleCase = Math.floor(largeurParGrille / tailleGrille);
	if (tailleCase > 60) tailleCase = 60;
	if (tailleCase < 10) tailleCase = 10;
	log(`Ecran: ${largeurEcran}px, taille case: ${tailleCase}px`);
}

/**
	* Détermine la classe visible selon l’état et le mode de jeu.
	* @param {number|string} etat État de la cellule
	* @param {string} conteneurId Identifiant de la grille
	* @return {string|null} Classe visible ou aucune
*/
function obtenirClasseEtat(etat, conteneurId) {
	if (etat === ETAT_BATEAU && conteneurId !== ID_GRILLE_JOUEUR && !modeTriche) return null;
	return CLASSES_ETAT.get(etat) || null;
}

// ------------------------------------------------------------------------------
// Application des états et branchement des événements des cellules
// ------------------------------------------------------------------------------

/**
	* Modifie uniquement la classe d’état lorsqu’elle change.
	* @param {HTMLElement} element Cellule existante
	* @param {number|string} etat État de la case
	* @param {string} conteneurId Identifiant de la grille
*/
function appliquerClasseEtat(element, etat, conteneurId) {
	const classeVoulue = obtenirClasseEtat(etat, conteneurId);
	for (const classe of CLASSES_ETAT.values()) {
		const doitAfficher = classe === classeVoulue;
		if (element.classList.contains(classe) !== doitAfficher) {
			element.classList.toggle(classe, doitAfficher);
		}
	}
}

/**
	* Synchronise les interactions avec la phase de jeu.
	* @param {HTMLElement} caseElement Cellule de grille
	* @param {string} conteneurId Identifiant de la grille
	* @param {boolean} cliquable Autorisation de cliquer
*/
function initialiserEcouteursCase(caseElement, conteneurId, cliquable) {
	if (cliquable) caseElement.addEventListener("click", gererClicCase);
	else caseElement.removeEventListener("click", gererClicCase);
	const survolActif = conteneurId === ID_GRILLE_JOUEUR && phasePlacement && !placementAutomatique;
	if (survolActif) {
		caseElement.addEventListener("mouseenter", gererSurvolCase);
		caseElement.addEventListener("mouseleave", effacerPreview);
	} else {
		caseElement.removeEventListener("mouseenter", gererSurvolCase);
		caseElement.removeEventListener("mouseleave", effacerPreview);
	}
}

// ------------------------------------------------------------------------------
// Synchronisation de l'état et des interactions d'une cellule
// ------------------------------------------------------------------------------

/**
	* Actualise une cellule lors de l’initialisation ou d’un changement de phase.
	* @param {HTMLElement} caseElement Cellule existante
	* @param {number|string} etat État actuel
	* @param {boolean} cliquable Possibilité de cliquer
	* @param {string} conteneurId Identifiant de la grille
*/
function actualiserCaseComplete(caseElement, etat, cliquable, conteneurId) {
	const dimension = `${tailleCase}px`;
	if (caseElement.style.width !== dimension) caseElement.style.width = dimension;
	if (caseElement.style.height !== dimension) caseElement.style.height = dimension;
	appliquerClasseEtat(caseElement, etat, conteneurId);
	initialiserEcouteursCase(caseElement, conteneurId, cliquable);
}

// ------------------------------------------------------------------------------
// Création des cellules et remplissage d'une ligne
// ------------------------------------------------------------------------------

/**
	* Crée une cellule avec ses coordonnées et ses interactions.
	* @param {number} ligne Numéro de ligne
	* @param {number} colonne Numéro de colonne
	* @param {number|string} etat État initial
	* @param {boolean} cliquable Possibilité de cliquer
	* @param {string} conteneurId Identifiant de la grille
	* @return {HTMLElement} Cellule créée
*/
function creerCaseElement(ligne, colonne, etat, cliquable, conteneurId) {
	const caseElement = creerElement("div", "case");
	caseElement.dataset.ligne = ligne;
	caseElement.dataset.colonne = colonne;
	actualiserCaseComplete(caseElement, etat, cliquable, conteneurId);
	return caseElement;
}

/**
	* Réutilise les cellules existantes ou crée celles qui manquent.
	* @param {HTMLElement} conteneur Conteneur de la grille
	* @param {string} conteneurId Identifiant de la grille
	* @param {Array} grille États de la grille
	* @param {boolean} cliquable Possibilité de cliquer
	* @param {number} ligne Numéro de ligne
*/
function remplirLigneGrille(conteneur, conteneurId, grille, cliquable, ligne) {
	for (let colonne = 0; colonne < tailleGrille; colonne++) {
		const etat = grille[ligne][colonne];
		const caseElement = conteneur.children[ligne * tailleGrille + colonne];
		if (caseElement) {
			actualiserCaseComplete(caseElement, etat, cliquable, conteneurId);
		} else {
			conteneur.appendChild(creerCaseElement(ligne, colonne, etat, cliquable, conteneurId));
		}
	}
}

// ------------------------------------------------------------------------------
// Actualisation ciblée des cellules modifiées
// ------------------------------------------------------------------------------

/**
	* Actualise uniquement les cellules désignées, sans reconstruction du DOM.
	* @param {string} conteneurId Identifiant de la grille
	* @param {Array} grille États de la grille
	* @param {Array} cases Coordonnées à actualiser
*/
function mettreAJourCases(conteneurId, grille, cases) {
	const conteneur = obtenirElement(conteneurId);
	for (const position of cases) {
		const { ligne, colonne } = position;
		const caseElement = conteneur.children[ligne * tailleGrille + colonne];
		appliquerClasseEtat(caseElement, grille[ligne][colonne], conteneurId);
	}
}

// ------------------------------------------------------------------------------
// Placement et tailles
// ------------------------------------------------------------------------------

/**
	* Calcule la taille d'un bateau selon la place restante.
	* @param {number} ratio Position relative du bateau
	* @param {number} tailleMin Taille minimale
	* @param {number} tailleMax Taille maximale
	* @param {number} casesRestantes Budget restant
	* @return {number} Taille calculée
*/
function calculerTailleBateau(ratio, tailleMin, tailleMax, casesRestantes) {
	let taille = Math.round(tailleMin + (tailleMax - tailleMin) * ratio);
	taille = Math.max(tailleMin, Math.min(tailleMax, taille));
	if (casesRestantes < taille) {
		taille = Math.max(tailleMin, casesRestantes);
	}
	return taille;
}

/**
	* Genere les tailles de bateaux a placer.
	*
	* @param {number} nombreBateaux Nombre de bateaux souhaite
	* @param {number} tailleMax Taille maximale d un bateau
	* @param {number} tailleMin Taille minimale d un bateau
	* @param {number} casesOccupees Nombre total de cases a occuper
	* @return {Array} Liste des tailles de bateaux
*/
function genererTaillesBateaux(nombreBateaux, tailleMax, tailleMin, casesOccupees) {
	const bateaux = [];
	let casesRestantes = casesOccupees;
	for (let index = 0; index < nombreBateaux; index++) {
		const ratio = 1 - (index / nombreBateaux);
		const taille = calculerTailleBateau(ratio, tailleMin, tailleMax, casesRestantes);
		if (taille >= tailleMin && casesRestantes >= taille) {
			bateaux.push(taille);
			casesRestantes -= taille;
		}
	}
	if (bateaux.length === 0) bateaux.push(tailleMin);
	return bateaux;
}

// ------------------------------------------------------------------------------
// Calcul de la flotte et coordonnées d'un bateau
// ------------------------------------------------------------------------------

/**
	* Calcule le nombre et tailles des bateaux selon la taille de grille.
	*
	* @return {Array} Liste des tailles de bateaux
*/
function calculerBateauxSelonGrille() {
	const surface = tailleGrille * tailleGrille;
	const casesOccupees = Math.round(surface * RATIO_OCCUPATION);
	const tailleMax = Math.max(TAILLE_MIN_BATEAU, Math.floor(tailleGrille / 2));
	const tailleMin = TAILLE_MIN_BATEAU;
	const tailleMoyenne = (tailleMax + tailleMin) / 2;
	const nombreBateaux = Math.max(1, Math.round(casesOccupees / tailleMoyenne));
	const bateaux = genererTaillesBateaux(nombreBateaux, tailleMax, tailleMin, casesOccupees);
	log(`Surface: ${surface}, cases occupees: ${casesOccupees}, bateaux: ${nombreBateaux}`);
	return bateaux;
}

/**
	* Construit la liste des cases occupees par un bateau.
	*
	* @param {number} ligne Ligne de depart
	* @param {number} colonne Colonne de depart
	* @param {number} taille Taille du bateau
	* @param {boolean} horizontal True si orientation horizontale
	* @return {Array} Liste des cases du bateau
*/
function construireCasesBateau(ligne, colonne, taille, horizontal) {
	const cases = [];
	for (let index = 0; index < taille; index++) {
		const caseLigne = horizontal ? ligne : ligne + index;
		const caseColonne = horizontal ? colonne + index : colonne;
		cases.push({ ligne: caseLigne, colonne: caseColonne });
	}
	return cases;
}

// ------------------------------------------------------------------------------
// Contrôle de placement et inscription du bateau dans la grille
// ------------------------------------------------------------------------------

/**
	* Verifie si un placement de bateau est valide.
	*
	* @param {Array} grille Grille a verifier
	* @param {Array} cases Cases a occuper
	* @return {boolean} True si placement valide
*/
function verifierPlacementValide(grille, cases) {
	for (let index = 0; index < cases.length; index++) {
		const coordonnees = cases[index];
		if (!coordonneesValides(coordonnees.ligne, coordonnees.colonne)) {
			return false;
		}
		if (grille[coordonnees.ligne][coordonnees.colonne] !== ETAT_VIDE) {
			return false;
		}
	}
	return true;
}

/**
	* Marque les cases d un bateau sur la grille.
	*
	* @param {Array} grille Grille a modifier
	* @param {Array} cases Cases a marquer
*/
function marquerCasesBateau(grille, cases) {
	for (let index = 0; index < cases.length; index++) {
		const coordonnees = cases[index];
		grille[coordonnees.ligne][coordonnees.colonne] = ETAT_BATEAU;
	}
}

// ------------------------------------------------------------------------------
// Choix aléatoire de la position et placement d'un bateau
// ------------------------------------------------------------------------------

/**
	* Genere une position aleatoire pour un bateau.
	*
	* @param {number} taille Taille du bateau
	* @return {Array} Liste des cases du bateau
*/
function genererPositionBateau(taille) {
	const horizontal = Math.random() < 0.5;
	const ligneMax = horizontal ? tailleGrille : tailleGrille - taille;
	const colonneMax = horizontal ? tailleGrille - taille : tailleGrille;
	const ligneDepart = Math.floor(Math.random() * ligneMax);
	const colonneDepart = Math.floor(Math.random() * colonneMax);
	return construireCasesBateau(ligneDepart, colonneDepart, taille, horizontal);
}

/**
	* Place un bateau de taille donnee sur la grille.
	*
	* @param {Array} grille Grille ou placer le bateau
	* @param {number} taille Taille du bateau
	* @return {Object} Bateau place avec ses cases
*/
function placerUnBateau(grille, taille) {
	let placementOk = false;
	let cases = [];
	while (!placementOk) {
		cases = genererPositionBateau(taille);
		placementOk = verifierPlacementValide(grille, cases);
	}
	marquerCasesBateau(grille, cases);
	return { cases: cases, coule: false };
}

// ------------------------------------------------------------------------------
// Placement automatique de la flotte et cas de grille unique
// ------------------------------------------------------------------------------

/**
	* Place tous les bateaux aleatoirement sur une grille.
	*
	* @param {Array} grille Grille ou placer les bateaux
	* @return {Array} Liste des bateaux places
*/
function placerBateauxAleatoire(grille) {
	const taillesBateaux = calculerBateauxSelonGrille();
	log(`Placement aleatoire: ${JSON.stringify(taillesBateaux)}`);
	const bateaux = [];
	for (let index = 0; index < taillesBateaux.length; index++) {
		const bateau = placerUnBateau(grille, taillesBateaux[index]);
		bateaux.push(bateau);
	}
	return bateaux;
}

/**
	* Place l'unique bateau d'une grille de taille un.
	* @param {Array} grille Grille du joueur ou de l'adversaire
	* @return {Array} Flotte composée du bateau unique
*/
function placerBateauUnique(grille) {
	grille[0][0] = ETAT_BATEAU;
	return [{ cases: [{ ligne: 0, colonne: 0 }], coule: false }];
}

// ------------------------------------------------------------------------------
// Prévisualisation et panneau
// ------------------------------------------------------------------------------

/**
	* Compare deux tailles en ordre décroissant.
	* @param {number} taillePremiere Première taille
	* @param {number} tailleSeconde Seconde taille
	* @return {number} Différence de tailles
*/
function comparerTaillesDecroissantes(taillePremiere, tailleSeconde) {
	return tailleSeconde - taillePremiere;
}

/**
	* Construit l'entrée de liste d'une taille de bateau.
	* @param {number} taille Taille du bateau
	* @param {number} nombre Nombre de bateaux
	* @return {HTMLElement} Élément de liste
*/
function creerItemBateauxRestants(taille, nombre) {
	const item = creerElement("li", "");
	const bateau = `bateau${nombre > 1 ? "x" : ""}`;
	const caseGrille = `case${taille > 1 ? "s" : ""}`;
	item.textContent = `${nombre} ${bateau} de ${taille} ${caseGrille}`;
	return item;
}

/**
	* Construit la liste des longueurs de bateaux à placer.
	* @param {Object} compteurParTaille Nombre de bateaux pour chaque taille
	* @return {HTMLElement} Liste des bateaux
*/
function construireListeBateauxRestants(compteurParTaille) {
	const liste = creerElement("ul", "");
	const tailles = Object.keys(compteurParTaille).map(Number).sort(comparerTaillesDecroissantes);
	for (const taille of tailles) {
		liste.appendChild(creerItemBateauxRestants(taille, compteurParTaille[taille]));
	}
	return liste;
}

// ------------------------------------------------------------------------------
// Contenu du panneau et comptage par taille de bateau
// ------------------------------------------------------------------------------

/**
	* Construit le contenu HTML du panneau de bateaux restants.
	*
	* @param {number} nombreTotal Nombre total de bateaux restants
	* @param {Object} compteurParTaille Compteur de bateaux par taille
	* @return {DocumentFragment} Fragment DOM du contenu
*/
function construireContenuPanneau(nombreTotal, compteurParTaille) {
	const conteneur = document.createDocumentFragment();
	const titre = creerElement("h3", "");
	titre.textContent = `${nombreTotal} bateau${nombreTotal > 1 ? "x" : ""} restant${nombreTotal > 1 ? "s" : ""}`;
	conteneur.appendChild(titre);
	conteneur.appendChild(construireListeBateauxRestants(compteurParTaille));
	return conteneur;
}

/**
	* Compte les bateaux par taille.
	*
	* @param {Array} bateaux Liste des tailles de bateaux
	* @return {Object} Compteur par taille
*/
function compterBateauxParTaille(bateaux) {
	const compteur = {};
	for (let index = 0; index < bateaux.length; index++) {
		const taille = bateaux[index];
		if (compteur[taille]) {
			compteur[taille]++;
		} else {
			compteur[taille] = 1;
		}
	}
	return compteur;
}

// ------------------------------------------------------------------------------
// Suppression des classes d'aperçu
// ------------------------------------------------------------------------------

/**
	* Retire les deux styles éventuels de prévisualisation.
	* @param {HTMLElement} caseElement Cellule à nettoyer
*/
function effacerClassePreview(caseElement) {
	caseElement.classList.remove(CLASSE_PREVIEW, CLASSE_PREVIEW_INVALIDE);
}

// ------------------------------------------------------------------------------
// Effacement, marquage et coordonnées de l'aperçu
// ------------------------------------------------------------------------------

/**
	* Efface la previsualisation du bateau.
*/
function effacerPreview() {
	const conteneur = obtenirElement(ID_GRILLE_JOUEUR);
	const casesPreview = conteneur.querySelectorAll(`.${CLASSE_PREVIEW}, .${CLASSE_PREVIEW_INVALIDE}`);
	casesPreview.forEach(effacerClassePreview);
}

/**
	* Applique le style de prévisualisation à l'index correspondant.
	* @param {Object} position Coordonnées de la cellule
	* @param {NodeList} toutesLesCases Cellules de la grille
	* @param {string} classePreview Classe CSS de prévisualisation
*/
function marquerCasePreview(position, toutesLesCases, classePreview) {
	const index = position.ligne * tailleGrille + position.colonne;
	if (index >= 0 && index < toutesLesCases.length) {
		toutesLesCases[index].classList.add(classePreview);
	}
}

/**
	* Construit les cases de previsualisation du bateau.
	*
	* @param {number} ligneDepart Ligne de depart
	* @param {number} colonneDepart Colonne de depart
	* @param {number} taille Taille du bateau
	* @return {Array|null} Cases du bateau ou null si invalide
*/
function construireCasesPreview(ligneDepart, colonneDepart, taille) {
	const cases = construireCasesBateau(ligneDepart, colonneDepart, taille, orientationHorizontale);
	return verifierPlacementValide(grilleJoueur, cases) ? cases : null;
}

// ------------------------------------------------------------------------------
// Consigne et visibilité du panneau des bateaux restants
// ------------------------------------------------------------------------------

/**
	* Affiche le bateau à placer et la commande de rotation.
*/
function afficherConsignePlacement() {
	const numeroBateau = indexBateauActuel + 1;
	const tailleBateau = bateauxAplacer[indexBateauActuel];
	afficherMessage(`Placez bateau ${numeroBateau} (taille ${tailleBateau}) - R pour pivoter`);
}

/**
	* Cache le panneau des bateaux restants.
*/
function cacherPanneauBateauxRestants() {
	const panneau = obtenirElement(ID_PANNEAU_RESTANTS);
	if (panneau) {
		panneau.style.display = "none";
	}
}

/**
	* Affiche le panneau listant les bateaux restants a placer.
*/
function afficherPanneauBateauxRestants() {
	const panneau = obtenirElement(ID_PANNEAU_RESTANTS);
	if (!panneau) return;
	const bateauxRestants = bateauxAplacer.slice(indexBateauActuel);
	if (bateauxRestants.length === 0) {
		panneau.style.display = "none";
		return;
	}
	panneau.style.display = "block";
	const compteurParTaille = compterBateauxParTaille(bateauxRestants);
	const contenu = construireContenuPanneau(bateauxRestants.length, compteurParTaille);
	panneau.replaceChildren();
	panneau.appendChild(contenu);
}

// ------------------------------------------------------------------------------
// État des bateaux
// ------------------------------------------------------------------------------

/**
	* Verifie si un bateau contient une case donnee.
	*
	* @param {Object} bateau Bateau a verifier
	* @param {number} ligne Ligne de la case
	* @param {number} colonne Colonne de la case
	* @return {boolean} True si le bateau contient la case
*/
function bateauContientCase(bateau, ligne, colonne) {
	for (let indexCase = 0; indexCase < bateau.cases.length; indexCase++) {
		if (bateau.cases[indexCase].ligne === ligne && bateau.cases[indexCase].colonne === colonne) {
			return true;
		}
	}
	return false;
}

/**
	* Recherche le bateau possédant la case indiquée.
	* @param {Array} bateaux Flotte cible
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
	* @return {Object|null} Bateau trouvé ou aucun
*/
function trouverBateau(bateaux, ligne, colonne) {
	for (const bateau of bateaux) {
		if (bateauContientCase(bateau, ligne, colonne)) return bateau;
	}
	return null;
}

// ------------------------------------------------------------------------------
// Détection de tous les impacts sur un bateau
// ------------------------------------------------------------------------------

/**
	* Verifie si toutes les cases d un bateau sont touchees.
	*
	* @param {Object} bateau Bateau a verifier
	* @param {Array} grille Grille contenant le bateau
	* @return {boolean} True si tout est touche
*/
function verifierToutTouche(bateau, grille) {
	for (let indexCase = 0; indexCase < bateau.cases.length; indexCase++) {
		const coordonnees = bateau.cases[indexCase];
		const etat = grille[coordonnees.ligne][coordonnees.colonne];
		if (etat === ETAT_BATEAU || etat === ETAT_VIDE) {
			return false;
		}
	}
	return true;
}

// ------------------------------------------------------------------------------
// Identification du naufrage dans les deux flottes
// ------------------------------------------------------------------------------

/**
	* Vérifie si l'impact a coulé un bateau de la flotte.
	* @param {Array} bateaux Liste des bateaux
	* @param {Array} grille Grille cible
	* @param {number} ligne Ligne de l'impact
	* @param {number} colonne Colonne de l'impact
	* @return {boolean} True si le bateau est coulé
*/
function verifierBateauCoule(bateaux, grille, ligne, colonne) {
	for (const bateau of bateaux) {
		if (bateau.coule || !bateauContientCase(bateau, ligne, colonne)) continue;
		if (verifierToutTouche(bateau, grille)) {
			bateau.coule = true;
			return true;
		}
	}
	return false;
}

/**
	* Verifie si un bateau du joueur est coule.
	*
	* @param {number} ligne Ligne du tir
	* @param {number} colonne Colonne du tir
	* @return {boolean} True si un bateau est coule
*/
function verifierBateauCouleJoueur(ligne, colonne) {
	return verifierBateauCoule(bateauxJoueur, grilleJoueur, ligne, colonne);
}

/**
	* Verifie si un bateau adverse est coule.
	*
	* @param {number} ligne Ligne du tir
	* @param {number} colonne Colonne du tir
	* @return {boolean} True si un bateau est coule
*/
function verifierBateauCouleAdversaire(ligne, colonne) {
	return verifierBateauCoule(bateauxAdversaire, grilleAdversaire, ligne, colonne);
}

// ------------------------------------------------------------------------------
// Marquage du naufrage et liste des cellules modifiées
// ------------------------------------------------------------------------------

/**
	* Marque toutes les cases du bateau qui vient de couler.
	* @param {Array} bateaux Liste des bateaux
	* @param {Array} grille Grille cible
	* @param {number} ligne Ligne du tir final
	* @param {number} colonne Colonne du tir final
*/
function marquerBateauCoule(bateaux, grille, ligne, colonne) {
	const bateau = trouverBateau(bateaux, ligne, colonne);
	if (!bateau) return;
	bateau.coule = true;
	for (const position of bateau.cases) {
		grille[position.ligne][position.colonne] = ETAT_COULE;
	}
}

/**
	* Identifie la seule case touchée ou toutes les cases du bateau nouvellement coulé.
	* @param {Array} bateaux Flotte cible
	* @param {number} ligne Ligne du tir
	* @param {number} colonne Colonne du tir
	* @param {number} resultat Résultat du tir
	* @return {Array} Coordonnées des cases modifiées
*/
function obtenirCasesTir(bateaux, ligne, colonne, resultat) {
	if (resultat === ETAT_COULE) {
		const bateau = trouverBateau(bateaux, ligne, colonne);
		if (bateau) return bateau.cases;
	}
	return [{ ligne: ligne, colonne: colonne }];
}

// ------------------------------------------------------------------------------
// Vérification de la destruction de la flotte
// ------------------------------------------------------------------------------

/**
	* Verifie si tous les bateaux sont coules.
	*
	* @param {Array} bateaux Liste des bateaux
	* @return {boolean} True si tous coules
*/
function tousCoules(bateaux) {
	for (let index = 0; index < bateaux.length; index++) {
		if (!bateaux[index].coule) return false;
	}
	return bateaux.length > 0;
}

// ------------------------------------------------------------------------------
// Directions et recherche IA
// ------------------------------------------------------------------------------

/**
	* Réinitialise la mémoire de l'IA au début d'une partie.
*/
function resetIA() {
	log("Reset IA");
	iaMode = MODE_RECHERCHE;
	iaCasesTouchees = [];
	iaIndexDiagonale = 0;
	iaIndexSequentiel = 0;
}

/**
	* Verifie si une case est libre pour l IA.
	*
	* @param {number} ligne Ligne a verifier
	* @param {number} colonne Colonne a verifier
	* @return {boolean} True si case libre
*/
function iaCaseLibre(ligne, colonne) {
	const etat = grilleJoueur[ligne][colonne];
	return etat === ETAT_VIDE || etat === ETAT_BATEAU;
}

// ------------------------------------------------------------------------------
// Recherche incrémentale sur le damier et les cases libres
// ------------------------------------------------------------------------------

/**
	* Recherche à partir du dernier index dont les prédécesseurs sont déjà examinés.
	* @param {number} indexDepart Position de départ
	* @param {boolean} diagonale Vrai pour limiter la recherche au damier
	* @return {Object} Index de la première case libre et coordonnées, ou fin de grille
*/
function iaChercherCaseDepuis(indexDepart, diagonale) {
	const nombreCases = tailleGrille * tailleGrille;
	for (let index = indexDepart; index < nombreCases; index++) {
		const ligne = Math.floor(index / tailleGrille);
		const colonne = index % tailleGrille;
		if (diagonale && (ligne + colonne) % 2 !== 0) continue;
		if (iaCaseLibre(ligne, colonne)) return { index, cible: { ligne, colonne } };
	}
	return { index: nombreCases, cible: null };
}

/**
	* Trouve une case libre sur le damier sans réexaminer les cases déjà écartées.
	* @return {Object|null} Coordonnées de la case ou null
*/
function iaTrouverCaseDiagonale() {
	const recherche = iaChercherCaseDepuis(iaIndexDiagonale, true);
	iaIndexDiagonale = recherche.index;
	return recherche.cible;
}

/**
	* Trouve la première case libre sans repartir systématiquement du début de la grille.
	* @return {Object|null} Coordonnées de la case ou null
*/
function iaTrouverPremiereCaseLibre() {
	const recherche = iaChercherCaseDepuis(iaIndexSequentiel, false);
	iaIndexSequentiel = recherche.index;
	return recherche.cible;
}

// ------------------------------------------------------------------------------
// Priorité au damier puis au parcours séquentiel
// ------------------------------------------------------------------------------

/**
	* Choisit une case en mode recherche (diagonale puis sequentiel).
	*
	* @return {Object|null} Coordonnees de la case ou null
*/
function iaChoisirCaseRecherche() {
	const caseDiagonale = iaTrouverCaseDiagonale();
	if (caseDiagonale !== null) return caseDiagonale;
	return iaTrouverPremiereCaseLibre();
}

// ------------------------------------------------------------------------------
// Case adjacente, validité et direction inverse
// ------------------------------------------------------------------------------

/**
	* Calcule la case adjacente dans une direction donnee.
	*
	* @param {Object} caseOrigine Case de depart
	* @param {number} direction Direction (1=haut, 2=bas, 3=gauche, 4=droite)
	* @return {Object} Coordonnees de la case adjacente
*/
function iaCalculerCaseAdjacente(caseOrigine, direction) {
	let nouvelleLigne = caseOrigine.ligne;
	let nouvelleColonne = caseOrigine.colonne;
	if (direction === 1) nouvelleLigne--;
	else if (direction === 2) nouvelleLigne++;
	else if (direction === 3) nouvelleColonne--;
	else if (direction === 4) nouvelleColonne++;
	return { ligne: nouvelleLigne, colonne: nouvelleColonne };
}

/**
	* Verifie si une case est valide et libre.
	*
	* @param {Object} caseTest Case a verifier
	* @return {boolean} True si case valide et libre
*/
function iaCaseValideEtLibre(caseTest) {
	if (!coordonneesValides(caseTest.ligne, caseTest.colonne)) return false;
	return iaCaseLibre(caseTest.ligne, caseTest.colonne);
}

/**
	* Retourne la direction opposee.
	*
	* @param {number} direction Direction actuelle
	* @return {number} Direction opposee
*/
function iaInverserDirection(direction) {
	if (direction === 1) return 2;
	if (direction === 2) return 1;
	if (direction === 3) return 4;
	if (direction === 4) return 3;
	return 0;
}

// ------------------------------------------------------------------------------
// Modale et configuration
// ------------------------------------------------------------------------------

/**
	* Construit le bouton de fermeture.
	* @return {HTMLElement} Bouton de fermeture
*/
function creerBoutonFermerModale() {
	const bouton = creerElement("button", "modale-bouton-fermer");
	bouton.textContent = "×";
	bouton.addEventListener("click", fermerModaleSansRelancer);
	return bouton;
}

/**
	* Construit le titre de la modale de fin.
	* @param {boolean} victoire Résultat de la partie
	* @return {HTMLElement} Titre de fin
*/
function creerTitreModale(victoire) {
	const titre = creerElement("h2", victoire ? "modale-titre--victoire" : "modale-titre--defaite");
	titre.textContent = victoire ? "Gagné" : "Perdu";
	return titre;
}

/**
	* Construit le bouton de relance et son événement.
	* @param {boolean} victoire Résultat de la partie
	* @return {HTMLElement} Bouton de relance
*/
function creerBoutonRelancerModale(victoire) {
	const bouton = creerElement("button", victoire ? "modale-bouton--victoire" : "modale-bouton--defaite");
	bouton.textContent = "OK";
	bouton.addEventListener("click", fermerModaleEtRelancer);
	return bouton;
}

/**
	* Retire une modale du document.
	* @param {HTMLElement} modale Modale à retirer
*/
function retirerModale(modale) {
	modale.remove();
}

// ------------------------------------------------------------------------------
// Gestion des modales et visibilité des zones
// ------------------------------------------------------------------------------

/**
	* Supprime toutes les modales existantes du DOM.
*/
function supprimerModalesExistantes() {
	const modales = document.querySelectorAll(SELECTEUR_MODALE);
	modales.forEach(retirerModale);
}

/**
	* Verifie si une modale est ouverte.
	*
	* @return {boolean} True si modale ouverte
*/
function modaleOuverte() {
	return document.querySelector(SELECTEUR_MODALE) !== null;
}

/**
	* Verifie si le menu de configuration est visible.
	*
	* @return {boolean} True si menu visible
*/
function menuVisible() {
	const menuConfig = obtenirElement(ID_MENU_CONFIG);
	return menuConfig && menuConfig.style.display !== "none";
}

/**
	* Alterne la visibilité du menu et de la zone de jeu.
	* @param {boolean} afficher True pour afficher la zone de jeu
*/
function basculerZoneJeu(afficher) {
	const menuConfig = obtenirElement(ID_MENU_CONFIG);
	const zoneJeu = obtenirElement(ID_ZONE_JEU);
	const zoneControles = obtenirElement(ID_ZONE_CONTROLES);
	if (menuConfig) menuConfig.style.display = afficher ? "none" : "flex";
	if (zoneJeu) zoneJeu.style.display = afficher ? "flex" : "none";
	if (zoneControles) zoneControles.style.display = afficher ? "flex" : "none";
}

// ------------------------------------------------------------------------------
// Lecture et application de la configuration du serveur
// ------------------------------------------------------------------------------

/**
	* Décode la configuration reçue.
	* @param {Response} reponse Réponse HTTP
	* @return {Promise} Configuration décodée
*/
function lireReponseConfig(reponse) {
	return reponse.json();
}

/**
	* Applique le mode triche du serveur.
	* @param {Object} config Configuration reçue
*/
function appliquerConfig(config) {
	const modePrecedent = modeTriche;
	modeTriche = config.triche || false;
	log(`Mode triche: ${modeTriche}`);
	if (modeTriche !== modePrecedent && grilleAdversaire.length > 0) {
		rendreGrille(ID_GRILLE_ADVERSE, grilleAdversaire, partieEnCours);
	}
}

/**
	* Journalise une erreur de chargement de la configuration.
	* @param {Error} erreur Erreur de chargement
*/
function logErreurConfig(erreur) {
	log(`Erreur chargement config: ${erreur}`);
}

// ------------------------------------------------------------------------------
// Lecture des préférences avant modification
// ------------------------------------------------------------------------------

/**
	* Lit les préférences existantes avant leur actualisation.
	* @return {Object} Préférences existantes ou objet vide
*/
function lirePreferencesPourSauvegarde() {
	try {
		const preferences = JSON.parse(localStorage.getItem(CLE_PREFERENCES));
		if (preferences && typeof preferences === "object" && !Array.isArray(preferences)) return preferences;
	} catch (erreur) {
		log(`Erreur lecture preferences: ${erreur}`);
	}
	return {};
}

// ------------------------------------------------------------------------------
// Focus et sélection du champ de dimension
// ------------------------------------------------------------------------------

/**
	* Met le focus sur l input de taille de grille.
*/
function focusInputTaille() {
	const inputTaille = obtenirElement(ID_INPUT_TAILLE);
	if (inputTaille) {
		inputTaille.focus();
		inputTaille.select();
	}
}

// ==============================================================================
// Fonctions utilitaires principales
// ==============================================================================

// ------------------------------------------------------------------------------
// Rendu et placement
// ------------------------------------------------------------------------------

/**
	* Synchronise une grille à l’initialisation ou lors d’un changement de phase.
	* @param {string} conteneurId Identifiant du conteneur
	* @param {Array} grille Grille à afficher
	* @param {boolean} cliquable Possibilité de cliquer
*/
function rendreGrille(conteneurId, grille, cliquable) {
	log(`Rendu grille: ${conteneurId}`);
	const conteneur = obtenirElement(conteneurId);
	const interactionActive = cliquable && (conteneurId !== ID_GRILLE_ADVERSE || minuterieTourIA === null);
	conteneur.classList.toggle(CLASSE_GRILLE_INTERACTIVE, interactionActive);
	const tailleCSS = `repeat(${tailleGrille}, ${tailleCase}px)`;
	if (conteneur.style.gridTemplateColumns !== tailleCSS) conteneur.style.gridTemplateColumns = tailleCSS;
	if (conteneur.style.gridTemplateRows !== tailleCSS) conteneur.style.gridTemplateRows = tailleCSS;
	if (conteneur.children.length !== tailleGrille * tailleGrille) conteneur.replaceChildren();
	for (let ligne = 0; ligne < tailleGrille; ligne++) {
		remplirLigneGrille(conteneur, conteneurId, grille, cliquable, ligne);
	}
}

/**
	* Affiche la previsualisation du bateau a placer.
	*
	* @param {number} ligne Ligne de depart
	* @param {number} colonne Colonne de depart
*/
function afficherPreview(ligne, colonne) {
	effacerPreview();
	const tailleBateau = bateauxAplacer[indexBateauActuel];
	const cases = construireCasesPreview(ligne, colonne, tailleBateau);
	const conteneur = obtenirElement(ID_GRILLE_JOUEUR);
	const toutesLesCases = conteneur.querySelectorAll(".case");
	const positions = construireCasesBateau(ligne, colonne, tailleBateau, orientationHorizontale);
	const classePreview = cases !== null ? CLASSE_PREVIEW : CLASSE_PREVIEW_INVALIDE;
	for (const position of positions) {
		marquerCasePreview(position, toutesLesCases, classePreview);
	}
}

// ------------------------------------------------------------------------------
// Survol, rotation et initialisation du placement
// ------------------------------------------------------------------------------

/**
	* Gere le survol d une case pendant le placement.
	*
	* @param {Event} evenement Evenement mouseenter
*/
function gererSurvolCase(evenement) {
	if (!phasePlacement || placementAutomatique) return;
	const caseElement = evenement.target;
	const ligne = parseInt(caseElement.dataset.ligne);
	const colonne = parseInt(caseElement.dataset.colonne);
	derniereSurvolLigne = ligne;
	derniereSurvolColonne = colonne;
	afficherPreview(ligne, colonne);
}

/**
	* Change l orientation du bateau a placer.
*/
function pivoterBateau() {
	orientationHorizontale = !orientationHorizontale;
	log(`Orientation: ${(orientationHorizontale ? "horizontale" : "verticale")}`);
	afficherMessage(`Orientation: ${(orientationHorizontale ? "horizontale" : "verticale")}`);
	if (derniereSurvolLigne >= 0 && derniereSurvolColonne >= 0) {
		afficherPreview(derniereSurvolLigne, derniereSurvolColonne);
	}
}

/**
	* Initialise la liste des bateaux a placer manuellement.
*/
function initialiserBateauxAplacer() {
	log(`Init bateaux a placer - taille grille: ${tailleGrille}`);
	bateauxAplacer = calculerBateauxSelonGrille();
	log(`Bateaux a placer: ${JSON.stringify(bateauxAplacer)}`);
	indexBateauActuel = 0;
	orientationHorizontale = true;
}

// ------------------------------------------------------------------------------
// Démarrage du placement automatique ou manuel
// ------------------------------------------------------------------------------

/**
	* Place un bateau unique pour une grille 1x1.
*/
function placerBateauCasUnique() {
	log("Cas unique 1x1 - placement automatique");
	bateauxJoueur = placerBateauUnique(grilleJoueur);
	rendreGrille(ID_GRILLE_JOUEUR, grilleJoueur, true);
	finirPhasePlacement();
}

/**
	* Place la flotte du joueur et commence la partie.
*/
function demarrerPlacementAutomatique() {
	bateauxJoueur = placerBateauxAleatoire(grilleJoueur);
	rendreGrille(ID_GRILLE_JOUEUR, grilleJoueur, true);
	finirPhasePlacement();
}

/**
	* Demarre la phase de placement des bateaux.
*/
function demarrerPhasePlacement() {
	log(`Phase placement - auto: ${placementAutomatique}`);
	phasePlacement = true;
	partieEnCours = false;
	if (tailleGrille === 1) return placerBateauCasUnique();
	if (placementAutomatique) {
		demarrerPlacementAutomatique();
	} else {
		rendreGrille(ID_GRILLE_JOUEUR, grilleJoueur, true);
		afficherPanneauBateauxRestants();
		afficherConsignePlacement();
	}
}

// ------------------------------------------------------------------------------
// Validation du placement manuel et distribution du clic
// ------------------------------------------------------------------------------

/**
	* Place un bateau manuellement sur la grille du joueur.
	*
	* @param {Array} cases Cases du bateau a placer
*/
function placerBateauManuel(cases) {
	log(`Bateau place: ${JSON.stringify(cases)}`);
	marquerCasesBateau(grilleJoueur, cases);
	bateauxJoueur.push({ cases: cases, coule: false });
	effacerPreview();
	mettreAJourCases(ID_GRILLE_JOUEUR, grilleJoueur, cases);
	indexBateauActuel++;
	if (indexBateauActuel >= bateauxAplacer.length) {
		cacherPanneauBateauxRestants();
		finirPhasePlacement();
	} else {
		afficherPanneauBateauxRestants();
		afficherConsignePlacement();
	}
}

/**
	* Gere le clic sur une case pendant la phase de placement.
	*
	* @param {number} ligne Ligne cliquee
	* @param {number} colonne Colonne cliquee
*/
function gererClicPlacement(ligne, colonne) {
	log(`Clic placement [${ligne},${colonne}]`);
	const tailleBateau = bateauxAplacer[indexBateauActuel];
	const cases = construireCasesPreview(ligne, colonne, tailleBateau);
	if (cases === null) {
		afficherMessage("Position invalide !");
		return;
	}
	placerBateauManuel(cases);
}

// ------------------------------------------------------------------------------
// Transition du placement vers le combat
// ------------------------------------------------------------------------------

/**
	* Termine la phase de placement et demarre la partie.
*/
function finirPhasePlacement() {
	log("Fin placement - Debut partie");
	phasePlacement = false;
	partieEnCours = true;
	if (tailleGrille === 1) {
		bateauxAdversaire = placerBateauUnique(grilleAdversaire);
	} else {
		bateauxAdversaire = placerBateauxAleatoire(grilleAdversaire);
	}
	resetIA();
	rendreGrille(ID_GRILLE_JOUEUR, grilleJoueur, false);
	rendreGrille(ID_GRILLE_ADVERSE, grilleAdversaire, true);
	afficherMessage("Tirez sur la grille adverse !");
}

// ------------------------------------------------------------------------------
// Tours de jeu
// ------------------------------------------------------------------------------

/**
	* Vérifie si une case correspond à un impact encore non résolu.
	* @param {Object} caseTest Coordonnées de la case
	* @return {boolean} Vrai si la case est touchée et non coulée
*/
function iaCaseTouchee(caseTest) {
	const { ligne, colonne } = caseTest;
	return coordonneesValides(ligne, colonne) && grilleJoueur[ligne][colonne] === ETAT_TOUCHE;
}

/**
	* Parcourt les impacts connus dans une direction, sans viser de nouveau une case déjà touchée.
	* @param {Object} caseOrigine Point de départ
	* @param {number} direction Direction à suivre
	* @return {Object} Première case après les impacts, nombre d'impacts traversés
*/
function iaParcourirDirection(caseOrigine, direction) {
	let caseSuivante = iaCalculerCaseAdjacente(caseOrigine, direction);
	let nombreTouches = 0;
	while (iaCaseTouchee(caseSuivante)) {
		nombreTouches++;
		caseSuivante = iaCalculerCaseAdjacente(caseSuivante, direction);
	}
	return { caseSuivante, nombreTouches };
}

// ------------------------------------------------------------------------------
// IA - Priorité aux alignements
// ------------------------------------------------------------------------------

/**
	* Calcule une seule fois les quatre prolongements d'un impact.
	* @param {Object} caseOrigine Impact mémorisé
	* @return {Array} Parcours indexés par direction
*/
function iaCalculerParcoursImpact(caseOrigine) {
	const parcoursParDirection = [];
	for (const direction of DIRECTIONS_RECHERCHE) {
		parcoursParDirection[direction] = iaParcourirDirection(caseOrigine, direction);
	}
	return parcoursParDirection;
}

/**
	* Évalue une cible suivant le nombre d'impacts alignés déjà observés.
	* @param {Array} parcoursParDirection Parcours préalablement calculés
	* @param {number} direction Direction à examiner
	* @return {Object|null} Cible libre et score d'alignement
*/
function iaEvaluerDirection(parcoursParDirection, direction) {
	const parcours = parcoursParDirection[direction];
	if (!iaCaseValideEtLibre(parcours.caseSuivante)) return null;
	const inverse = parcoursParDirection[iaInverserDirection(direction)];
	const score = parcours.nombreTouches + inverse.nombreTouches;
	return { cible: parcours.caseSuivante, score };
}

/**
	* Privilégie la prolongation d'un alignement d'impacts observés.
	* @param {Object} caseOrigine Impact mémorisé
	* @return {Object|null} Meilleur tir autour de cet impact
*/
function iaChoisirCibleDepuisImpact(caseOrigine) {
	let meilleurCandidat = null;
	const parcoursParDirection = iaCalculerParcoursImpact(caseOrigine);
	for (const direction of DIRECTIONS_RECHERCHE) {
		const candidat = iaEvaluerDirection(parcoursParDirection, direction);
		if (candidat && (!meilleurCandidat || candidat.score > meilleurCandidat.score)) {
			meilleurCandidat = candidat;
		}
	}
	return meilleurCandidat ? meilleurCandidat.cible : null;
}

// ------------------------------------------------------------------------------
// Poursuite des impacts et choix du mode de recherche
// ------------------------------------------------------------------------------

/**
	* Termine en priorité les cibles non résolues, de la plus ancienne à la plus récente.
	* @return {Object|null} Coordonnées du prochain tir
*/
function iaChoisirCasePoncage() {
	for (const impact of iaCasesTouchees) {
		const cible = iaChoisirCibleDepuisImpact(impact);
		if (cible) return cible;
	}
	return iaChoisirCaseRecherche();
}

/**
	* Choisit la prochaine case a tirer pour l IA.
	*
	* @return {Object|null} Coordonnees de la case ou null
*/
function iaChoisirCase() {
	log(`IA choisit case - mode: ${(iaMode === MODE_RECHERCHE ? "RECHERCHE" : "PONCAGE")}`);
	if (iaMode === MODE_RECHERCHE) {
		return iaChoisirCaseRecherche();
	} else {
		return iaChoisirCasePoncage();
	}
}

// ------------------------------------------------------------------------------
// Conservation des impacts non résolus
// ------------------------------------------------------------------------------

/**
	* Conserve tous les impacts non résolus ; retire uniquement ceux d'un bateau coulé.
	* @param {number} resultat Résultat du tir
	* @param {Object} caseTiree Coordonnées du tir
*/
function iaMettreAJourEtat(resultat, caseTiree) {
	log(`IA MAJ etat - resultat: ${resultat}`);
	if (resultat === ETAT_TOUCHE) iaCasesTouchees.push(caseTiree);
	if (resultat === ETAT_COULE) iaCasesTouchees = iaCasesTouchees.filter(iaCaseTouchee);
	iaMode = iaCasesTouchees.length > 0 ? MODE_PONCAGE : MODE_RECHERCHE;
}

// ------------------------------------------------------------------------------
// Calcul du résultat des tirs et message de l'IA
// ------------------------------------------------------------------------------

/**
	* Calcule le résultat d'un tir et marque la grille visée.
	* @param {Array} grille Grille cible
	* @param {Array} bateaux Flotte cible
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
	* @return {number} État du tir
*/
function calculerTirSurGrille(grille, bateaux, ligne, colonne) {
	if (grille[ligne][colonne] !== ETAT_BATEAU) {
		grille[ligne][colonne] = ETAT_EAU;
		return ETAT_EAU;
	}
	grille[ligne][colonne] = ETAT_TOUCHE;
	if (verifierBateauCoule(bateaux, grille, ligne, colonne)) {
		marquerBateauCoule(bateaux, grille, ligne, colonne);
		return ETAT_COULE;
	}
	return ETAT_TOUCHE;
}

/**
	* Calcule le resultat d un tir sur la grille adverse.
	*
	* @param {number} ligne Ligne du tir
	* @param {number} colonne Colonne du tir
	* @return {number} Resultat du tir (ETAT_EAU, ETAT_TOUCHE, ETAT_COULE)
*/
function calculerResultatTir(ligne, colonne) {
	return calculerTirSurGrille(grilleAdversaire, bateauxAdversaire, ligne, colonne);
}

/**
	* Affiche le message correspondant au resultat du tir IA.
	*
	* @param {number} resultat Resultat du tir
*/
function afficherMessageIA(resultat) {
	if (MESSAGES_TIR_IA.has(resultat)) afficherMessage(MESSAGES_TIR_IA.get(resultat));
}

// ------------------------------------------------------------------------------
// Présentation du résultat du tir joueur
// ------------------------------------------------------------------------------

/**
	* Affiche le message correspondant au resultat du tir.
	*
	* @param {number} resultat Resultat du tir
*/
function afficherResultatTir(resultat) {
	if (MESSAGES_TIR_JOUEUR.has(resultat)) afficherMessage(MESSAGES_TIR_JOUEUR.get(resultat));
}

// ------------------------------------------------------------------------------
// Navigation et préférences
// ------------------------------------------------------------------------------

/**
	* Affiche la modale de fin de partie.
	*
	* @param {boolean} victoire True si le joueur a gagne
*/
function afficherModaleFinPartie(victoire) {
	log(`Affichage modale fin de partie - victoire: ${victoire}`);
	supprimerModalesExistantes();
	const overlay = creerElement("div", "modale-overlay");
	const modale = creerElement("div", "modale");
	modale.appendChild(creerBoutonFermerModale());
	modale.appendChild(creerTitreModale(victoire));
	modale.appendChild(creerBoutonRelancerModale(victoire));
	overlay.appendChild(modale);
	document.body.appendChild(overlay);
}

/**
	* Verifie si la partie est terminee.
*/
function verifierFinPartie() {
	const joueurPerdu = tousCoules(bateauxJoueur);
	const adversairePerdu = tousCoules(bateauxAdversaire);
	if (joueurPerdu) {
		partieEnCours = false;
		afficherModaleFinPartie(false);
	}
	if (adversairePerdu) {
		partieEnCours = false;
		afficherModaleFinPartie(true);
	}
	if (!partieEnCours) obtenirElement(ID_GRILLE_ADVERSE).classList.remove(CLASSE_GRILLE_INTERACTIVE);
}

/**
	* Ferme la modale et relance une nouvelle partie.
*/
function fermerModaleEtRelancer() {
	supprimerModalesExistantes();
	demarrerNouvellePartie();
}

// ------------------------------------------------------------------------------
// Fermeture de la modale, navigation et chargement de configuration
// ------------------------------------------------------------------------------

/**
	* Ferme la modale sans relancer de partie.
*/
function fermerModaleSansRelancer() {
	supprimerModalesExistantes();
}

/**
	* Met a jour le mode de placement selon le switch.
*/
function mettreAJourPlacementAutomatique() {
	const switchPlacement = obtenirElement(ID_SWITCH_PLACEMENT);
	placementAutomatique = switchPlacement ? switchPlacement.checked : true;
	log(`Placement auto mis a jour: ${placementAutomatique}`);
}

/**
	* Affiche la zone de jeu et cache le menu.
*/
function afficherZoneJeu() {
	log("Affichage zone jeu");
	basculerZoneJeu(true);
}

/**
	* Retourne au menu de configuration.
*/
function retourMenu() {
	annulerTourIA();
	log("Retour menu");
	basculerZoneJeu(false);
	partieEnCours = false;
	focusInputTaille();
}

/**
	* Charge la configuration depuis le serveur.
*/
function chargerConfig() {
	log("Chargement config serveur");
	fetch("/api/config").then(lireReponseConfig).then(appliquerConfig).catch(logErreurConfig);
}

// ------------------------------------------------------------------------------
// Sauvegarde et restauration des préférences
// ------------------------------------------------------------------------------

/**
	* Sauvegarde les preferences dans le localStorage.
*/
function sauvegarderPreferences() {
	const switchPlacement = obtenirElement(ID_SWITCH_PLACEMENT);
	const inputTaille = obtenirElement(ID_INPUT_TAILLE);
	const preferences = lirePreferencesPourSauvegarde();
	preferences.placementAutomatique = switchPlacement ? switchPlacement.checked : true;
	preferences.tailleGrille = inputTaille ? parseInt(inputTaille.value) || TAILLE_GRILLE_DEFAUT : TAILLE_GRILLE_DEFAUT;
	localStorage.setItem(CLE_PREFERENCES, JSON.stringify(preferences));
	logPreferences("sauvegardees", preferences);
}

/**
	* Charge les preferences depuis le localStorage.
*/
function chargerPreferences() {
	const donnees = localStorage.getItem(CLE_PREFERENCES);
	if (donnees) {
		const preferences = JSON.parse(donnees);
		const switchPlacement = obtenirElement(ID_SWITCH_PLACEMENT);
		const inputTaille = obtenirElement(ID_INPUT_TAILLE);
		if (switchPlacement && preferences.placementAutomatique !== undefined) {
			switchPlacement.checked = preferences.placementAutomatique;
		}
		if (inputTaille && preferences.tailleGrille !== undefined) {
			inputTaille.value = preferences.tailleGrille;
		}
		logPreferences("chargees", preferences);
	}
}

// ==============================================================================
// Fonctions principales
// ==============================================================================

// ------------------------------------------------------------------------------
// Jouer et lancer
// ------------------------------------------------------------------------------

/**
	* Annule la réponse différée lorsqu'une partie est quittée ou réinitialisée.
*/
function annulerTourIA() {
	if (minuterieTourIA !== null) clearTimeout(minuterieTourIA);
	minuterieTourIA = null;
}

/**
	* Affiche un tir calculé et journalise la durée totale réelle.
	* @param {Object} tir Résultat et cases déjà calculés
	* @param {number} debutTour Instant du tir valide du joueur
*/
function terminerTourIA(tir, debutTour) {
	minuterieTourIA = null;
	if (!partieEnCours) return;
	afficherTirIA(tir);
	obtenirElement(ID_GRILLE_ADVERSE).classList.toggle(CLASSE_GRILLE_INTERACTIVE, partieEnCours);
	log(`Durée totale du tour : ${(performance.now() - debutTour).toFixed(3)} ms`);
}

/**
	* Attend uniquement le temps de tour qui reste après le calcul.
	* @param {Object} tir Résultat préparé du tir
	* @param {number} debutTour Instant du tir valide du joueur
*/
function planifierReponseIA(tir, debutTour) {
	const tempsRestant = Math.max(0, DUREE_TOUR_IA - (performance.now() - debutTour));
	if (tempsRestant === 0) {
		terminerTourIA(tir, debutTour);
		return;
	}
	minuterieTourIA = setTimeout(terminerTourIA, tempsRestant, tir, debutTour);
	obtenirElement(ID_GRILLE_ADVERSE).classList.remove(CLASSE_GRILLE_INTERACTIVE);
}

// ------------------------------------------------------------------------------
// Jouer et lancer - calcul de l'IA
// ------------------------------------------------------------------------------

/**
	* Calcule le tir de l'IA puis compense la durée réelle du calcul.
	* @param {number} debutTour Instant du tir valide du joueur
*/
function tourIA(debutTour) {
	const debutCalcul = performance.now();
	log("=== TOUR IA ===");
	const caseIA = iaChoisirCase();
	if (caseIA === null) {
		log("IA: plus de case disponible");
		return;
	}
	const tir = preparerTirIA(caseIA.ligne, caseIA.colonne);
	log(`Calcul IA : ${(performance.now() - debutCalcul).toFixed(3)} ms`);
	planifierReponseIA(tir, debutTour);
}

/**
	* Calcule le résultat et l'état de l'IA avant l'attente de présentation.
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
	* @return {Object} Résultat du tir et cases modifiées
*/
function preparerTirIA(ligne, colonne) {
	log(`IA tire [${ligne},${colonne}]`);
	const resultat = calculerTirSurGrille(grilleJoueur, bateauxJoueur, ligne, colonne);
	iaMettreAJourEtat(resultat, { ligne: ligne, colonne: colonne });
	const casesModifiees = obtenirCasesTir(bateauxJoueur, ligne, colonne, resultat);
	return { resultat, casesModifiees };
}

// ------------------------------------------------------------------------------
// Jouer et lancer - présentation de l'IA
// ------------------------------------------------------------------------------

/**
	* Présente uniquement les changements du tir et vérifie la fin de partie.
	* @param {Object} tir Résultat du tir et cases modifiées
*/
function afficherTirIA(tir) {
	mettreAJourCases(ID_GRILLE_JOUEUR, grilleJoueur, tir.casesModifiees);
	afficherMessageIA(tir.resultat);
	verifierFinPartie();
}

/**
	* Exécute directement un tir de l'IA.
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
*/
function effectuerTirIA(ligne, colonne) {
	afficherTirIA(preparerTirIA(ligne, colonne));
}

// ------------------------------------------------------------------------------
// Validation du tir joueur et déclenchement de la réponse IA
// ------------------------------------------------------------------------------

/**
	* Autorise un tir seulement si aucune réponse IA n'est en attente et si la case est libre.
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
	* @return {boolean} Vrai si le joueur peut tirer
*/
function verifierTirJoueur(ligne, colonne) {
	if (minuterieTourIA !== null) return false;
	const caseActuelle = grilleAdversaire[ligne][colonne];
	if (caseActuelle === ETAT_VIDE || caseActuelle === ETAT_BATEAU) return true;
	afficherMessage("Case deja jouee !");
	return false;
}

/**
	* Effectue un tir du joueur puis lance le calcul du tour de l'IA.
	* @param {number} ligne Ligne visée
	* @param {number} colonne Colonne visée
*/
function effectuerTir(ligne, colonne) {
	log(`Tir [${ligne},${colonne}]`);
	if (!verifierTirJoueur(ligne, colonne)) return;
	const debutTour = performance.now();
	const resultat = calculerResultatTir(ligne, colonne);
	const casesModifiees = obtenirCasesTir(bateauxAdversaire, ligne, colonne, resultat);
	mettreAJourCases(ID_GRILLE_ADVERSE, grilleAdversaire, casesModifiees);
	afficherResultatTir(resultat);
	verifierFinPartie();
	if (partieEnCours) tourIA(debutTour);
}

// ------------------------------------------------------------------------------
// Distribution du clic selon la phase de jeu
// ------------------------------------------------------------------------------

/**
	* Gere le clic sur une case de grille.
	*
	* @param {Event} evenement Evenement click
*/
function gererClicCase(evenement) {
	log("Clic case");
	const caseElement = evenement.target;
	const ligne = parseInt(caseElement.dataset.ligne);
	const colonne = parseInt(caseElement.dataset.colonne);
	if (phasePlacement) {
		gererClicPlacement(ligne, colonne);
		return;
	}
	if (!partieEnCours) {
		log("Partie non en cours");
		return;
	}
	effectuerTir(ligne, colonne);
}

// ------------------------------------------------------------------------------
// Réinitialisation de la partie et lancement depuis le menu
// ------------------------------------------------------------------------------

/**
	* Demarre une nouvelle partie.
*/
function demarrerNouvellePartie() {
	annulerTourIA();
	log("=== NOUVELLE PARTIE ===");
	mettreAJourPlacementAutomatique();
	grilleJoueur = initialiserGrilleVide();
	grilleAdversaire = initialiserGrilleVide();
	bateauxJoueur = [];
	bateauxAdversaire = [];
	initialiserBateauxAplacer();
	cacherPanneauBateauxRestants();
	effacerPreview();
	rendreGrille(ID_GRILLE_JOUEUR, grilleJoueur, true);
	rendreGrille(ID_GRILLE_ADVERSE, grilleAdversaire, false);
	demarrerPhasePlacement();
}

/**
	* Lance une partie depuis le menu de configuration.
*/
function lancerPartieDepuisMenu() {
	log("=== LANCEMENT PARTIE ===");
	const inputTaille = obtenirElement(ID_INPUT_TAILLE);
	const switchPlacement = obtenirElement(ID_SWITCH_PLACEMENT);
	tailleGrille = parseInt(inputTaille.value) || TAILLE_GRILLE_DEFAUT;
	if (tailleGrille < TAILLE_GRILLE_MIN) tailleGrille = TAILLE_GRILLE_MIN;
	if (tailleGrille > TAILLE_GRILLE_MAX) tailleGrille = TAILLE_GRILLE_MAX;
	placementAutomatique = switchPlacement ? switchPlacement.checked : true;
	log(`Taille grille: ${tailleGrille}`);
	log(`Placement auto: ${placementAutomatique}`);
	calculerTailleCase();
	afficherZoneJeu();
	demarrerNouvellePartie();
}

// ------------------------------------------------------------------------------
// Raccourcis clavier et branchement des écouteurs
// ------------------------------------------------------------------------------

/**
	* Traite la validation par la touche Entrée.
*/
function gererToucheEntree() {
	if (modaleOuverte()) {
		fermerModaleEtRelancer();
	} else if (menuVisible()) {
		lancerPartieDepuisMenu();
	}
}

/**
	* Gere les touches clavier.
	*
	* @param {KeyboardEvent} evenement Evenement clavier
*/
function gererToucheClavier(evenement) {
	if (evenement.key === "r" || evenement.key === "R") {
		if (phasePlacement && !placementAutomatique) pivoterBateau();
	}
	if (evenement.key === "Enter") gererToucheEntree();
	if (evenement.key === "Escape" && modaleOuverte()) fermerModaleSansRelancer();
}

/**
	* Initialise tous les ecouteurs d evenements.
*/
function initialiserEcouteurs() {
	log("Init ecouteurs");
	ajouterEcouteurElement("bouton-commencer", "click", lancerPartieDepuisMenu);
	ajouterEcouteurElement("bouton-nouvelle-partie", "click", retourMenu);
	ajouterEcouteurElement(ID_SWITCH_PLACEMENT, "change", sauvegarderPreferences);
	ajouterEcouteurElement(ID_INPUT_TAILLE, "change", sauvegarderPreferences);
	document.addEventListener("keydown", gererToucheClavier);
	log("Ecouteur clavier OK");
}

// ------------------------------------------------------------------------------
// Initialisation de l'application
// ------------------------------------------------------------------------------

/**
	* Initialise l application au chargement.
*/
function initialiserApplication() {
	log("=== INIT APP ===");
	chargerConfig();
	chargerPreferences();
	initialiserEcouteurs();
	focusInputTaille();
}

// ==============================================================================
// Main
// ==============================================================================

/**
	* Point d entree de l application.
*/
function main() {
	log("DOMContentLoaded");
	initialiserApplication();
}

// ==============================================================================
// Lancement du programme
// ==============================================================================

document.addEventListener("DOMContentLoaded", main);
