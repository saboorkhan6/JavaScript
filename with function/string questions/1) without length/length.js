function findLength(str){
    var count = 0;
    for (var i=0 ; i<1000000 ; i++){
        if(str[i] !=undefined){
            count++
        }else {
            break;
        }
    }
    console.log(count);
}
findLength("javascript");    