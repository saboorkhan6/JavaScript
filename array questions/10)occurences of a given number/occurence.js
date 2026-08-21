var arr=[1,2,3,4,5,6,7,8,9,10,11,7,7,7,7];
var target=7;
var count =[];
for(var i=0 ; i<arr.length; i++){
    if (arr[i] ===target){
        count.push(arr[i]);
    }
}
console.log(count.length);