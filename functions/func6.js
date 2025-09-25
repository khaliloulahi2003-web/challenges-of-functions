let y = [2 ,4, ,5, ,, 8 ]
function produitTableau(tab){
    if(!tab || tab.length == 0){
        
        return 1;
    }
    return tab.reduce((a,c) => a*c )
}
console.log(produitTableau(y));