function findIndex (arr,target){
    var index =0;
    for (var i in arr){
        if (arr[i]==target) {
            index=i;
        }    
    }
    console.log(index);
}
findIndex([1,2,3,4,5,6],3);