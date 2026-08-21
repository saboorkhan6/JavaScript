var str1 = "listen";
var str2 = "silent";
var answer = true;

if (str1.length !== str2.length){
    answer = false;
} 
else{
    for (let i=0 ; i<str1.length ; i++){
        flag = false;

        for ( var j=0 ; j<str2.length ; j++){
            if (str1[i] == str2[j]){
                flag=true;
                break;
            }
        }
        if (!flag){
            answer = false;
            break;
        }
    }
}
console.log(answer);