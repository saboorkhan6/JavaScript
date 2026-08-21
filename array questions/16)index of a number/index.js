var arr=[1,2,3,4,5,6,7,8,9];
var target=5;
var index='';
for(var i=0 ; i<arr.length ; i++){
    if(arr[i] ===target){
        index=i;
    }
}
console.log(index);