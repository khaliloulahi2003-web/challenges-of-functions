let tableau = [1, 2, 2, 3, 4, 4, 5];
function supprimerDoublons(tab) {

    let tableauUnique = [...new Set(tab)];
    return tableauUnique;
}


let resultat = supprimerDoublons(tableau);
console.log(resultat); 
