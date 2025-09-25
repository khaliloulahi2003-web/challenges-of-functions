let nombre = [1, 2, 3, 4, 5, 6, 7, 8];
function filtrerPairs(tab){
let arr = [];
for(let i = 0; i < tab.length  ; i++){
if(tab[i] % 2 === 0  ){
 arr.push(tab[i])


}

 

}
   return arr;

}



console.log(filtrerPairs(nombre));


