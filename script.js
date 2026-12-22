
const SUPABASE_URL = "COLLE_ICI_TON_URL_SUPABASE";
const SUPABASE_ANON_KEY = "COLLE_ICI_TA_CLE_ANON_SUPABASE";

const joueurs = [
    "Maïwenn",
    "Peggy",
    "Frédéric",
    "Naïa",
    "Eurydice",
    "Virginie",
    "Willyana",
    "Emmanuel",
    "Anne-Sophie",
    "Annie",
    "Jean",
    "Paul"
];

const questions = [
    // DOSSIERS FAMILIAUX
    "Qui est le plus susceptible de balancer un dossier sur quelqu'un ?",
    "Qui est le plus susceptible de rire au mauvais moment ?",
    "Qui est le plus susceptible de mentir et de se faire griller ?",
    "Qui est le plus susceptible de faire une gaffe devant tout le monde ?",
    "Qui est le plus susceptible de bouder pour rien ?",
    "Qui est le plus susceptible de raconter les secrets de la famille ?",
    "Qui est le plus susceptible de commencer une dispute ?",
    "Qui est le plus susceptible de ne jamais reconnaître ses torts ?",
    "Qui est le plus susceptible de parler pendant des heures ?",
    "Qui est le plus susceptible de faire rire toute la famille ?",

    // VIE QUOTIDIENNE
    "Qui est le plus susceptible d'arriver en retard ?",
    "Qui est le plus susceptible de perdre ses clés ?",
    "Qui est le plus susceptible de passer sa journée sur son téléphone ?",
    "Qui est le plus susceptible de dépenser tout son argent ?",
    "Qui est le plus susceptible de s'endormir devant la télé ?",
    "Qui est le plus susceptible de commander à manger au lieu de cuisiner ?",
    "Qui est le plus susceptible de dire « j'arrive » alors qu'il n'est pas prêt ?",
    "Qui est le plus susceptible d'oublier un anniversaire ?",
    "Qui est le plus susceptible de faire les magasins pendant des heures ?",
    "Qui est le plus susceptible de faire semblant de ne pas entendre quand on l'appelle ?",

    // SPÉCIAL NOËL
    "Qui est le plus susceptible de manger avant tout le monde ?",
    "Qui est le plus susceptible de fouiller les cadeaux avant Noël ?",
    "Qui est le plus susceptible de repartir avec les restes ?",
    "Qui est le plus susceptible de s'endormir après le repas ?",
    "Qui est le plus susceptible de réclamer un deuxième dessert ?",
    "Qui est le plus susceptible de râler sur le repas ?",
    "Qui est le plus susceptible de faire un cadeau complètement raté ?",
    "Qui est le plus susceptible de chanter faux pendant Noël ?",
    "Qui est le plus susceptible de mettre l'ambiance ?",
    "Qui est le plus susceptible de prendre 50 photos de famille ?",

    // QUESTIONS BONUS
    "Qui est le plus susceptible de devenir célèbre ?",
    "Qui est le plus susceptible de gagner au loto et de tout dépenser ?",
    "Qui est le plus susceptible de partir en vacances sur un coup de tête ?",
    "Qui est le plus susceptible de devenir influenceur ?",
    "Qui est le plus susceptible de se perdre avec un GPS ?",
    "Qui est le plus susceptible de survivre le moins longtemps sur une île déserte ?",
    "Qui est le plus susceptible de faire une crise pour une petite chose ?",
    "Qui est le plus susceptible de devenir millionnaire ?",
    "Qui est le plus susceptible de garder un fou rire pendant un moment sérieux ?",
    "Qui est le plus susceptible de raconter une anecdote gênante ?",

    // FAMILLE
    "Qui est le plus susceptible d'être le chouchou de la famille ?",
    "Qui est le plus susceptible de toujours avoir raison selon lui ?",
    "Qui est le plus susceptible de connaître tous les potins ?",
    "Qui est le plus susceptible de proposer une sortie familiale ?",
    "Qui est le plus susceptible de faire rire Peggy ?",
    "Qui est le plus susceptible de faire rire Frédéric ?",
    "Qui est le plus susceptible de gagner à un jeu de société ?",
    "Qui est le plus susceptible de tricher à un jeu ?",
    "Qui est le plus susceptible de se faire remarquer en soirée ?",
    "Qui est le plus susceptible de finir la soirée à raconter des souvenirs ?"
];

let monPrenom = "";
let partie = "";
let numeroQuestion = 0;
let votes = [];

const accueil = document.querySelector("#accueil");
const jeu = document.querySelector("#jeu");
const resultats = document.querySelector("#resultats");

const boutonCreer = document.querySelector("#creer-partie");
const boutonRejoindre = document.querySelector("#rejoindre");

function verifierPrenom() {
    monPrenom = document.querySelector("#prenom").value.trim();

    if (!joueurs.includes(monPrenom)) {
        alert("Entre un prénom exact de la liste des participants !");
        return false;
    }

    return true;
}

boutonCreer.addEventListener("click", () => {
    if (!verifierPrenom()) return;

    partie = Math.random().toString(36).substring(2, 8).toUpperCase();

    alert("Code de la partie : " + partie);
    commencer();
});

boutonRejoindre.addEventListener("click", () => {
    if (!verifierPrenom()) return;

    partie = document.querySelector("#code-partie").value.trim();

    if (partie === "") {
        alert("Entre le code de la partie !");
        return;
    }

    commencer();
});

function commencer() {
    accueil.hidden = true;
    jeu.hidden = false;
    numeroQuestion = 0;
    afficherQuestion();
}

function afficherQuestion() {
    document.querySelector("#question").textContent =
        "Question " + (numeroQuestion + 1) + " / " + questions.length +
        " : " + questions[numeroQuestion];

    document.querySelector("#attente").textContent =
        "Choisis la personne qui correspond le mieux !";

    const zoneJoueurs = document.querySelector("#joueurs");
    zoneJoueurs.innerHTML = "";

    joueurs.forEach((joueur) => {
        const bouton = document.createElement("button");
        bouton.textContent = joueur;

        bouton.addEventListener("click", () => {
            votes.push({
                votant: monPrenom,
                choix: joueur,
                question: questions[numeroQuestion]
            });

            zoneJoueurs.innerHTML =
                "<p>Vote enregistré pour " + joueur + " !</p>";

            numeroQuestion++;

            if (numeroQuestion < questions.length) {
                setTimeout(afficherQuestion, 1000);
            } else {
                afficherResultats();
            }
        });

        zoneJoueurs.appendChild(bouton);
    });
}

function afficherResultats() {
    jeu.hidden = true;
    resultats.hidden = false;

    const zone = document.querySelector("#liste-resultats");
    zone.innerHTML = "";

    const titre = document.createElement("h3");
    titre.textContent = "Tous les votes de la partie 🎄";
    zone.appendChild(titre);

    votes.forEach((vote) => {
        const ligne = document.createElement("p");

        ligne.textContent =
            vote.votant + " a voté pour " + vote.choix +
            " à la question : " + vote.question;

        zone.appendChild(ligne);
    });
}
