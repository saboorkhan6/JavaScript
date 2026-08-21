function rotateRight(arr){
    var result=[];
    result.push(arr[arr.length-1]);
    for (var i in arr){
        if (i<arr.length-1){
            result.push(arr[i]);
        }
    }
    console.log(result);
}
rotateRight([1,2,3,4,5,6]);