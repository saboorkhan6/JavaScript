function shiftRight(arr){
    var result=[0];
    for (var i in arr){
        if (i<arr.length-1){
            result.push(arr[i]);
        }
    }
    console.log(result);
}
shiftRight([1,2,3,4]);