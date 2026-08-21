var arr=[1,2,3,4,5,6,7,8,9,10,11];
var target= 2;
var found= false;
for(var i=0 ; i<arr.length ; i++){
    if(arr[i] ===target){
        found=true;
    }
}
console.log(found);