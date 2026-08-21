function NonRepeating(str){
    var newstr = str.split("");
    for(var i=0 ; i<newstr.length ; i++){
        var count=0;
    
    for(var j=0 ; j<newstr.length ; j++){
        if (newstr[i] === newstr[j]){
            count++;    
        }
    }    
        if(count === 1){
            console.log(newstr[i]);
            break;
        }
    }
}
NonRepeating("swiss");
