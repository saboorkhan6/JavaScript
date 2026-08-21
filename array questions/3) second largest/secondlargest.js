var arr=[1,4,7,2,3,6];
var largest=arr[0];
var second=0;

for (var i = 1; i<arr.length ; i++){
    if (arr[i]> largest){
        largest=arr[i];
    }
}
for (var i=1 ; i<arr.length ;i++){
    if(arr[i]<largest){
        if(arr[i]>second){
            second=arr[i];
        }
    }
}
console.log(second);