var str = "I love programing";
var longest = "";
var current = "";

for ( var i=0 ; i<str.length ; i++){
    if (str[i] !== " "){
        current = str[i];
    }else{
        if (current.length > longest.length){
            longest = current;
        }
        current=" ";
    }
}
console.log(longest);