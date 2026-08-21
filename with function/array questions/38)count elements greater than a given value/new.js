function countGreaterThan(arr,value){
    var result=[];
    for (var num of arr){
        if (num>value){
            result.push(num);
        }
    }
    console.log(result.length);
}
countGreaterThan([1,2,3,4,5,6],3);