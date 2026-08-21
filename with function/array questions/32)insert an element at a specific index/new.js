function insertElement(arr,index,value){
    var result=[];
    for (var i in arr){
        if (i==index){
            result.push(value);
        }
        result.push(arr[i]);
    }
    console.log(result);
}
insertElement([1,2,3,4,6,7],4,5);