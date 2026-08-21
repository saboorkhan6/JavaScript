var arr = [12, 3, 4, 5, 6, 7, 8, 21, 12];
var newStr = [];

for (var i=0 ; i<arr.length ; i++){
    let flag = false;

    for (var j=0 ; j<newStr.length ; j++){
        if (arr[i] === newStr[j]){
            flag = true;

        }
    }
    if (!flag){
        newStr.push(arr[i]);
    }
}
console.log(newStr);