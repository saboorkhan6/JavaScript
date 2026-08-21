function sumAll (arr){
    var sum=0;
    for(var num of arr){
        sum+=num;
    }
    console.log(sum);
}
sumAll([1,2,3,4,5,6]);