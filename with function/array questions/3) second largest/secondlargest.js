function secondLargest(arr){
    var first=arr[0];
    var second=[];
    for(var num of arr){
        if(num>first){
            second=first;
            first=num;
        }
        else if(num>second && num!==first){
            second=num;
        }
    }
    console.log(second);
}
secondLargest([1,2,3,4,5,6,7]);