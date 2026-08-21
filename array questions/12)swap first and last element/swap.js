var arr=[1,2,3,4,5,6,7,8,9,10,11];
var result=[];
for(var i=0 ; i<arr.length ; i++){
    if(i===0){
        result.push(arr[arr.length-1]);
        }
        else if (i === arr.length-1){
            result.push(arr[0]);
        }
        else result.push(arr[i]);
}
console.log(result);