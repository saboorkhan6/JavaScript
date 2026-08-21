var arr=[1,1,1,2,2,3,4,5,5,6];
var result=[];
var found;
for (var num of arr){
    found=false;
    for (var r of result){
        if(r===num){
            found=true;
        }
    }
    if (!found){
        result.push(num);
    }
}
console.log(result);
