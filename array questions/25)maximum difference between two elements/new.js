var arr=[1,2,3,4,5];
var max=0;
for (var i in arr){
    for(var j in arr){
        var diff = arr[j]-arr[i];
            if(diff>max){
            max=diff;
        }
    }
}
console.log(max);
