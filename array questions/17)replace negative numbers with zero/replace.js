var arr=[-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9];
var replaced=[];
for(var i=0 ; i<arr.length ; i++){
    if(arr[i]<0){
        replaced.push(0);
    }
    else replaced.push(arr[i]);
}
console.log(replaced);