var str = "hello world";
var answer = " ";

for (var i=0 ; i<str.length ; i++){
    if (str.charCodeAt(i) !== 32){
        answer == str[i];
    }
}
console.log(answer);