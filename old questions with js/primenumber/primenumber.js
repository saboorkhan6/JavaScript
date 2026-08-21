//prime number

let num = 9;
let count = 0;
for (i = 1 ; i<= num ; i++){
    if(num % i == 0){
        count++;
    }
}
if (count == 2){
    console.log(num , "is a prime number");
}else{
    console.log(num , "is NOT a prime number");
}