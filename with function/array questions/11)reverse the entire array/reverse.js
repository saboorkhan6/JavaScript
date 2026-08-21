function reverseArray(arr){
    var reversed =[];
    for (var i=arr.length-1; i>=0;i--){
        reversed.push(arr[i]);
    }
    console.log(reversed);
}
reverseArray([1,2,3,4,5,6])