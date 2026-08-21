function difference(arr){
    var largest = arr[0];
    var smallest = arr[0];
    for (var num of arr){
        if (num>largest) largest =num;
        if (num<smallest) smallest =num;
    }
    console.log(largest-smallest);
}
difference([1,2,3,4,5,6,7,8]);