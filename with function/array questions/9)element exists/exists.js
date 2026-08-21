function exists (arr,target){
    var found=false;
    for(var num of arr){
        if(num ===target){
            found=true;
        }
    }
    console.log(found);
}
exists([1,2,3,4,5,6],3)