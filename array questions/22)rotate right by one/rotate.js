var arr=[1,2,3,4,5];
var rotated=[];
rotated.push(arr[arr.length-1]);
for(var i=0 ; i<arr.length-1 ; i++){
    rotated.push(arr[i]);   
}
console.log(rotated);