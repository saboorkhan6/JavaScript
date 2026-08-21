function checkSortedAscending(arr){
    var sorted=true;
    for (var i in arr){
        if (arr[i] > arr[+i +1]){
            sorted=false;
        }
    }
    console.log(sorted);
}
checkSortedAscending([1,2,3,4,5,6,7,3]);