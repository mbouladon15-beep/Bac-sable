// Role :additionner deux nombres
// Parametres : n1 n2 deux nombres
// retour : le resultat de l'addition

function addition(n1, n2){
    return n1+ n2
}

// Imaginer une fonction qui fait la somme d'un tableau de nombre

//role : additionne tous les nombres d'un tableau
//parametre : tableauNombres un tableau de nombres
//retour : les sommes des nombres

function somme(tableauNombres){
    // je vais stocker la somme dans une variable
    let somme =0
    // je parcours mon tableau de nombre
    tableauNombres.forEach(nombre => {
        somme = somme + nombre
    })
    return somme
}

// Role : affiche dans le document (ma page Web)
// parametre: le texte a afficher
// retour : rien
function afficheDansBody(texte){
    document.querySelector("body").innerHTML += texte
}
