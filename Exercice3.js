// Exercice 2

// Les multiplications :
let n = 2

for(let i=1; i<=10; i++){
    console.log(`${i} x ${n} = ${i*n}`)
}
// Exercice 3

// Moyenne :
// à partir d'un tableau de note
let notes = [11, 17, 6, 18, 12, 3, 6];
let somme = 0;
notes.forEach(note=>{
    somme=somme+note
})
let moyenne=somme/notes.length
console.log(`La moyenne de l'élève est ${moyenne}`)

// Exercice 5

//Role: dire bonjour a quelqu'un en console
//Parametre : le prenom de la personne a saluer
//Retour : aucun 

//Exemple :
function bonjour(prenom){
console.log(`Bonjour ${prenom}`)
}
bonjour("Fayçal")

//Role: salut à la personne en console
//Parametre :le nom et le prénom de la personne à saluer
//Retour : aucun 

function salut(nom, prenom){
    console.log(`salut ${nom}  ${prenom}`)
}
salut("Audrey Pulvar")






