var arr =[1,2,3,0,4,0,6];
var nonZeros=[];
var zeros=[];
var result=[];
for(var num of arr){
    if (num!==0){
        nonZeros.push(num);
    }
    else{
        zeros.push(0);
    }
}
for(var num of nonZeros){
    result.push(num);
}
for (var num of zeros){
    result.push(num);
}
console.log(result);
