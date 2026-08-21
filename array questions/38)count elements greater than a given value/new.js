var arr=[1,2,3,4,5];
var value=2;
var result=[];
for (var num of arr){
    if (num>value){
        result.push(num);
    }
}
console.log(result.length);
