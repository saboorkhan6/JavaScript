var str = "programming";
var newStr = "";

for (var i=0 ; i<str.length ; i++){
    flag = false;

    for (let j=0 ; j<newStr.length ; j++){
        if (str[i] === newStr[j]){
            flag = true;
        }
    }
    if (!flag){
        newStr += str[i];
    }
}
console.log(newStr);