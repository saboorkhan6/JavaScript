function zeroesToBeginning(arr){
    var nonzero=[];
    var zero=[];
    var result=[];
    for (var num of arr){
         if(num!==0){
            nonzero.push (num);
         }
         else{
            zero.push(0);
         }
    }
    for (var num of zero){
        result.push(num);
    }
    for (var num of nonzero ){
        result.push(num);
    }
    console.log(result);
}
zeroesToBeginning([0,1,2,3,0,4,0,5]);
