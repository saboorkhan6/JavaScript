function  UpperCase(str) {
    var newStr ="";
    for (var i=0 ; i<str.length ; i++){
        if (str.charCodeAt(i) >= 97 && str.charCodeAt(i)<=122){
            newStr =newStr +String.fromCharCode(str.charCodeAt(i)-32);
            continue;
        }else if (str.charCodeAt(i)>=65 && str.charCodeAt(i)<=90){
            newStr =newStr +str[i];
        }
    }
    console.log(newStr);
}
UpperCase("hello");