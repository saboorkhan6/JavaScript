var arr=[11,10,9,8];
var sorted='';
for(var i=0 ; i<arr.length-1 ; i++){
    if(arr[i] > arr[i+1]){
        sorted=false;
    }
    else if(arr[i]<arr[i+1]){
        sorted=true;
    }
}
console.log(sorted);