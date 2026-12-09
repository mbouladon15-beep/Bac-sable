// Afficher en console les nombres de 1 a 1000
for(let i=1; i<=1000;i++){
    console.log(i)
}


// je veux afficher en console 10 fois le mot "chat"

for(let i=1; i<=10;i++){
    console.log("chat")
}
// je veux afficher les nombres de 0 a 1000 pairs , en ajoutant 2
// 2, 4, 6, 8 ...

for (let i = 0; i <= 1000;  i=i + 2) {
    console.log(i)
}

// 3 façons d'incrémenter 1
//i++
//i=i+1
//i+=1
for (let i=0; i<=1000;i=i+2){
    console.log(i)
}

// Poulet
// je veux afficher en console les lettres du mot poulet une par une
let mot = "poulet"
for(let i=0; i<=mot.length -1;i++){
    // afficher la lettre a la posisiton i
    console.log(mot[i])
}

// j'ai une adresse mail : je teste si le mail contient bien une arrobase
let mail = "nicolerobot@gmail.com"

for(let i=0; i<= mail.length-1;i++){
    // si la lettre que je suis entrain de lire est un arrobase alors j'affiche :"il y a un arrobase"
    if(mail[i]==="@"){
        console.log("il y a un arrobase")
    }
}

// on peut aussi parcourir des tableaux en prenant le éléments un par un :
let mood =[ "😊","😑", "😂", "😁"]

for(let i=0; i<=mood.length-1; i++){
    // a chaque étape j'affiche l'élément de mon tableau qui est a la position i
    console.log(mood[i])
}


// une boucle spéciale pour les TABLEAUX :
mood.forEach(element =>{
    console.log(element)
    })

    Array.forEach(element => {
        // le code a executer
    });