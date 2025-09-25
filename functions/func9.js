const prompt = require("prompt-sync")();


function fusionner(tab1, tab2) {
  return tab1.concat(tab2); 
}


let tab1 = [];
for (let i = 0; i < 2; i++) {
  let n = Number(prompt("Entrez un nombre pour tab1: "));
  tab1.push(n);
}


let tab2 = [];
for (let i = 0; i < 2; i++) {
  let n = Number(prompt("Entrez un nombre pour tab2: "));
  tab2.push(n);
}

let x = fusionner(tab1, tab2);

console.log("Résultat de la fusion:", x);


