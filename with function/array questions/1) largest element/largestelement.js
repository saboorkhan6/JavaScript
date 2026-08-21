function largestElement(arr) {
    var largest=arr[0];
    for(var num of arr){
        if (num>largest){
            largest=num;
        }
    }
    console.log(largest);
}
largestElement("1,2,3,4,5,6");