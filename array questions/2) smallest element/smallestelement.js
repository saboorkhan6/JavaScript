var arr=[3,7,1,9,4,6];
var smallest = arr[0];
for(var i=1 ; i<arr.length ; i++){
    if(arr[i]<smallest){
        smallest = arr[i];
    }
}
console.log(smallest);