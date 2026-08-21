function replaceNegatives(arr){
    var result=[];
    for (var num of arr){
        if (num<0){
            result.push(num);
        }
    }
    console.log(result);
}
replaceNegatives([-1,-2,-3,1,2,3,4]);