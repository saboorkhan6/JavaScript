var arr=[1,2,3,4,5];
var index=2;
var result=[];
for(var i in arr){
    if(i!=index){
        result.push(arr[i]);
    }
}
console.log(result);
