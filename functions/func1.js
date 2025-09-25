// const prompt = require("prompt-sync")();


let arr = [1, 2, 3, 4]

function sommeTableau(tab) {
    let x = tab.reduce(function (val, cal) {
        return val + cal 
    })
    return x
}

console.log("la somme : ",sommeTableau(arr))