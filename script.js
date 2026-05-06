





//role : jouer au papier ciseau
// parametre : les choix des utilisateurs
// return : le gagnant








//role : Donner le choix du joueur
// return : son choix final



// choix du joueur


function choixdujoueur() {
    return prompt("quel est ton choix");

}




//role : Donner le choix de l'ordinateur
// return : son choix final


// prends un nombre aleatoire

let pierre = 1
let feuille = 2
let ciseaux = 3

function choixdelordinateur(pierre, feuille, ciseaux) {



    let nbrpioch = Math.floor(Math.random() * 3)
    return nbrpioch



}






// convertir le chiffre en choix de l'ordi
// Chiffre
// choix de l'ordi

function convertir(nbrpioch) {

    let choixdelordinateur;


    if (nbrpioch === 0) {
        return = "ciseaux"
    } else if (nbrpioch === 1) {
        return = "feuille"
    } else {
        choixdelordinateur = "pierre"
        return choixdelordinateur
    }



}







// Comparaison des 2

// comparer le chiffre de l ordi et de l'ordinateur
// Choix de l ordinateur et du joueur
// message annoncant le vainqueur


function Comparaison(choixdelordinateur, choixdujoueur) {
    // si les choix sont les meme
    
    if (choixdelordinateur === choixdujoueur) {
        return "egalite"
    }

    // joueur choisi ciseaux et ordi papier
    
    {else if (choixdujoueur === "ciseaux" && choixdelordinateur === "papier") 
    { return "tu as gagné"}

    else if 



}





}






// Affichage du gagnant



function jouer(){
    let choixjou = choixdujoueur;
    let choix
}




// l'ordinateur pioche nbr aleatoire
// role : choisir un nbr entre 1 et 20
// parametre : non
//return : la reponse du joueur
function nbrAleatoire(){}










// demander au joueur de deviner

// indique a l utilisateur plus haut ou plus bas en fonction de sa reponse


























