function countFirst(arr){
    var even=[];
    for(var num of arr){
        if(num%2==0){
            even.push(num);
        }
    }
    console.log(even);
}
countFirst([1,2,3,4,5,6,7,8,9,10])