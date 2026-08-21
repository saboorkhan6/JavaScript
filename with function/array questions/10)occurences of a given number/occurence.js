function countOccurences(arr,target){
    var count=0;
    for(var num of arr){
        if (num === target){
            count++;
        }
    }
    console.log(count);
}
countOccurences([1,2,3,4,5,6,7,4],4);