var str = "aaabbc";
var newStr = "";
var i = 0 ;

while(i<str.length){
    count=1;

    while (i+count < str.length && str[i] === str[i+count]){
        count++;
    }
    newStr += str[i] + count;
    i+=count;
}
console.log(newStr);