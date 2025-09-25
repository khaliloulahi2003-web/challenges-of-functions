
function compterOccurrences(tab, valeur){
let count = 0;
for(let i = 0 ; i < tab.length ; i ++){
    if(tab[i]=== valeur){
        count ++
    }

}
    return count;
    
}
let tab = [2, 5, 3, 5, 7, 5, 9];
console.log(compterOccurrences(tab, 5));



