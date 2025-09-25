function inverserTableau(tab) {
    let nouveauTab = [];
    for (let i = tab.length - 1; i >= 0; i--) {
        nouveauTab.push(tab[i]);
    }
    return nouveauTab;
}

let tableau = [1, 2, 3, 4, 5];
let inverse = inverserTableau(tableau);

console.log("Tableau original :", tableau);  
console.log("Tableau inversé :", inverse);   

