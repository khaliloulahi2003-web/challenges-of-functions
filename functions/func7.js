let y = [2 ,4,5, 8 ]
function moyenne(tab){
    if( tab.length == 0) {
        return 0;
    }
    let x = tab.reduce((b , e )=> b  + e)
    console.log(x);
    return x / tab.length;
    
}
console.log(moyenne(y));