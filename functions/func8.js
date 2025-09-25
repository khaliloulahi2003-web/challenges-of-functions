const prompt = require("prompt-sync")();
let arr = []

function doubler(tab){


    for(let i = 0 ; i < 4; i++){
    let nombre = Number(prompt("Enrez des nombore : "))
    arr.push(nombre);
   
}

     let resultat = tab.map(n => n * 2);
    return resultat

}

console.log(doubler(arr));