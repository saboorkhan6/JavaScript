var arr=[1,2,2,3,3,3,4,4,4,4,5];
var maxCount=0;
var mostappairing=arr[0];
var count;
for(var num of arr){
    count=0;
    for (var x of arr){
        if(x ===num){
            count++
        }
        if (count>maxCount){
            maxCount=count;
            mostappairing=num;
        }
    }
}
console.log(mostappairing);
