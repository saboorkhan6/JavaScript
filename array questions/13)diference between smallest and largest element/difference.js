var arr=[1,2,3,4,5,6,7,8,9,10,11];
var largest=arr[0];
var  smallest=arr[0];
for(var i=1 ; i<arr.length ;i++){
    if(arr[i]>largest){
        largest =arr[i];
    }
    if(arr[i]<smallest){
        smallest =arr[i];
    }
}
console.log(largest-smallest);