```javascript
const SUPABASE_URL = "https://duchjmcxllufriirgnhu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ZX90j6IxeAO2q6bDitpb2A_931uUBdM";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

const questions = [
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
let token = "";
let estHote = false;
let actionEnCours = false;
let actualisationEnCours = false;
let intervalle = null;

const accueil = document.querySelector("#accueil");
const jeu = document.querySelector("#jeu");
const resultats = document.querySelector("#resultats");

const boutonCreer = document.querySelector("#creer-partie");
const boutonRejoindre = document.querySelector("#rejoindre");

function afficherErreur(message) {
    alert(message);
}

// Chacun peut choisir librement son prénom ou son surnom.
function lireIdentite() {
    monPrenom = document.querySelector("#prenom").value.trim();

    if (!monPrenom || monPrenom.length > 30) {
        afficherErreur("Entre un prénom ou un surnom de 1 à 30 caractères.");
        return false;
    }

    return true;
}

function sauvegarderPartie() {
    localStorage.setItem("noel_code", partie);
    localStorage.setItem("noel_token", token);
    localStorage.setItem("noel_nom", monPrenom);
}

function afficherSalle() {
    accueil.hidden = true;
    jeu.hidden = false;
    resultats.hidden = true;
}

function creerBouton(texte, action) {
    const bouton = document.createElement("button");
    bouton.textContent = texte;
    bouton.addEventListener("click", action);
    return bouton;
}

// CRÉER UNE PARTIE
boutonCreer.addEventListener("click", async () => {
    if (!lireIdentite() || actionEnCours) return;

    actionEnCours = true;
    boutonCreer.disabled = true;

    try {
        const { data, error } = await db.rpc("create_family_room", {
            p_name: monPrenom
        });

        if (error) throw error;

        partie = data.code;
        token = data.token;
        estHote = true;

        sauvegarderPartie();
        afficherSalle();
        demarrerActualisation();

        alert("Ta partie est créée ! Code : " + partie);
    } catch (error) {
        afficherErreur(error.message);
    } finally {
        actionEnCours = false;
        boutonCreer.disabled = false;
    }
});

// REJOINDRE UNE PARTIE
boutonRejoindre.addEventListener("click", async () => {
    if (!lireIdentite() || actionEnCours) return;

    partie = document.querySelector("#code-partie").value.trim().toUpperCase();

    if (!partie) {
        afficherErreur("Entre le code de la partie !");
        return;
    }

    actionEnCours = true;
    boutonRejoindre.disabled = true;

    try {
        const { data, error } = await db.rpc("join_family_room", {
            p_code: partie,
            p_name: monPrenom
        });

        if (error) throw error;

        token = data.token;
        estHote = false;

        sauvegarderPartie();
        afficherSalle();
        demarrerActualisation();
    } catch (error) {
        afficherErreur(error.message);
    } finally {
        actionEnCours = false;
        boutonRejoindre.disabled = false;
    }
});

// ACTUALISATION DE LA PARTIE
function demarrerActualisation() {
    if (intervalle) clearInterval(intervalle);

    actualiserEtat();
    intervalle = setInterval(actualiserEtat, 1500);
}

async function actualiserEtat() {
    if (actualisationEnCours || !partie || !token) return;

    actualisationEnCours = true;

    try {
        const { data, error } = await db.rpc("get_family_state", {
            p_code: partie,
            p_token: token
        });

        if (error) throw error;

        estHote = data.is_host;

        if (!data.started) {
            afficherAttente(data);
        } else if (data.finished) {
            afficherFin();
        } else {
            afficherQuestion(data);
        }
    } catch (error) {
        console.error("Erreur :", error);
        document.querySelector("#attente").textContent =
            "Connexion en cours... Vérifie ta connexion Internet.";
    } finally {
        actualisationEnCours = false;
    }
}

// SALLE D'ATTENTE
function afficherAttente(data) {
    afficherSalle();

    document.querySelector("#question").textContent = "🎄 Salle d'attente";

    const zone = document.querySelector("#joueurs");
    zone.innerHTML = "";

    const titre = document.createElement("h3");
    titre.textContent = "Joueurs présents : " + data.player_count + " / 12";
    zone.appendChild(titre);

    data.players.forEach(joueur => {
        const ligne = document.createElement("p");
        ligne.textContent = "🎅 " + joueur.player_name;
        zone.appendChild(ligne);
    });

    document.querySelector("#attente").textContent =
        "Code de la partie : " + partie;

    if (estHote) {
        const bouton = creerBouton("🚀 Lancer la partie", lancerPartie);
        bouton.disabled = data.player_count < 2;
        zone.appendChild(bouton);
    } else {
        document.querySelector("#attente").textContent +=
            " En attente du lancement par l'organisateur.";
    }
}

// LANCER LA PARTIE
async function lancerPartie() {
    if (actionEnCours) return;

    actionEnCours = true;

    try {
        const { error } = await db.rpc("start_family_room", {
            p_code: partie,
            p_token: token
        });

        if (error) throw error;

        await actualiserEtat();
    } catch (error) {
        afficherErreur(error.message);
    } finally {
        actionEnCours = false;
    }
}

// AFFICHER LES QUESTIONS ET LES VOTES
function afficherQuestion(data) {
    afficherSalle();

    const numero = data.question;
    const zone = document.querySelector("#joueurs");
    const attente = document.querySelector("#attente");

    document.querySelector("#question").textContent =
        "Question " + (numero + 1) + " / " + questions.length +
        " : " + questions[numero];

    zone.innerHTML = "";

    const cleVote = "noel_vote_" + partie + "_" + token;
    const dejaVote = localStorage.getItem(cleVote) === String(numero);

    if (data.all_voted) {
        attente.textContent = "🎉 Tous les joueurs ont voté !";

        const titre = document.createElement("h3");
        titre.textContent = "Résultats des votes";
        zone.appendChild(titre);

        data.votes.forEach(vote => {
            const ligne = document.createElement("p");
            ligne.textContent = vote.voter + " a voté pour " + vote.choice;
            zone.appendChild(ligne);
        });

        if (estHote) {
            const bouton = creerBouton(
                numero === questions.length - 1
                    ? "🏆 Voir la fin"
                    : "➡️ Question suivante",
                passerQuestion
            );

            zone.appendChild(bouton);
        } else {
            attente.textContent +=
                " L'organisateur va passer à la suite.";
        }

        return;
    }

    if (dejaVote) {
        attente.textContent =
            "Ton vote est enregistré ! " +
            data.vote_count + " / " + data.player_count +
            " votes reçus. En attente des autres joueurs...";
        return;
    }

    attente.textContent =
        "Choisis une personne ! " +
        data.vote_count + " / " + data.player_count +
        " votes reçus.";

    data.players.forEach(joueur => {
        const bouton = creerBouton(
            joueur.player_name,
            () => voter(joueur.id, numero)
        );

        zone.appendChild(bouton);
    });
}

// ENREGISTRER UN VOTE
async function voter(idJoueur, numero) {
    if (actionEnCours) return;

    actionEnCours = true;

    try {
        const { error } = await db.rpc("submit_family_vote", {
            p_code: partie,
            p_token: token,
            p_question: numero,
            p_choice: idJoueur
        });

        if (error) throw error;

        localStorage.setItem(
            "noel_vote_" + partie + "_" + token,
            String(numero)
        );

        await actualiserEtat();
    } catch (error) {
        afficherErreur(error.message);
    } finally {
        actionEnCours = false;
    }
}

// PASSER À LA QUESTION SUIVANTE
async function passerQuestion() {
    if (actionEnCours) return;

    actionEnCours = true;

    try {
        const { error } = await db.rpc("advance_family_question", {
            p_code: partie,
            p_token: token
        });

        if (error) throw error;

        await actualiserEtat();
    } catch (error) {
        afficherErreur(error.message);
    } finally {
        actionEnCours = false;
    }
}

// FIN DU JEU
function afficherFin() {
    if (intervalle) clearInterval(intervalle);

    jeu.hidden = true;
    accueil.hidden = true;
    resultats.hidden = false;

    const zone = document.querySelector("#liste-resultats");
    zone.innerHTML = "";

    const titre = document.createElement("h3");
    titre.textContent = "🎉 Bravo, vous avez terminé les 50 questions !";
    zone.appendChild(titre);

    const message = document.createElement("p");
    message.textContent =
        "Merci d'avoir joué à Qui est le plus susceptible de... ? 🎄";

    zone.appendChild(message);
}
```
