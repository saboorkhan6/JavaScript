function swap(arr){
    var result=[];
    for(var i in arr){
        if(i==0){
            result.push(arr[arr.length-1]);
        }
        else if(i==arr.length-1){
            result.push(arr[0]);
        }
        else result.push(arr[i]);
    }
    console.log(result);
}
swap([1,2,3,4,5,6]);