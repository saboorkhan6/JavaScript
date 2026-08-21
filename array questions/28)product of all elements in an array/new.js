function product(arr){
    var result=1;
    for (var num of arr){
        result=result*num;
    }
    console.log(result);
}
product([1,2,3,4,5,6]);