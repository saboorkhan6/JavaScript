var arr=[-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,10,11];
var positive=[];
var negative=[];
for(var i=0 ; i<arr.length ; i++){
    if (arr[i]>0){
        positive.push(arr[i]);
    }
    else if(arr[i]<0){
        negative.push(arr[i]);
    }
}
console.log("positive:",positive.length);
console.log("negative:",negative.length);