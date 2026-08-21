var arr=[3,7,1,9,4,6];
var largest = arr[0];
for(var i=1 ; i<arr.length ; i++){
    if(arr[i]>largest){
        largest = arr[i];
    }
}
console.log(largest);