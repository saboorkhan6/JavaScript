function printPairs(arr){
    var pairs=[];
    for(var i in arr){
        for(var j in arr){
            if(j>i){
                pairs.push([arr[i], arr[j]]);
            }
        }
    }
    console.log(pairs);
}
printPairs([1,2,3,4,5]);
