function greaterThanAverage(arr){
    var sum=0;
    var result=[];
    var avg;
    for (var num of arr){
        sum=sum+num;
    }
    avg=sum/arr.length;
    
    for (var num of arr){
        if(num>avg){
            result.push(num);
        }
    }
    console.log(result);
}
greaterThanAverage([1,2,3,4,5]);