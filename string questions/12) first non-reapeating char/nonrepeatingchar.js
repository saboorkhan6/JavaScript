var str = "swiss";

for (var i=0 ; i<str.length ; i++){
    count=0;

    for ( var j=0 ; j<str.length ; j++){
        if (str[i] === str[j]){
            count++;
        }
    }
    if (count === 1){
        console.log (str[i]);
        break;
    }
}