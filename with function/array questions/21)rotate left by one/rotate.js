function rotateLeft(arr){
    var result=[];
    for (var i in arr){
        if (i>0){
            result.push(arr[i]);
        }
    }
    result.push(arr[0]);
    console.log(result);
}
rotateLeft([1,2,3,4,5,6]);