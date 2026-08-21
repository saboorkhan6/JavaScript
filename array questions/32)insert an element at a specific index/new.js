var arr=[1,2,3,4,5,6,8,9];
var index=6;
var value=7;
var result=[];
for (var i in arr){
    if (i==index){
        result.push(value);
    }
    result.push(arr[i]);
}
console.log(result);
