function countOdd(arr){
    var odd=[];
    for(var num of arr){
        if(num%2!==0){
            odd.push(num);
        }
    }
    console.log(odd);
}
countOdd([1,2,3,4,5,6,7,8,9,10])