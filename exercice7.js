//Role : trouver la plus petite note
//Parametres : tableau de notes
//Retour la plus petite note

function petite(notes) {

    let minimum=notes[0];

    notes.forEach(note => {
        if (note < minimum) {
            minimum = note;
        }
    });

    return minimum;
}

let resultat = [12, 7, 15, 6, 19, 20, 3, 10];

afficheDansBody("<p>Le plus petit nombre est : " + petite(resultat)+"</p>");



//Solution 2 :

//Trier le tableau pour faire apparaitre le minimum au début
function minimum(chiffres){
    let tableauTrie = chiffres.sort((a, b) => a - b);
    return tableauTrie[0] 
}
