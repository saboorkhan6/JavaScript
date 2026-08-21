function mergeArrays(arr1,arr2){
    var result=[];
    for(var num of arr1){
        result.push(num);
    }
    for(var num of arr2){
        result.push(num);
    }
    console.log(result);
}
mergeArrays([1,2,3,4],[5,6,7,8]);