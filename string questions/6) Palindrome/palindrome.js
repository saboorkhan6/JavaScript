var str ="'m','a','d','a','m'";
var i;
var j;

for(var i=0 ; i<=str.length ; i++){
    for (var j=str.length-1 ; j=>0 ; j--){
        if (i+j ==str.length-1){
            if (str[i] === str[j]){
                console.log("True");
            }
        }
    }
    console.log("False");
}