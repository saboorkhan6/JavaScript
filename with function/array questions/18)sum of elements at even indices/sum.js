function sumEvenIndices(arr){
    var sum =0;
    for (var i in arr){
        if (i%2===0){
            sum=sum+arr[i];
        }
    }
    console.log(sum)
}
sumEvenIndices([1,2,3,4,5])