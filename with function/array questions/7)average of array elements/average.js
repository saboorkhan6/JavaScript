function Average(arr){
    var sum=0;
    for(var num of arr){
        sum+=num;
    }
    console.log(sum/arr.length);
}
Average([1,2,3,4,5,6,7,8])