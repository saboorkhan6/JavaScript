function smallestElement(arr) {
    var smallest=arr[0];
    for(var num of arr){
        if(num<smallest){
            smallest=num;
        }
    }
    console.log(smallest);
}
smallestElement([1,2,3,4,5,6]);