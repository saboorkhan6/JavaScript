function shiftLeft(arr){
    var result=[];
    for (var i in arr){
        if (i>0){
            result.push(arr[i]);
        }
    }
    result.push(0);
    console.log(result);
}
shiftLeft([1,2,3,4]);