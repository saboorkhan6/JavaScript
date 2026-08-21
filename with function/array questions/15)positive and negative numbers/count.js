function countPosNeg (arr){
    var pos=[];
    var neg=[];
    for (var num of arr){
        if (num>0){
            pos.push(num);
        }
        else if (num<0){
            neg.push(num);
        }
    }
    console.log (neg.length, pos.length);
}
countPosNeg([-5,-4,-3,-2,-1,1,2,3,4,5,6,7]);