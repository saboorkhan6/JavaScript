function deleteAt(arr,index){
    var result=[];
    for(var i in arr){
        if(i!=index){
            result.push(arr[i]);
        }
    }
    console.log(result);
}
deleteAt([1,2,3,4,5,5],5)