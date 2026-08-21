function removeDuplicate(str){
    var newstr=str.split("");
    var result=[];
    for(var i=0; i<newstr.length ; i++){
        if (!result.includes(newstr[i])){
            result.push(newstr[i]);
        }
    }
    console.log(result.join(""));
}
removeDuplicate("programming");
removeDuplicate("aaAbbBccC");