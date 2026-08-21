//factors of a number
let num = 6;
console.log("factors of " , num , "are" );
for (var i = 1 ; i <= num ; i++ ){
    if (num % i == 0){
        console.log( i );
    }
}