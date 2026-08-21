var arr=[1,2,3,4,5];
var rotated=[];
for(var i=1 ; i<arr.length ; i++){
    rotated.push(arr[i]);
}
rotated.push(arr[0]);
console.log(rotated);